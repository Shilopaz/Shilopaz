# Case study system

A dynamic, content-driven case study experience: one template, infinite case studies, all editable through an admin UI backed by Lovable Cloud.

## Page architecture

Three new routes:

```text
/work                   → Index grid of all published case studies
/work/$slug             → Dynamic case study detail page
/admin/case-studies     → Auth-gated CMS to create / edit / upload
```

The existing `Work` section on `/` becomes a curated preview (3–4 featured) that links into `/work` and individual `/work/$slug` pages.

## Detail page layout (Apple-minimal)

Long-form, generous whitespace, type-led. Sections render in this order, each fading in on scroll:

1. **Hero** — client name (eyebrow), big project title, one-line tagline, year + role + duration meta row, full-bleed cover image with subtle parallax.
2. **Overview** — short paragraph framing what the project is.
3. **Challenge** — what problem existed before.
4. **Solution** — how it was solved (rich text + inline images).
5. **Animated metrics** — 3–4 KPI cards. Numbers count up when scrolled into view (`+240%`, `2.4M`, `0.8s`). Big type, thin labels, no chart junk.
6. **Process gallery** — horizontal swipeable carousel of process shots with captions.
7. **Image showcase blocks** — full-bleed images interleaved with text, optional side-by-side pairs.
8. **Outcome** — closing reflection / testimonial pull-quote.
9. **Next case study** — auto-link to the next published study to keep users browsing.

Sticky minimal progress bar at the top showing scroll position through the case study.

## Content model

One table per concern, keeps the schema flexible:

`case_studies`
- `id`, `slug` (unique), `title`, `client`, `tagline`
- `role`, `year`, `duration`
- `cover_image_url`, `accent_color`
- `overview`, `challenge`, `solution` (long text / markdown)
- `outcome`, `status` (`draft` | `published`), `published_at`
- `display_order` (for index sort)

`case_study_metrics`
- `id`, `case_study_id`, `value` (e.g. `240`), `prefix` (`+`), `suffix` (`%`), `label`, `display_order`

`case_study_images`
- `id`, `case_study_id`, `image_url`, `caption`, `kind` (`gallery` | `inline` | `fullbleed`), `display_order`

Images upload to a public `case-studies` storage bucket. Admin gets drag-to-reorder, delete, and caption edit.

## Animation system

- **Scroll reveals** — sections fade + translate up using a shared `Reveal` component (Intersection Observer, no library bloat).
- **Counters** — `AnimatedNumber` component that eases from 0 to target over ~1.6s once visible.
- **Parallax cover** — slow translate on hero image as the user scrolls.
- **Carousel** — Embla (already lightweight, shadcn-friendly), snap scrolling, keyboard + drag, dot indicators.
- **Progress bar** — fixed top, width tied to `scrollYProgress`.

All motion respects `prefers-reduced-motion`.

## Admin UI

`/admin/case-studies` (auth-required via Lovable Cloud):
- List view with status pill, drag to reorder.
- Edit view with sectioned form (meta, narrative blocks, metrics repeater, image manager with drag-drop upload).
- "Publish / unpublish" toggle.
- "View live" link to `/work/$slug`.

## Navigation updates

- Home `Work` section: pulls latest 3–4 published from DB, each card links to `/work/$slug`.
- Header gets a `Work` link pointing to `/work` (replaces the current `#work` anchor).
- Footer gets the same.

## Technical notes

- **Cloud**: enable Lovable Cloud (DB + Auth + Storage). Bucket `case-studies` set to public for image reads; writes restricted to authenticated admins via RLS.
- **Roles**: `user_roles` table + `has_role()` security-definer function; only `admin` can write to case study tables.
- **Data fetching**: TanStack Query default — `queryOptions` + `ensureQueryData` in loader + `useSuspenseQuery` in component. `/work` and `/work/$slug` read via public `createServerFn` using `supabaseAdmin` scoped to `status = 'published'`.
- **SEO**: each `/work/$slug` route sets its own `head()` — title, description, `og:image` from `cover_image_url`.
- **Slug routing**: `src/routes/work.$slug.tsx` with 404 via `notFoundComponent` when slug doesn't resolve.
- **Carousel lib**: `embla-carousel-react` (small, already shadcn-blessed).

## Build order

1. Enable Lovable Cloud, create schema + storage bucket + RLS + admin role.
2. Build admin CRUD at `/admin/case-studies` (login → list → edit → upload).
3. Build `/work` index page reading published studies.
4. Build `/work/$slug` detail template with all sections + animations.
5. Wire home `Work` section + header/footer nav to the new routes.
6. Seed one case study end-to-end to verify the flow.
