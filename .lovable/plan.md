## Goal
Restructure the Solution steps on case study pages so each step is a single stacked column: text on top (left-aligned), image below at 16:9 (1600×900) on all viewports.

## Changes

### `src/routes/case-study.$id.tsx` — Solution section (`showSolution` block)
Replace the current `grid md:grid-cols-2 ... items-center` (with alternating reverse order) with a stacked block per step:

```
<div class="max-w-3xl">           ← text block, left-aligned
  Step 0X
  <h3> step.title </h3>
  <p>  step.body  </p>
</div>
<div class="mt-8">                ← media block, 16:9 on all viewports
  MockupFrame / VideoPlaceholder  (aspect="aspect-[16/9]")
</div>
```

Details:
- Remove the `i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""` alternating logic — every step uses text → image order.
- Pass `aspect="aspect-[16/9]"` to `MockupFrame` and `VideoPlaceholder`.
- Keep the existing gradient + emoji rotation and the `Reveal` wrapper.
- Text stays in `max-w-3xl`; image stretches `w-full` to the section's container.

### Out of scope
- Process section, Hero, Gallery, Problem, Results, Next — unchanged.
- No data or component edits (`MockupFrame` / `VideoPlaceholder` already accept `aspect`).
