## Plan: Add CTA to Verlio Case Study Hero

### What
Add a "Try Verlio" CTA button below the subtitle/body text in the hero section of the Verlio case study page. Clicking it opens https://verlio.app/app.

### How

1. **Data layer — `src/data/case-studies.ts`**
   - Add an optional `cta?: { label: string; href: string }` field to the `CaseStudy` type.
   - Add `cta: { label: "Try Verlio", href: "https://verlio.app/app" }` to the Verlio case study entry.

2. **UI layer — `src/routes/case-study.$id.tsx`**
   - In the hero section, after the subtitle `<p>` (the `mt-4 max-w-2xl` body text), conditionally render an external link styled as a primary button when `study.cta` is present.
   - Use `target="_blank" rel="noopener noreferrer"` since it links outside the site.

### No other changes
Only touches the case study data type, the Verlio entry, and the hero markup. No backend or auth changes needed.