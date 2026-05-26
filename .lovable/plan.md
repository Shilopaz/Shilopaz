## Build the case study template (empty shells + image placeholders)

Goal: ship the **page structure** end-to-end so the user can see the full layout. Real content + the admin CMS come later. Every text block shows a placeholder title; every image slot shows an empty box labeled with the **exact recommended dimensions**.

### What gets built

A single dynamic route `/work/$slug` rewritten to match the asafovdat/BeyondMinds structure. For now it just renders the static template (no DB read yet); we wire content in a later pass.

### Page anatomy

```text
┌────────────────────────────────────────────────────────────┐
│ side nav (desktop)   HERO                                  │
│ · Overview           ╔════════════════════════════╗        │
│ · Starting point     ║  PROJECT NAME              ║ ← outlined title
│ · Inspiration        ╚════════════════════════════╝        │
│ · Re-Design          subtitle / one-liner                  │
│ · Implementation     [🟢 tag]  [⚡ tag]  [👤 tag]           │
│                      ┌──── COVER IMAGE ────┐               │
│                      │ 2400 × 1500 (16:10) │               │
│                      └─────────────────────┘               │
│                                                            │
│                      ── 01 · Overview ──                   │
│                      ┌ About ┬ Project ┬ Goal ┐  (3 col)   │
│                      │ ····· │ ······· │ ···· │            │
│                      └───────┴─────────┴──────┘            │
│                                                            │
│                      ── 02 · Starting point ──             │
│                      [carousel — 1600 × 1000 per slide]    │
│                      ┌── compare ──┐  ┌── compare ──┐      │
│                      │ ✗ Old       │  │ ✓ New       │      │
│                      └─────────────┘  └─────────────┘      │
│                                                            │
│                      ── 03 · Inspiration ──                │
│                      [image grid — 1200 × 1200 square]     │
│                                                            │
│                      ── 04 · Re-Design ──                  │
│                      [color palette swatches]              │
│                      [old vs new pair — 1600 × 1000]       │
│                      [icon grid 6×]                        │
│                                                            │
│                      ── 05 · Implementation ──             │
│                      [fullbleed — 2880 × 1600]             │
│                      [2-up grid — 1400 × 1000 each]        │
│                                                            │
│                      ── Next project →                     │
└────────────────────────────────────────────────────────────┘
```

### Recommended image sizes (shown inline on each placeholder)

| Slot                         | Recommended size (px) | Ratio  | Notes                              |
| ---------------------------- | --------------------- | ------ | ---------------------------------- |
| Hero cover                   | **2400 × 1500**       | 16:10  | JPG, ≤ 500 KB                      |
| Highlight tag icon           | **400 × 400**         | 1:1    | PNG/SVG, transparent ok            |
| Carousel slide               | **1600 × 1000**       | 16:10  | JPG                                |
| Compare (Old/New) image      | **1600 × 1000**       | 16:10  | JPG, identical aspect on both side |
| Inspiration grid tile        | **1200 × 1200**       | 1:1    | JPG                                |
| 2-up gallery image           | **1400 × 1000**       | 7:5    | JPG                                |
| Fullbleed band               | **2880 × 1600**       | 16:9-ish | JPG, ≤ 800 KB                    |
| Icon                         | **256 × 256**         | 1:1    | SVG preferred                      |
| Next-project cover           | same as Hero cover    | 16:10  | reused                             |

All max width caps at 2880 px so retina screens stay crisp without bloating bundles. Aim for JPG quality 80; use PNG/SVG only for icons or transparent assets.

### Components I'll add

- `src/components/case-study/SideNav.tsx` — sticky vertical nav with rotated labels + IntersectionObserver active state.
- `src/components/case-study/OutlinedTitle.tsx` — huge `-webkit-text-stroke` headline with solid fallback.
- `src/components/case-study/ImagePlaceholder.tsx` — dashed-border box that prints the recommended dimensions inside it (e.g. `2400 × 1500 · 16:10`).
- `src/components/case-study/SectionHeader.tsx` — `01 · Overview` style numbered heading.
- Block primitives (presentational only, no data yet):
  `TextColumns`, `Compare`, `ColorPalette`, `Carousel` (wraps existing embla), `ImageGrid`, `Fullbleed`, `Quote`.

### What I'm NOT touching this round

- Admin CMS, login, auth, server functions for the new model.
- Database migration for new tables. The current tables stay; the route just renders a static template.
- Home page wiring / nav links to `/work`.

When you're happy with the template's look, we'll do the DB + CMS pass and plug real content in.

### Tech notes

- Outlined hero: `color: transparent; -webkit-text-stroke: 1.5px currentColor;` with `@supports not` fallback.
- Side nav active state: `IntersectionObserver` on `<section id={slug}>` with `rootMargin: "-40% 0px -55% 0px"`.
- Smooth scroll: native `scroll-behavior: smooth` on `html`, with anchor `scroll-margin-top` to clear the fixed header.
- `ImagePlaceholder` uses semantic tokens only (no raw colors); dashed border + centered caption.
- Mobile: side nav collapses to a small top-of-section pill; layout becomes single column.
