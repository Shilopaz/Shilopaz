## Goal
Use the uploaded image as the cover for the GlassesUSA case study (hero + any other MockupFrame usages on the detail page). Keep emoji fallback for the other 4 case studies.

## Changes

### `src/assets/case-studies/glassesusa-hero.png` (new)
- Copy uploaded `GlassesUSA-_Hero.png` here.

### `src/data/case-studies.ts`
- Extend `cover` type: `{ gradient: string; emoji: string; image?: string }`.
- Import the new asset and add `image: glassesUsaHero` to the `glassesusa` entry's `cover`.

### `src/components/MockupFrame.tsx`
- Add optional `image?: string` prop.
- When `image` is provided: render `<img src={image} class="absolute inset-0 w-full h-full object-cover" alt="" />` over the gradient instead of the centered emoji. Keep gradient as background and `label` overlay behavior.

### `src/routes/case-study.$id.tsx`
- Pass `image={study.cover.image}` to all three `MockupFrame` usages (hero ~L102, solution section, next-project card) so the image shows wherever the cover renders.

## Out of scope
- Other case studies (still emoji).
- Home page cards (already logo-only, no change).
- No copy/metric changes.
