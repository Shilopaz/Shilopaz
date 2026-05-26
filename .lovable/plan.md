## Contact modal

Replace the "Contact" mailto link in the header with a button that opens a modal.

### Modal content
- Title: "Contact me"
- Three options, each a row with icon + label:
  - **LinkedIn** → opens https://www.linkedin.com/in/shilopaz/ in new tab
  - **Email** → `mailto:Shilopaz5@gmail.com` (label shows the address)
  - **Phone** → on desktop (sm+): shows `054-217-2796` as text/copyable link (`tel:`); on mobile: shows just a phone icon button that triggers `tel:0542172796`

### Implementation
- New component `src/components/ContactModal.tsx` using existing shadcn `Dialog` (already in project).
- Icons from `lucide-react`: `Linkedin`, `Mail`, `Phone`.
- `SiteHeader.tsx`: replace the `<a href="mailto:...">Contact</a>` with a `<button>` controlling modal open state. Keep the same pill styling.
- Also wire the footer's email button to open the same modal (optional — confirm if desired, otherwise leave footer untouched).

### Scope
- Files: `src/components/ContactModal.tsx` (new), `src/components/SiteHeader.tsx` (edit).
- No data/route changes.