import glassesUsaLogo from "@/assets/logos/glasses-usa.svg";
import maytronicsLogo from "@/assets/logos/maytronics.svg";
import verlioLogo from "@/assets/logos/verlio.svg";
import verlioHero from "@/assets/case-studies/verlio-hero.mov";
import verlioThumb from "@/assets/case-studies/verlio-thumb.png";
import verlioStep1 from "@/assets/case-studies/verlio-step-1.mov";
import verlioStep2 from "@/assets/case-studies/verlio-step-2.mov";
import lesubletLogo from "@/assets/logos/lesublet.svg";
import glassesUsaHero from "@/assets/case-studies/glassesusa-hero.png";
import glassesUsaStep1 from "@/assets/case-studies/glassesusa-step-1.png";
import glassesUsaStep2 from "@/assets/case-studies/glassesusa-step-2.png";
import maytronicsWireframe from "@/assets/case-studies/maytronics-wireframe.png";
import maytronicsDesignLanguage1 from "@/assets/case-studies/maytronics-design-language-1.png";
import maytronicsDesignLanguage2 from "@/assets/case-studies/maytronics-design-language-2.png";
import maytronicsDesignLanguage3 from "@/assets/case-studies/maytronics-design-language-3.png";
import maytronicsDesignLanguage4 from "@/assets/case-studies/maytronics-design-language-4.png";
import maytronicsDesignSystem from "@/assets/case-studies/maytronics-design-system.png";
import maytronicsHero from "@/assets/case-studies/maytronics-hero.png";
import maytronicsFinal1 from "@/assets/case-studies/maytronics-final-1.png";
import maytronicsFinal2 from "@/assets/case-studies/maytronics-final-2.png";
import maytronicsFinal3 from "@/assets/case-studies/maytronics-final-3.png";
import maytronicsFinal4 from "@/assets/case-studies/maytronics-final-4.png";
import maytronicsFinal5 from "@/assets/case-studies/maytronics-final-5.png";
import maytronicsFinal6 from "@/assets/case-studies/maytronics-final-6.png";
import lesubletHero from "@/assets/case-studies/lesublet-hero.png";
import lesubletMarketingHero from "@/assets/case-studies/lesublet-marketing-hero.png";
import lesubletMarketing1 from "@/assets/case-studies/lesublet-marketing-1.png";
import lesubletMarketing2 from "@/assets/case-studies/lesublet-marketing-2.png";
import lesubletMarketing3 from "@/assets/case-studies/lesublet-marketing-3.png";
import lesubletMarketing4 from "@/assets/case-studies/lesublet-marketing-4.png";
import lesubletMarketing5 from "@/assets/case-studies/lesublet-marketing-5.png";
import lesubletMarketing6 from "@/assets/case-studies/lesublet-marketing-6.png";
import lesubletMarketing7 from "@/assets/case-studies/lesublet-marketing-7.png";
import lesubletMarketing8 from "@/assets/case-studies/lesublet-marketing-8.png";
import lesubletMarketing9 from "@/assets/case-studies/lesublet-marketing-9.png";
import lesubletMarketing10 from "@/assets/case-studies/lesublet-marketing-10.png";
import lesubletMarketing11 from "@/assets/case-studies/lesublet-marketing-11.png";
import lesubletMarketing12 from "@/assets/case-studies/lesublet-marketing-12.png";
import lesubletWireframe from "@/assets/case-studies/lesublet-wireframe.png";
import lesubletDesignLanguage1 from "@/assets/case-studies/lesublet-design-language-1.png";
import lesubletDesignLanguage2 from "@/assets/case-studies/lesublet-design-language-2.png";
import lesubletDesignLanguage3 from "@/assets/case-studies/lesublet-design-language-3.png";
import lesubletFinalDesign1 from "@/assets/case-studies/lesublet-final-design-1.png";
import lesubletFinalDesign2 from "@/assets/case-studies/lesublet-final-design-2.png";
import lesubletFinalDesign3 from "@/assets/case-studies/lesublet-final-design-3.png";
import lesubletFinalDesign4 from "@/assets/case-studies/lesublet-final-design-4.png";
import lesubletFinalDesign5 from "@/assets/case-studies/lesublet-final-design-5.png";
import lesubletFinalDesign6 from "@/assets/case-studies/lesublet-final-design-6.png";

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
  cover: { gradient: string; emoji: string; image?: string };
  logo: string;
  description: string;
  problem: { headline: string; body: string; pains: string[] };
  solution: {
    headline: string;
    body: string;
    steps: { title: string; body: string; media?: "video" | "image"; image?: string; video?: string }[];
  };
  results: { headline: string; body: string; metrics: { label: string; value: string }[] };
  overview?: { about: string; project: string; goal: string };
  process?: {
    title: string;
    body: string;
    media: "carousel" | "image";
    image?: string;
    images?: string[];
  }[];
  resultsCadence?: string;
  heroMedia?: { kind: "video"; src?: string };
  hideResults?: boolean;
  layout?: "gallery";
  gallery?: { count: number; images?: string[] };
  resultsExtra?: { headline: string; body: string };
  cta?: { label: string; href: string };
  thumbnail?: string;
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
    cover: {
      gradient: "from-amber-400/30 via-rose-500/20 to-indigo-600/30",
      emoji: "🕶️",
      image: glassesUsaHero,
    },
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
          image: glassesUsaStep1,
        },
        {
          title: "Dedicated checkout",
          body: "Bypass the lens funnel and cart flow entirely, bringing users directly to a pre-filled checkout with their saved details and prescription information.",
          image: glassesUsaStep2,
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
    subtitle:
      "Maytronics is the world's leading robotic pool cleaner company. They design and manufacture advanced, automated technologies that handle pool maintenance, safety, and water care for millions of homes and commercial pools worldwide.",
    year: "2023",
    role: "Senior Product Designer",
    timeline: "18 months",
    platform: "iOS, Android",
    impact: "App-store rating 2.9 → 4.6, support tickets down 41%, 220K connected devices in year one.",
    cover: { gradient: "from-cyan-400/30 via-blue-500/20 to-indigo-700/30", emoji: "🌊", image: maytronicsHero },
    logo: maytronicsLogo,
    description:
      "Unified seven companion apps into one connected experience for robotic pool cleaners — shipped across 12 markets.",
    overview: {
      about:
        "Maytronics is the world's leading robotic pool cleaner company. They design and manufacture advanced, automated technologies that handle pool maintenance, safety, and water care for millions of homes and commercial pools worldwide.",
      project:
        "I designed a new app from the ground up, using insights from the existing product, user interviews, and usability testing to guide key decisions and validate the experience.",
      goal: "Create a single app to control all Maytronics products, expand the user base, and introduce direct in-app sales of accessories and add-ons.",
    },
    problem: {
      headline: "Multiple product lines",
      body: "A wide range of products and variations needed to be unified into a single, consistent app experience with a cohesive look and feel.",
      pains: [
        "Over 150 different cleaners, each with unique configurations.",
        "The previous app had low usability and limited adoption.",
        "Maytronics had no direct-to-consumer sales channel.",
      ],
    },
    process: [
      {
        title: "Wireframe",
        body: "Defining the screens that fit user needs and business goals, in close collaboration with the development team. Making sketches and presenting them to the teams until the best direction emerges.",
        media: "image",
        image: maytronicsWireframe,
      },
      {
        title: "Design language",
        body: "We decided to go with an illustration language that feels updated and technological.",
        media: "carousel",
        images: [
          maytronicsDesignLanguage1,
          maytronicsDesignLanguage2,
          maytronicsDesignLanguage3,
          maytronicsDesignLanguage4,
        ],
      },
      {
        title: "Design system",
        body: "Deciding all the styles of the app — variables for colors, spacing, radii and font sizes. Designing components to keep the app consistent and easy for every designer to work on.",
        media: "image",
        image: maytronicsDesignSystem,
      },
      {
        title: "Final design",
        body: "Establishing a cohesive user experience across all Maytronics products to streamline interaction and align with strategic business objectives.",
        media: "carousel",
        images: [
          maytronicsFinal1,
          maytronicsFinal2,
          maytronicsFinal3,
          maytronicsFinal4,
          maytronicsFinal5,
          maytronicsFinal6,
        ],
      },
    ],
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
      headline: "One app to control Maytronics products",
      body: "A unified application designed for both new and existing users to manage and maintain their pool cleaning devices in one simple experience, supporting daily operation and maintenance with ease.",
      metrics: [
        { label: "Use per week", value: "75 min" },
        { label: "Downloads", value: "460K" },
        { label: "Revenue", value: "over 1M" },
      ],
    },
    resultsCadence: "Results per year",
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
    heroMedia: { kind: "video", src: verlioHero },
    hideResults: true,
    cta: { label: "Try Verlio", href: "https://verlio.app/app" },
    thumbnail: verlioThumb,
    overview: {
      about:
        "Verlio is an AI Spanish-English teacher designed to make learning Spanish simple, accessible, and flexible. The teacher adapts to the user's level and focuses on topics the user actually wants to discuss.",
      project:
        "I built an AI learning agent that personalizes the Spanish learning experience. It remembers each user's progress and preferences, and lets them control the length and format of each lesson. The experience is designed to fit naturally into daily life, whether at home, in the car, or on the go.",
      goal: "Create an AI teacher that feels as close as possible to a real tutor while effectively improving the user's Spanish skills, regardless of their current level.",
    },
    problem: {
      headline: "Learning a new language is challenging.",
      body: "Learning a new language is challenging due to limited and rigid learning methods. Existing solutions often fail to support consistent, engaging practice.",
      pains: [
        "Language learning apps can feel repetitive, unengaging, and costly.",
        "Traditional tutoring is time-consuming and not always accessible.",
        "It is difficult to find consistent opportunities to practice speaking.",
      ],
    },
    solution: {
      headline: "A personal AI teacher, anytime.",
      body: "An AI agent web app that enables users to learn anytime with a personal AI teacher that adapts to their lifestyle and needs.",
      steps: [
        {
          title: "Signup",
          body: "Users introduce themselves to the AI agent, including their interests, hobbies, and daily routine, allowing for a personalized learning experience from the start.",
          media: "video",
          video: verlioStep1,
        },
        {
          title: "Personal feel",
          body: "The AI teacher greets the user, checks in on their progress, and summarizes the last lesson, enabling a seamless continuation of learning from where they left off.",
          media: "video",
          video: verlioStep2,
        },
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
    cover: { gradient: "from-emerald-400/30 via-teal-500/20 to-sky-600/30", emoji: "🏠", image: lesubletHero },
    logo: lesubletLogo,
    description:
      "End-to-end product design for a peer-to-peer sublet marketplace — doubled MAU and cut time-to-first-booking from 9 to 3 days.",
    overview: {
      about:
        "Lesublet is a sublet marketplace startup designed to simplify how people list and discover short-term rentals.",
      project:
        "As the solo designer in an early-stage startup, I led the end-to-end design of the web app, focusing on creating the simplest and most reliable way to find and list sublets.",
      goal: "Build a platform that makes subletting both easy and secure.",
    },
    problem: {
      headline: "Subletting today exists mostly in informal channels.",
      body: "Subletting today exists mostly in informal channels, making the experience fragmented and risky.",
      pains: [
        "Difficult to find reliable sublets through platforms like Facebook.",
        "Lack of trust and transparency between users.",
        "No secure way to ensure payment or commitment.",
      ],
    },
    process: [
      {
        title: "Wireframes",
        body: "With limited initial data, I focused on understanding users through research and early testing. The wireframing phase helped define a clear, goal-driven experience that enables users to complete key actions quickly and effortlessly.",
        media: "image",
        image: lesubletWireframe,
      },
      {
        title: "Design language",
        body: "I developed a playful visual system based on \"hand\" illustrations to reflect the informal and human nature of subletting. These hands interact with UI elements by holding, pointing, and supporting them, creating a more engaging and memorable experience. The style extends across the product and marketing channels, reinforcing a consistent brand personality.",
        media: "carousel",
        images: [lesubletDesignLanguage1, lesubletDesignLanguage2, lesubletDesignLanguage3],
      },
      {
        title: "Final design",
        body: "The final interface is clean, intuitive, and focused on helping users quickly find and list sublets with confidence. This clarity and usability contributed to doubling the platform's user base within five months.",
        media: "carousel",
        images: [
          lesubletFinalDesign1,
          lesubletFinalDesign2,
          lesubletFinalDesign3,
          lesubletFinalDesign4,
          lesubletFinalDesign5,
          lesubletFinalDesign6,
        ],
      },
    ],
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
      headline: "A trusted sublet platform.",
      body: "A trusted sublet platform with strong traction in the market, improving both safety and accessibility for users.",
      metrics: [
        { label: "Users", value: "150K+" },
        { label: "Listings", value: "10K+" },
        { label: "Revenue (annual)", value: "₪15K" },
      ],
    },
    resultsCadence: "Results per year",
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
    cover: { gradient: "from-fuchsia-500/30 via-orange-400/20 to-amber-300/30", emoji: "✨", image: lesubletMarketingHero },
    logo: lesubletLogo,
    description:
      "Modular brand and content system that 5×'d organic reach and dropped campaign turnaround from 3 days to 4 hours.",
    layout: "gallery",
    gallery: {
      count: 12,
      images: [
        lesubletMarketing1,
        lesubletMarketing2,
        lesubletMarketing3,
        lesubletMarketing4,
        lesubletMarketing5,
        lesubletMarketing6,
        lesubletMarketing7,
        lesubletMarketing8,
        lesubletMarketing9,
        lesubletMarketing10,
        lesubletMarketing11,
        lesubletMarketing12,
      ],
    },
    overview: {
      about:
        "Creating a unified design language for use across the web app, marketing campaigns, and social media platforms.",
      project:
        "Developing a unified design language for marketing campaigns and the company's Instagram presence, ensuring a consistent visual identity across all platforms. The goal was to establish a recognizable and cohesive brand feel that translates seamlessly between product, marketing, and social content.",
      goal: "Build a consistent design language that feels youthful, modern, and engaging across all brand touchpoints.",
    },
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