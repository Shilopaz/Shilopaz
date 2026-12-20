# Impactful Design Portfolio

Product Requirement Document (PRD)

Project Name: Shilo Paz – High-Conversion Product Design Portfolio

Platform: Lovable (React, Tailwind CSS, Shadcn/ui, Framer Motion)

Objective: Rebuild the existing portfolio from Framer to a high-performance, responsive web application that emphasizes impact-driven product design, clear data/revenue metrics, and engaging narrative structures for case studies.

1. Executive Summary & Design System

1.1 Core Vision

A modern, minimalist, premium portfolio for a high-impact Product Designer. The site must transition away from a generic visual showcase to a business-driven narrative, proving how user experience directly impacts conversion, data, and revenue.

1.2 Aesthetic & Motion Guidelines

Design Language: Clean typography, generous whitespace, dark-mode preferred (or sharp high-contrast modern light/dark), minimal border lines, and subtle drop shadows.

Core Scroll Experience: Keep the signature fluid feel of the previous Framer site. Page elements should smoothly fade and slide upwards as they enter the viewport using standard intersection observers or lightweight scroll triggers.

Asset Philosophy: Layouts must be robust. All visual placeholders must scale flawlessly. Images, UI mockups, and prototypes must never overflow or crop awkwardly; they must look perfect on ultra-wide monitors down to standard iPhones.

2. Architecture & Page Map

The application will feature a simplified, clean routing structure:

Homepage (/): Hook statement, Selected Case Studies grid, Services/About teaser, and Contact section.

Case Study Template (/case-study/:id): Deep-dive layout focused on Problem $\rightarrow$ Solution $\rightarrow$ Data-backed Results.

3. Detailed Component & Feature Requirements

3.1 Global Navigation

Desktop: Sticky or floating glassmorphism header with minimal layout (Logo / Name, Work, About, Contact).

Mobile: Responsive burger menu or streamlined top navigation bar that elegantly adapts without crowding small screens.

3.2 The Animated Data Component (Metric Counter Card)

Requirement: A dynamic component specifically for data visualization and revenue highlights.

Behavior: When the component scrolls into view, the figures (e.g., percentages, revenue totals, conversion spikes) must animate smoothly starting from zero and counting up to the target value (e.g., 0% to +24%, $0 to $120K).

Implementation Note for Lovable: Build using a standard React state timer or an integrated lightweight numerical counter utility linked to a viewport visibility trigger (react-intersection-observer style).

3.3 Dynamic Responsive Media Containers

Requirement: An image/mockup component designed to elegantly display complex app designs and dashboards across all screen breakpoints.

Behavior: Uses CSS flex/grid boxes with flexible aspect ratios (object-contain or object-cover safely contained). High-resolution mockups must downscale gracefully on mobile devices without clipping essential details or distorting layouts.

4. Case Study Blueprint (The Structural Framework)

Every case study page must strictly adhere to the new structured layout:

Section 1: Hero & High-Level Executive Summary

Title & Subtitle: Big bold typography stating the project name and the primary metric achieved (e.g., "Redesigning X to boost conversion by 24%").

Context Metadata: Role, Timeline, Platform, and a summary block highlighting the key business impact.

Section 2: The Key Metrics Dashboard

A dedicated visual grid highlighting 2–3 core data points using the Animated Data Component. This gives hiring managers and stakeholders immediate, quantifiable proof of success before they read the deep dive.

Section 3: The Problem Statement (Clear & Direct)

A concise section outlining what was broken, user pain points, and the baseline metrics before the design intervention.

Section 4: The Strategic Solution & Iterations

An alternating interactive grid or step-by-step showcase linking design iterations to specific solutions.

Includes responsive image wrappers displaying clear before/after comparisons or interactive wireframe flows.

Section 5: Final Results & Learnings

A concluding overview of the long-term impact on revenue, team velocity, or platform scaling, ending with a clear Call to Action to return to the homepage or view the next project.

5. Technical & Performance Requirements (Lovable Instructions)

Framework: Vite + React + TypeScript + Tailwind CSS.

UI Components: Build using standard primitives from Radix UI / shadcn/ui for high accessibility and seamless cross-browser support.

Animations: Use custom Tailwind transitions or native framer-motion configurations tailored to React environments.

Performance: Implement native lazy loading for high-fidelity case study images to optimize load times and asset delivery.

6. Recommended Phase-by-Phase Prompt Plan for Lovable

When you are ready to build this directly inside Lovable, copy and paste these exact prompts in order:

Prompt 1 (Shell & Design System): > "Create a premium, minimalist designer portfolio using React and Tailwind CSS. Build a sticky glassmorphic navigation header, a bold hero section introducing myself as a conversion-focused Product Designer, a responsive work grid for case studies, and a clean contact footer. Implement a smooth scroll fade-in effect for elements entering the viewport."

Prompt 2 (Animated Data Component): > "Build a custom React metric card component that triggers an animation when scrolled into view. The numbers and percentages should smoothly count up from 0 to their target value (example: 0% climbing to +24%). Ensure it supports currency formats, percentages, and clean subtext labels."

Prompt 3 (Case Study Template & Responsive Media): > "Create a dynamic, fully responsive Case Study detail page template. The layout must follow this sequence: Hero with metadata, a Key Metrics Grid using the count-up component, a clear Problem section, a Solution section with image containers that scale perfectly on mobile without clipping, and a Results section. Ensure all image wrappers use clean flex/grid constraints to fit any device size perfectly."

Revised PRD Section:

1. Executive Summary & Design System

1.1 Core Vision

A modern, minimalist, premium portfolio for a high-impact Product Designer. The site must transition away from a generic visual showcase to a business-driven narrative, proving how user experience directly impacts conversion, data, and revenue.

Current Live Portfolio Reference: https://www.shilopaz.com/ (Used as the benchmark for mapping content, layout transitions, and basic page hierarchy).

1.2 Aesthetic & Motion Guidelines

Design Language: Clean typography, generous whitespace... (rest of section remains unchanged).

This ensures that whenever you share this document or feed these prompts into Lovable, the system will look directly at your current Framer site as its architectural foundation.

🌐 Sources

lovable.dev - Vellum - Editorial Writer Portfolio Template

lovableprompts.app - 50+ Ready-to-Use Prompts Organized by Category

instagram.com - Portfolio w. LLM + Lovable 💬 PROMPT for full guide / No ...

lovable.dev - Portfolio templates

linkedin.com - How to build websites with Lovable: 10 hacks

instagram.com - This is what a strong portfolio actually looks like. Using ...

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://shilopaz.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b6b677fd-f533-4dbf-891d-ab195b82a6b0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
