## Fix case study card layout + restack About section

### 1. Case study cards — prevent text from overlapping the logo

**Problem:** Logo is absolutely centered in the card; title + subtitle sit absolutely at the bottom. When subtitle text is long (or viewport narrows), the text block grows upward and overlaps the centered logo.

**Fix:** Replace the dual-absolute layout with a single flex column inside the card so the logo and text each get their own guaranteed zone, regardless of text length or screen size.

In `src/routes/index.tsx`, the card inner becomes:
- Flex column, full height
- Top zone (`flex-1`): centers the logo, with `min-h-0` so it can shrink but never get covered by text
- Bottom zone: title + subtitle, natural height, with a top divider/padding so it never visually crashes into the logo
- Subtitle gets `line-clamp-2` (or `line-clamp-3` on md) so unusually long copy can't blow out the card
- Keep the arrow chip top-right
- Keep the aspect ratio; the flex split adapts at every width

### 2. About section — stack headline above experience

In `src/routes/index.tsx`, change the About section grid from `md:grid-cols-[1fr_2fr]` (two-column) to a single column:
- Remove the `sticky top-32` wrapper
- Headline ("Five years designing for growth.") + subtitle render first, centered or left-aligned in a max-width container
- Experience list renders below, full width (keep the existing `period | company/role/body` row layout)
- Add appropriate spacing between the heading block and the job list

### Scope
- Only `src/routes/index.tsx`
- No changes to data, routes, or other components
