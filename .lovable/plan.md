## Lesublet case study — match Maytronics layout

Only edit `src/data/case-studies.ts`, `lesublet` entry. No route or component changes needed — Maytronics layout already supports `overview` + `process` + `results` + `resultsCadence`.

### Changes to `lesublet`

**Add `overview`:**

- about: "Lesublet is a sublet marketplace startup designed to simplify how people list and discover short-term rentals."
- project: "As the solo designer in an early-stage startup, I led the end-to-end design of the web app, focusing on creating the simplest and most reliable way to find and list sublets."
- goal: "Build a platform that makes subletting both easy and secure."

**Replace `problem`:**

- headline: "Subletting today exists mostly in informal channels."
- body: "Subletting today exists mostly in informal channels, making the experience fragmented and risky."
- pains:
  - "Difficult to find reliable sublets through platforms like Facebook."
  - "Lack of trust and transparency between users."
  - "No secure way to ensure payment or commitment."

**Add `process` (3 steps, replaces Solution rendering since Maytronics layout shows Process when present):**

1. Wireframes — body from brief, `media: "image"`
2. Design language — body from brief, `media: "carousel"`
3. Final design — body from brief, `media: "carousel"`

**Replace `results`:**

- headline: "A trusted sublet platform."
- body: "A trusted sublet platform with strong traction in the market, improving both safety and accessibility for users."
- metrics:
  - { label: "Users", value: "150K+" }
  - { label: "Listings", value: "10K+" }
  - { label: "Revenue (annual)", value: "₪15K" }
- Add `resultsCadence: "Results per year"`

**Leave `solution` field in place** (required by type) but it won't render because the route hides Solution when `process` is present (`showSolution = !hasProcess`).

### Out of scope

- `lesublet-marketing` untouched.
- No route/component edits.
- No real images (existing `ImagePlaceholder` carousel/image slots already render).