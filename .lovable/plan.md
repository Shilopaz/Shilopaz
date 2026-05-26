## Goal
Give the Lesublet Marketing case study a unique layout: Hero → Overview (About / The project / Goal) → 1:1 image grid → Next project. No Problem, Solution, Process, or Results sections.

## Changes

**`src/data/case-studies.ts`** — update only the `lesublet-marketing` entry:
- Add `layout: "gallery"` and `gallery: { count: 6 }` to the entry.
- Add `overview` with the user's text:
  - **About Lesublet**: "Creating a unified design language for use across the web app, marketing campaigns, and social media platforms."
  - **The project**: "Developing a unified design language for marketing campaigns and the company's Instagram presence, ensuring a consistent visual identity across all platforms. The goal was to establish a recognizable and cohesive brand feel that translates seamlessly between product, marketing, and social content."
  - **Goal**: "Build a consistent design language that feels youthful, modern, and engaging across all brand touchpoints."
- Keep `problem`, `solution`, `results` in the object (the `CaseStudy` type requires them) but they won't render.

**`src/data/case-studies.ts` type** — extend `CaseStudy` with optional `layout?: "gallery"` and `gallery?: { count: number }`.

**`src/routes/case-study.$id.tsx`**:
- Read `study.layout`. When `layout === "gallery"`:
  - Skip the Problem, Solution, Process, and Results sections entirely.
  - Render a new section after Overview: a responsive grid of `ImagePlaceholder` tiles with `ratio="1:1"` (2 cols on mobile, 3 cols on md+), count driven by `study.gallery.count`.
- Hero + Overview + Next project remain unchanged.

## Out of scope
- No edits to other case studies.
- No real image uploads — placeholders only.
- No new components — reuse `ImagePlaceholder`.