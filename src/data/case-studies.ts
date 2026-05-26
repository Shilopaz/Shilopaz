import glassesUsaLogo from "@/assets/logos/glasses-usa.svg";
import maytronicsLogo from "@/assets/logos/maytronics.svg";
import verlioLogo from "@/assets/logos/verlio.svg";
import lesubletLogo from "@/assets/logos/lesublet.svg";

export type CaseStudy = {
  id: string;
  client: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  timeline: string;
  platform: string;
  impact: string;
  cover: { gradient: string; emoji: string };
  logo: string;
  description: string;
  problem: { headline: string; body: string; pains: string[] };
  solution: { headline: string; body: string; steps: { title: string; body: string }[] };
  results: { headline: string; body: string; metrics: { label: string; value: string }[] };
  overview?: { about: string; project: string; goal: string };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "glassesusa",
    client: "GlassesUSA",
    title: "1-Click Checkout for Returning Users",
    subtitle:
      "GlassesUSA is a direct-to-consumer eyewear platform offering prescription glasses, sunglasses, and contact lenses online. It combines e-commerce with tools like virtual try-on and home fitting to simplify choosing eyewear.",
    year: "2025",
    role: "Lead Product Designer",
    timeline: "Q1 – Q3 2025",
    platform: "Web (Desktop & Mobile)",
    impact: "Homepage CVR +24%, AOV +11%, repeat purchases +18% within two quarters.",
    cover: { gradient: "from-amber-400/30 via-rose-500/20 to-indigo-600/30", emoji: "🕶️" },
    logo: glassesUsaLogo,
    description:
      "Leading homepage and retention redesigns — data-driven A/B tests that lifted conversion and AOV quarter over quarter.",
    overview: {
      about:
        "GlassesUSA is a direct-to-consumer eyewear platform offering prescription glasses, sunglasses, and contact lenses online. It combines e-commerce with tools like virtual try-on and home fitting to simplify choosing eyewear.",
      project:
        "This project focuses on the retention layer of the website, designing experiences that improve how returning users re-engage and shop again.",
      goal: "Design a returning-customer experience that reduces friction in reordering by using saved purchase data to help users quickly purchase new frames.",
    },
    problem: {
      headline: "Buying prescription glasses is complicated.",
      body: "After finding a new frame, returning users still had to repeat the full prescription and lens-selection flow from scratch. While reordering the exact same frame was supported, purchasing a new frame offered no personalized continuation of their previous experience.",
      pains: [
        "Returning users showed 14% lower AUV.",
        "Users had to repeat a 5-step lens and prescription funnel.",
        "Returning customers experienced the same flow as first-time users.",
      ],
    },
    solution: {
      headline: "One-Click Checkout.",
      body: "Designed a streamlined flow that remembers the user's previous prescription and lens selection, allowing them to purchase a new frame without repeating the entire lens setup process.",
      steps: [
        {
          title: "Direct users to the right flow",
          body: "Users can choose whether to keep their existing lenses and prescription or start a new lens selection flow.",
        },
        {
          title: "Dedicated checkout",
          body: "Bypass the lens funnel and cart flow entirely, bringing users directly to a pre-filled checkout with their saved details and prescription information.",
        },
      ],
    },
    results: {
      headline: "Simple design that drives better results",
      body: "These features help users make decisions faster, reduce cart abandonment, and increase average order value by allowing them to retain previously selected coatings and add-ons from past purchases.",
      metrics: [
        { label: "Conversion Rate", value: "+5.6%" },
        { label: "AUV", value: "+15.3%" },
        { label: "Revenue", value: "+$215K" },
      ],
    },
  },
  {
    id: "maytronics",
    client: "Maytronics",
    title: "Designing a app for pool cleaning robots",
    subtitle: "An app that connects to multiple pool cleaning robots, enabling seamless purchasing of spare parts and official accessories.",
    year: "2023",
    role: "Senior Product Designer",
    timeline: "18 months",
    platform: "iOS, Android",
    impact: "App-store rating 2.9 → 4.6, support tickets down 41%, 220K connected devices in year one.",
    cover: { gradient: "from-cyan-400/30 via-blue-500/20 to-indigo-700/30", emoji: "🌊" },
    logo: maytronicsLogo,
    description:
      "Unified seven companion apps into one connected experience for robotic pool cleaners — shipped across 12 markets.",
    problem: {
      headline: "Seven apps. One frustrated customer.",
      body: "Each product line shipped its own companion app — different IA, different connection flows, different visual language. Owners with two cleaners had to install two apps and re-learn both.",
      pains: [
        "Bluetooth pairing failure rate above 30% on first attempt.",
        "Inconsistent terminology between hardware lines confused support.",
        "No path to add features without forking another codebase.",
      ],
    },
    solution: {
      headline: "One control surface, every device.",
      body: "I led the design of a unified architecture, a hardware-agnostic onboarding flow, and a token-based design system shared across mobile and embedded screens.",
      steps: [
        { title: "Device-agnostic IA", body: "A single home that adapts its controls to whatever robot is paired — no separate apps." },
        { title: "Guided pairing", body: "Step-by-step pairing with live diagnostics dropped first-attempt failure to under 8%." },
        { title: "Shared design system", body: "Tokens, components and motion specs consumed by 4 mobile and 2 embedded teams." },
      ],
    },
    results: {
      headline: "A platform, not an app.",
      body: "The unified app shipped to 12 markets and became the default companion for every new SKU. The design system cut new-screen delivery time in half.",
      metrics: [
        { label: "Rating", value: "4.6★" },
        { label: "Tickets", value: "-41%" },
        { label: "Devices", value: "220K" },
      ],
    },
  },
  {
    id: "verlio",
    client: "Verlio",
    title: "AI Spanish Teacher",
    subtitle: "Web application powered by intelligent agents that deliver a natural, deeply personalized conversational experience tailored to each student's fluency.",
    year: "2024",
    role: "Product Designer",
    timeline: "9 months",
    platform: "Web app",
    impact: "Time-to-insight cut by 47%, weekly active accounts +2.3×, NPS 31 → 58.",
    cover: { gradient: "from-violet-500/30 via-fuchsia-500/20 to-sky-500/30", emoji: "✦" },
    logo: verlioLogo,
    description:
      "Designed the core analytics surface — turning dense AI output into a calm, decision-ready interface used by ops and revenue teams.",
    problem: {
      headline: "Powerful model, overwhelming UI.",
      body: "Verlio's AI surfaced hundreds of signals per account, but the original dashboard dumped them in a wall of charts. Users couldn't tell what mattered first.",
      pains: [
        "No hierarchy — every chart treated as equally important.",
        "AI explanations buried inside tooltips and modals.",
        "Filters and segments reset on every navigation.",
      ],
    },
    solution: {
      headline: "From dashboard to decision surface.",
      body: "We restructured the workspace around a daily 'what changed' view, surfaced AI rationale inline, and rebuilt segmentation as a persistent layer across the product.",
      steps: [
        { title: "What-changed home", body: "A single ranked feed of the day's most meaningful shifts, with one-click drill-in." },
        { title: "Inline AI rationale", body: "Every chart explains itself in plain language — no modals, no tooltips required." },
        { title: "Persistent segments", body: "Segments behave like a workspace context — set once, applied everywhere." },
      ],
    },
    results: {
      headline: "Confidence, not just charts.",
      body: "After rollout, sessions got shorter and decisions came faster. Customer interviews showed users finally trusted the model — because they could see why it said what it said.",
      metrics: [
        { label: "Time to insight", value: "-47%" },
        { label: "Weekly active", value: "2.3×" },
        { label: "NPS", value: "58" },
      ],
    },
  },
  {
    id: "lesublet",
    client: "Lesublet",
    title: "Sublet platform startup",
    subtitle: "A web platform for searching and listing sublets, built to support a rapidly growing user base.",
    year: "2022",
    role: "Solo Product Designer",
    timeline: "14 months",
    platform: "Web, iOS, Android",
    impact: "MAU +112%, host activation +63%, time-to-first-booking cut from 9 to 3 days.",
    cover: { gradient: "from-emerald-400/30 via-teal-500/20 to-sky-600/30", emoji: "🏠" },
    logo: lesubletLogo,
    description:
      "End-to-end product design for a peer-to-peer sublet marketplace — doubled MAU and cut time-to-first-booking from 9 to 3 days.",
    problem: {
      headline: "A two-sided marketplace stuck on one side.",
      body: "Lesublet had renters but couldn't convert hosts. Listing creation took 22 minutes on average, and most users abandoned during ID verification.",
      pains: [
        "22-minute listing flow with 71% drop-off.",
        "No clarity on pricing — hosts under- or over-priced consistently.",
        "Trust signals invisible to renters browsing the feed.",
      ],
    },
    solution: {
      headline: "Make listing feel like sharing, not filing.",
      body: "We rebuilt listing as a conversational flow with smart defaults, added a transparent price-suggestion engine, and elevated host verification across the renter feed.",
      steps: [
        { title: "Conversational listing", body: "12 steps collapsed into 5 chat-like screens — listing time fell to 6 minutes." },
        { title: "Smart pricing", body: "ML-backed price suggestion with explainable signals built into the UI." },
        { title: "Trust everywhere", body: "Verified badges, reviews and response time surfaced inline in cards." },
      ],
    },
    results: {
      headline: "Liquidity, finally.",
      body: "Listings doubled in three months. The platform crossed profitability in Q4 of that year, driven by host growth — not paid acquisition.",
      metrics: [
        { label: "MAU", value: "+112%" },
        { label: "Host activation", value: "+63%" },
        { label: "Time to booking", value: "3 days" },
      ],
    },
  },
  {
    id: "lesublet-marketing",
    client: "Lesublet",
    title: "Lesublet marketing and social media",
    subtitle: "Creating a unified design language for use across the web app, marketing campaigns, and social media platforms.",
    year: "2021",
    role: "Product & Brand Designer",
    timeline: "6 months",
    platform: "Web, Instagram, Email",
    impact: "Organic reach 5×, email CTR +38%, brand recall doubled in user surveys.",
    cover: { gradient: "from-fuchsia-500/30 via-orange-400/20 to-amber-300/30", emoji: "✨" },
    logo: lesubletLogo,
    description:
      "Modular brand and content system that 5×'d organic reach and dropped campaign turnaround from 3 days to 4 hours.",
    problem: {
      headline: "Beautiful one-offs, no system.",
      body: "Marketing was shipping high-effort assets every week with no compounding equity — each campaign looked like a different brand.",
      pains: [
        "Every asset designed from scratch — 3 days per campaign.",
        "No visual continuity between product, email and social.",
        "Performance impossible to attribute to creative.",
      ],
    },
    solution: {
      headline: "A brand kit built like a product.",
      body: "I designed a modular content system with templated layouts, motion presets, and tone guidance — so marketing could ship daily without losing the look.",
      steps: [
        { title: "Template library", body: "12 social, 6 email, 4 web templates with locked structure and free content slots." },
        { title: "Motion presets", body: "Three reusable motion treatments adopted across product and marketing." },
        { title: "Tone playbook", body: "A one-page voice guide marketers could actually use under deadline." },
      ],
    },
    results: {
      headline: "Velocity met identity.",
      body: "Campaign turnaround dropped from 3 days to 4 hours. Organic reach 5×'d in two quarters, and the system survived two marketing-team rotations unchanged.",
      metrics: [
        { label: "Organic reach", value: "5×" },
        { label: "Email CTR", value: "+38%" },
        { label: "Brand recall", value: "2×" },
      ],
    },
  },
];

export const getCaseStudy = (id: string) => caseStudies.find((c) => c.id === id);
export const getNextCaseStudy = (id: string) => {
  const i = caseStudies.findIndex((c) => c.id === id);
  return caseStudies[(i + 1) % caseStudies.length];
};