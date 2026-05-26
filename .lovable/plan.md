## Goal
Add the uploaded Lesublet assets (1 wireframe, 3 design-language illustrations, 6 final-design screens) and wire them into the Lesublet case study's Process section so the carousels and the wireframe step show real images instead of placeholders.

## Asset copy
Copy uploads → `src/assets/case-studies/`:
- `Lesublet- wireframe.png` → `lesublet-wireframe.png`
- `Lesublet- Design language image 1..3.png` → `lesublet-design-language-1..3.png`
- `Lesublet- Final Design image 1..6.png` → `lesublet-final-design-1..6.png`

## `src/data/case-studies.ts`
1. Import all 10 new assets.
2. Extend the `process` item type to accept optional media payloads:
   ```ts
   process?: {
     title: string;
     body: string;
     media: "carousel" | "image";
     image?: string;        // for media: "image"
     images?: string[];     // for media: "carousel"
   }[];
   ```
3. Update the Lesublet `process` entries:
   - Wireframes → `media: "image"`, `image: lesubletWireframe`
   - Design language → `images: [dl1, dl2, dl3]`
   - Final design → `images: [fd1..fd6]`

## `src/routes/case-study.$id.tsx` (Process render only)
- Carousel branch: if `item.images?.length`, map them to `<img src=... className="aspect-[4/5] w-full rounded-2xl object-cover border border-border/60" />` inside the existing snap-x carousel; otherwise fall back to current 3× `ImagePlaceholder`.
- Image branch: if `item.image`, render `<img src={item.image} className="aspect-[16/9] w-full rounded-2xl object-cover border border-border/60" />`; otherwise current `ImagePlaceholder`.

## Out of scope
- No changes to Solution/Results/Hero/Gallery.
- No changes to other case studies.
- Lesublet-marketing gallery stays as-is.
