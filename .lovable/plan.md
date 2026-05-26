## Goal
Add left/right arrow buttons to the Process-section carousels (currently snap-x overflow scrollers) so desktop users can page through images by clicking, while preserving the existing touch/scroll behavior on mobile.

## Scope
Only the carousel branch inside the Process section of `src/routes/case-study.$id.tsx` (the `item.media === "carousel"` block). No changes to Solution, Results, Hero, Gallery, or other case studies.

## Approach

1. **Extract the carousel into a small local component** `ProcessCarousel({ images })` defined at the bottom of `case-study.$id.tsx` to keep state isolated per step.

2. **Behavior**
   - Use a `ref` on the scroll container.
   - `scrollBy({ left: ±containerWidth * 0.42, behavior: "smooth" })` on arrow click (roughly one card width at desktop's `w-[40%]`).
   - Track scroll position via a scroll listener to disable the prev arrow at `scrollLeft <= 0` and the next arrow at `scrollLeft + clientWidth >= scrollWidth - 1`.

3. **Arrows (desktop only)**
   - Two circular buttons absolutely positioned over the carousel, vertically centered, `hidden md:flex`.
   - Use `ChevronLeft` / `ChevronRight` from `lucide-react`.
   - Styled with existing tokens: `bg-card/80 backdrop-blur border border-border/60 text-foreground hover:bg-card`, `size-10 rounded-full`, subtle shadow.
   - `aria-label="Previous image"` / `"Next image"`; `disabled:opacity-40 disabled:pointer-events-none`.

4. **Mobile untouched** — arrows hidden, native swipe + snap-x continues to work exactly as today.

5. **Markup tweak** — wrap the existing `-mx-5 px-5 overflow-x-auto` scroller in a `relative` container so arrows can be absolutely positioned over it. Keep the inner snap structure and `<img>` rendering identical.

## Out of scope
- No dots/pagination indicators.
- No autoplay.
- No keyboard handling beyond native focus/scroll.
- No changes to the single-image or placeholder branches.
