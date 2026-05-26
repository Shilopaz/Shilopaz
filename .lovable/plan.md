## Verlio case study update

### Content (`src/data/case-studies.ts`)
Update the `verlio` entry:
- Add `overview` with the new About / Project / Goal copy.
- Replace `problem` headline + body + 3 pains with the new copy.
- Replace `solution` with new headline + body and only **2 steps**: "Signup" and "Personal feel" (with the new bodies).
- Remove `results` content from rendering by adding a flag (see below). Keep the field populated but the page will skip it.

Add two optional fields to the `CaseStudy` type (Verlio-only, others unchanged):
- `heroMedia?: { kind: "video"; src?: string }` — marks hero as a once-play video slot.
- `hideResults?: boolean` — hides the Results section.
- Extend `solution.steps[]` with optional `media?: "video" | "image"` so each step can render a video slot.

For Verlio set: `heroMedia: { kind: "video" }`, `hideResults: true`, both steps `media: "video"`.

### Rendering (`src/routes/case-study.$id.tsx`)

1. **Hero**: when `study.heroMedia?.kind === "video"`, render a styled video placeholder card (same frame/aspect as current `MockupFrame`) instead of `MockupFrame`. Placeholder shows a play icon + "Video · plays once" label, dashed border, matching gradient background. Wire it so swapping in a real `<video src autoPlay muted playsInline />` (no `loop`) later is a one-line change.
2. **Results section**: wrap the entire Results `<section>` in `{!study.hideResults && (...)}`. Keep the "Next project" section as-is.
3. **Section numbering**: recompute so Problem = 01, Solution = 02 when `hideResults` is true (Results was 03 — no renumber needed there since it's hidden, but make sure Solution index logic still works for Verlio which has no `process`).
4. **Solution steps with video**: in the step loop, when `step.media === "video"` render a video placeholder card in the same slot currently occupied by `MockupFrame`. Otherwise keep the existing `MockupFrame`. Same alternating left/right layout, same aspect.

### Placeholder component
Reuse `ImagePlaceholder` styling but add a small inline `VideoPlaceholder` (in the route file or `src/components/case-study/VideoPlaceholder.tsx`) — dashed border, play-icon, "Video — plays once" caption, accepts the same aspect as `MockupFrame` so layout is preserved.

### Out of scope
- No real video files uploaded yet (placeholders only — user will provide later).
- No changes to other case studies.
- No changes to "Next project" block.

### Files touched
- `src/data/case-studies.ts` — type + Verlio data.
- `src/routes/case-study.$id.tsx` — hero video slot, hide Results, step video slot.
- `src/components/case-study/VideoPlaceholder.tsx` — new (small).