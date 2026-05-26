## Maytronics case study

### 1. Data shape (`src/data/case-studies.ts`)

Extend `CaseStudy` with two optional fields (only Maytronics uses them — other 4 untouched):

```ts
process?: {
  title: string;
  body: string;
  media: "carousel" | "image";
}[];
resultsCadence?: string; // e.g. "Results per year"
```

Update the Maytronics entry with the real copy:

- **subtitle / overview.about** → "Maytronics is the world's leading robotic pool cleaner company. They design and manufacture advanced, automated technologies that handle pool maintenance, safety, and water care for millions of homes and commercial pools worldwide."
- **overview.project** → "I designed a new app from the ground up, using insights from the existing product, user interviews, and usability testing to guide key decisions and validate the experience."
- **overview.goal** → "Create a single app to control all Maytronics products, expand the user base, and introduce direct in-app sales of accessories and add-ons."
- **problem.headline** → "Multiple product lines"
- **problem.body** → "A wide range of products and variations needed to be unified into a single, consistent app experience with a cohesive look and feel."
- **problem.pains** →
  - "Over 150 different cleaners, each with unique configurations"
  - "The previous app had low usability and limited adoption"
  - "Maytronics had no direct-to-consumer sales channel"
- **process** (new) →
  1. `Wireframe` · "Defining the screens that fit with user needs, business goals and considered with the development team. Making sketches and presenting them to the teams until the best sketch fits." · carousel
  2. `Design language` · "We decided to go with an illustration language that feels updated and technological." · carousel
  3. `Design system` · "Deciding all the styles of the app, creating variables of colors, spacing, radii and font sizes. Designing components to make the app consistent and easy for every designer to work on." · image
  4. `Final design` · "Establishing a cohesive user experience across all Maytronics products to streamline interaction and align with strategic business objectives." · carousel
- **results.metrics** →
  - `Use per week` → "75 min"
  - `Downloads` → "460K"
  - `Revenue` → "over 1M"
- **resultsCadence** → "Results per year"

Note: results.headline/body were left blank in your brief. I'll keep the current short placeholders so the section renders, and you can hand me the final copy next. (Or tell me to leave both blank and hide them — say the word.)

The existing `solution` block stays in the data file (no breaking change for other studies), but for Maytronics the route will render `process` instead of `solution` when present.

### 2. Route rendering (`src/routes/case-study.$id.tsx`)

- Add a new **Process** section between Problem and Solution, rendered only when `study.process` exists. Section header style matches the others (`02 · Process`); renumber Solution → `03` and Results → `04` for Maytronics only (computed indices, not hardcoded).
- Each process item:
  - Eyebrow `Step 0X`
  - Bold title (same scale as Solution steps)
  - Body paragraph
  - Media slot below — `carousel` renders a horizontally-scrollable row of 3 `ImagePlaceholder` cards; `image` renders a single full-width `ImagePlaceholder`. Real images can be wired in a follow-up.
- When `process` is present, hide the Solution section (Maytronics doesn't use it per your brief).
- The "Results per month" caption under the metrics grid becomes `study.resultsCadence ?? "Results per month"`, so Maytronics shows "Results per year".

### 3. Out of scope

- No new images uploaded — process media uses existing `ImagePlaceholder` cards. Send images whenever and I'll slot them in.
- Other 4 case studies untouched.
