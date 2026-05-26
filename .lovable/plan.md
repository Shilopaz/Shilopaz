### 1. Restructure data shape (`src/data/case-studies.ts`)

Change `results` to carry its own headline/body + the 3 KPI metrics. Remove the top-level `metrics` array (it now lives inside results). Drop the `takeaways` list — the new Results spec doesn't use it.

```ts
results: {
  headline: string;
  body: string;
  metrics: { label: string; value: string }[]; // free-form strings like "+5.6%", "+$215K"
};
```

Apply this shape to all 5 case studies. For the other 4 (Maytronics, Verlio, Lesublet, Lesublet-marketing) I will port their existing metric values into `results.metrics` with labels `CR`, `AUV`, `Revenue` where they map cleanly, or keep their original labels where they don't (e.g. Maytronics → `Rating`, `Tickets`, `Devices`). I'll keep existing headline/body text for those; this turn is about GlassesUSA content + the structural change.

### 2. Update GlassesUSA entry with the real copy

```text
subtitle  → "GlassesUSA is a direct-to-consumer eyewear platform offering
             prescription glasses, sunglasses, and contact lenses online.
             It combines e-commerce with tools like virtual try-on and home
             fitting to simplify choosing eyewear."

overview.about   → same as subtitle (about the company)
overview.project → "This project focuses on the retention layer of the
                    website, designing experiences that improve how
                    returning users re-engage and shop again."
overview.goal    → "Design a returning-customer experience that reduces
                    friction in reordering by using saved purchase data
                    to help users quickly purchase new frames."

problem.headline → "Buying prescription glasses is complicated."
problem.body     → "After finding a new frame, returning users still had
                    to repeat the full prescription and lens-selection
                    flow from scratch. While reordering the exact same
                    frame was supported, purchasing a new frame offered
                    no personalized continuation of their previous
                    experience."
problem.pains    → [
  "Returning users showed 14% lower AUV.",
  "Users had to repeat a 5-step lens and prescription funnel.",
  "Returning customers experienced the same flow as first-time users.",
]

solution.headline → "One-Click Checkout."
solution.body     → "Designed a streamlined flow that remembers the
                     user's previous prescription and lens selection,
                     allowing them to purchase a new frame without
                     repeating the entire lens setup process."
solution.steps    → [
  { title: "Direct users to the right flow",
    body:  "Users can choose whether to keep their existing lenses and
            prescription or start a new lens selection flow." },
  { title: "Dedicated checkout",
    body:  "Bypass the lens funnel and cart flow entirely, bringing
            users directly to a pre-filled checkout with their saved
            details and prescription information." },
]

results.headline → "Simple design that drives better results"
results.body     → "These features help users make decisions faster,
                    reduce cart abandonment, and increase average order
                    value by allowing them to retain previously selected
                    coatings and add-ons from past purchases."
results.metrics  → [
  { label: "CR",      value: "+5.6%"  },
  { label: "AUV",     value: "+15.3%" },
  { label: "Revenue", value: "+$215K" },
]
```

### 3. `src/routes/case-study.$id.tsx`

- Delete the entire standalone **Metrics** section (the one with "Key metrics" / "Quantifiable proof, before the deep dive.").
- In the **Results** section, replace the `takeaways` list with a 3-up grid of the new `results.metrics` cards — large value on top (display-size, e.g. `text-5xl md:text-6xl font-semibold` with `text-accent-gradient`), small uppercase label beneath. Use existing `Reveal` for staggered entry.
- Leave Hero, Overview, Problem, Solution, Next sections untouched.

### Out of scope

- I won't rewrite the other 4 case studies' real copy this turn — only port their existing numbers into the new `results.metrics` shape so the build stays green. You can hand me the real content per study next.
- No DB / CMS changes.
