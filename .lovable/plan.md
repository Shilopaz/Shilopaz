## Case studies grid — logo-centered cards

Replace the emoji mockup cards on the homepage with dark, gradient containers featuring each project's SVG logo centered, with the project title and description below.

### Order
1. GlassesUSA
2. Maytronics
3. Verlio
4. Lesublet
5. Lesublet — Marketing

### What I'll build

1. **Copy SVGs** from uploads into `src/assets/logos/`:
   - `glasses-usa.svg`, `maytronics.svg`, `verlio.svg`, `lesublet.svg`
   (Lesublet Marketing reuses the Lesublet logo.)

2. **Update `src/data/case-studies.ts`** — replace the current entries with the 5 above in order. Each entry gets a `logo` import and short description. Add a new entry for "Lesublet — Marketing". (Year removed from the card display.)

3. **New `CaseStudyCard` component** (or inline in `index.tsx`):
   - Dark container (`bg-card` with a subtle radial/linear gradient overlay for depth, soft inner glow, border `border-border/60`, rounded-2xl).
   - Logo centered, capped to a sensible max width (e.g. `max-w-[55%]`, `max-h-16`) so all 4 logos visually balance regardless of native SVG size. Logos rendered via `<img src={logo}>` and tinted/kept white as they already are.
   - Aspect ratio `aspect-[4/3]` to match current grid.
   - Below the container: project title (no year) + the description, left-aligned.

4. **`src/routes/index.tsx`** — swap the `MockupFrame` usage in the work grid for the new card. Keep the existing grid layout (`md:grid-cols-2`, gaps, Reveal stagger, link to case study). Remove the year line and the role suffix on the right.

### Technical notes
- Logos are white-on-color SVGs already (per the SVG source), so they sit naturally on a dark gradient.
- Container gradient uses semantic tokens via a Tailwind utility like `bg-[radial-gradient(circle_at_30%_20%,hsl(var(--accent)/0.15),transparent_60%)]` layered over `bg-card`, plus a subtle bottom-right darker stop for depth.
- "Lesublet — Marketing" gets its own case study id (`lesublet-marketing`) and route data so the link still works.

### Out of scope
- No changes to the case study detail page.
- No changes to hero, about, header, footer.
