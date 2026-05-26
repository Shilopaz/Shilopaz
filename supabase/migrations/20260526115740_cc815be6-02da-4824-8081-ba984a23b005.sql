
-- Fix function search_path
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Restrict EXECUTE on has_role to internal use (policies use it via security definer)
revoke execute on function public.has_role(uuid, app_role) from anon, authenticated, public;

-- Tighten storage policy: limit SELECT (which controls listing) to admins; reads via public URL still work
drop policy if exists "Case study images are publicly readable" on storage.objects;

create policy "Admins can list case study images"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'case-studies' and public.has_role(auth.uid(), 'admin'));
