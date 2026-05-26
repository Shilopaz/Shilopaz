## Case study card refinements

### Changes to each card container (homepage work grid)

1. **Subtle white stroke**: replace `border-border/60` with `border-white/10` (soft, low-opacity white outline that reads on the dark gradient).

2. **Equal logo sizing**: normalize all logos to roughly the GlassesUSA visual size. Use a fixed height instead of `max-h` so SVGs of different native dimensions all render at the same optical scale:
   - `h-10 md:h-12` with `w-auto`, `max-w-[55%]`, `object-contain`
   - GlassesUSA already sits around this height in the current layout, so other logos shrink to match.

3. **Move title + body inside the container, under the logo**:
   - Container becomes a vertical flex layout: logo block (centered, takes most of the space) + text block pinned to the bottom with padding.
   - Remove the title/description block that currently sits below the container.
   - Aspect ratio relaxed to accommodate the text — switch from `aspect-[4/3]` to `aspect-[4/3.4]` (slightly taller) or use `min-h` with auto height. Simpler: keep the rounded box but drop the fixed aspect ratio and use `p-8` + an internal min height so all cards match.

4. **Placeholder copy** for every card:
   - Header: `"Title"`
   - Body: `"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."`
   - Applied uniformly to all 5 cards (GlassesUSA, Maytronics, Verlio, Lesublet, Lesublet Marketing) for now.

### Technical notes
- Edits scoped to `src/routes/index.tsx` only — the placeholder text is hard-coded in the card markup, so `src/data/case-studies.ts` doesn't need to change.
- The hover arrow (`↗`) stays in the top-right of the container.
- Text styling inside the card: header `text-lg md:text-xl font-medium`, body `text-sm md:text-base text-muted-foreground leading-relaxed`.

### Out of scope
- No changes to the case study detail page, hero, header, footer, or the case-studies data file.
