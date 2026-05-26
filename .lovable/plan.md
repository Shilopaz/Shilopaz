## Goal
Add a second results narrative to the Maytronics case study.

## Changes

### `src/data/case-studies.ts`
- Extend the `CaseStudy` type with an optional `resultsExtra?: { headline: string; body: string }` field.
- Add `resultsExtra` to the `maytronics` entry with:
  - headline: "One app to control Maytronics products"
  - body: "A unified application designed for both new and existing users to manage and maintain their pool cleaning devices in one simple experience, supporting daily operation and maintenance with ease."

### `src/routes/case-study.$id.tsx`
- After the existing Results section, conditionally render a second narrative block when `study.resultsExtra` is present.
- Style it as a clean text-focused section (no metrics) to sit alongside the existing results with numbers.