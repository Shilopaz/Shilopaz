
-- Roles
create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

create policy "Users can view their own roles"
  on public.user_roles for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Admins can view all roles"
  on public.user_roles for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can manage roles"
  on public.user_roles for all
  to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Case studies
create table public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  client text not null,
  tagline text,
  role text,
  year text,
  duration text,
  cover_image_url text,
  accent_color text,
  overview text,
  challenge text,
  solution text,
  outcome text,
  status text not null default 'draft' check (status in ('draft','published')),
  display_order int not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index on public.case_studies (status, display_order);

alter table public.case_studies enable row level security;

create trigger case_studies_updated_at
  before update on public.case_studies
  for each row execute function public.set_updated_at();

create policy "Published case studies are public"
  on public.case_studies for select
  to anon, authenticated
  using (status = 'published');

create policy "Admins can view all case studies"
  on public.case_studies for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can insert case studies"
  on public.case_studies for insert
  to authenticated
  with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can update case studies"
  on public.case_studies for update
  to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete case studies"
  on public.case_studies for delete
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Metrics
create table public.case_study_metrics (
  id uuid primary key default gen_random_uuid(),
  case_study_id uuid not null references public.case_studies(id) on delete cascade,
  value numeric not null,
  prefix text,
  suffix text,
  label text not null,
  sublabel text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create index on public.case_study_metrics (case_study_id, display_order);
alter table public.case_study_metrics enable row level security;

create policy "Metrics for published case studies are public"
  on public.case_study_metrics for select
  to anon, authenticated
  using (exists (
    select 1 from public.case_studies cs
    where cs.id = case_study_id and cs.status = 'published'
  ));

create policy "Admins can view all metrics"
  on public.case_study_metrics for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can manage metrics"
  on public.case_study_metrics for all
  to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- Images
create table public.case_study_images (
  id uuid primary key default gen_random_uuid(),
  case_study_id uuid not null references public.case_studies(id) on delete cascade,
  image_url text not null,
  caption text,
  kind text not null default 'gallery' check (kind in ('gallery','inline','fullbleed')),
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create index on public.case_study_images (case_study_id, display_order);
alter table public.case_study_images enable row level security;

create policy "Images for published case studies are public"
  on public.case_study_images for select
  to anon, authenticated
  using (exists (
    select 1 from public.case_studies cs
    where cs.id = case_study_id and cs.status = 'published'
  ));

create policy "Admins can view all images"
  on public.case_study_images for select
  to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create policy "Admins can manage images"
  on public.case_study_images for all
  to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- Storage bucket for case study images
insert into storage.buckets (id, name, public)
values ('case-studies', 'case-studies', true);

create policy "Case study images are publicly readable"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'case-studies');

create policy "Admins can upload case study images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'case-studies' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can update case study images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'case-studies' and public.has_role(auth.uid(), 'admin'));

create policy "Admins can delete case study images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'case-studies' and public.has_role(auth.uid(), 'admin'));
