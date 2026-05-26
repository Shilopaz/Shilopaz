Add an **Overview** section directly under the hero on `/case-study/$id`, matching the reference layout.

### Layout

```text
┌───────────────────────────────────────────────────────────┐
│  OVERVIEW                                                  │  ← huge left-aligned heading
│                                                            │
│  ABOUT THE COMPANY            THE PROJECT                  │  ← 2-col, bold uppercase labels
│  Body paragraph describing    Body paragraph describing    │
│  the company.                 the project / role.          │
│                                                            │
│  ─────────────────────────────────────────────────────     │  ← divider
│                                                            │
│                          GOAL                              │  ← centered label
│        Centered single-sentence goal statement.            │
└───────────────────────────────────────────────────────────┘
```

### Where & how

- Edit `src/routes/case-study.$id.tsx`. Insert the new section between the hero (`h-screen`) and the existing Metrics section.
- Pull copy from the existing `CaseStudy` entry. Extend `src/data/case-studies.ts` with three optional fields per study:
  - `overview.about` — "About the company" body
  - `overview.project` — "The project" body
  - `overview.goal` — single goal sentence
  Default to existing copy if not provided so I don't have to rewrite all entries up-front.
- Section markup:
  - Heading `OVERVIEW` — large display, uppercase, bold, left-aligned.
  - Two-column grid (`md:grid-cols-2`, generous gap), each with an uppercase bold label + muted-foreground body paragraph.
  - Thin border-divider.
  - Centered `GOAL` label + centered, slightly larger body sentence (max-w-3xl, mx-auto).
- Animate in with the existing `Reveal` component, staggered.
- Uses semantic tokens only (`foreground`, `muted-foreground`, `border`). No raw colors.

### Out of scope

- Not editing the `/work/$slug` template route this round.
- No DB / CMS work.
