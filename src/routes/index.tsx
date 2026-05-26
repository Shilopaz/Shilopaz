import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { MockupFrame } from "@/components/MockupFrame";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { caseStudies } from "@/data/case-studies";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shilo Paz — Conversion-focused Product Designer" },
      {
        name: "description",
        content:
          "Product designer building data-driven experiences that move the metric. Case studies from GlassesUSA, Maytronics, and Lesublet.",
      },
      { property: "og:title", content: "Shilo Paz — Conversion-focused Product Designer" },
      {
        property: "og:description",
        content: "Designing products that lift conversion, retention and revenue.",
      },
    ],
  }),
  component: Index,
});

const experience = [
  {
    company: "GlassesUSA",
    role: "Product Designer",
    period: "2024 — Now",
    body: "Leading homepage and retention redesigns, reorder flows, and personalized merchandising. Running data-driven A/B tests that translate insights into UI iterations weekly.",
  },
  {
    company: "Maytronics",
    role: "Product Designer",
    period: "2022 — 2024",
    body: "Led the design of a unified control app for robotic pool cleaners — research, wireframes, testing, and a design system shared across product lines.",
  },
  {
    company: "Lesublet",
    role: "Product Designer",
    period: "2021 — 2022",
    body: "Solo designer responsible for the full product experience — design system, UX/UI, marketing. Helped more than double user growth in a year.",
  },
];

const skills = [
  { title: "UX Design", body: "Wireframes, journeys, IA — turning ambiguity into shippable structure." },
  { title: "Visual Design", body: "Crafted interfaces that hold up across product, marketing and brand." },
  { title: "Prototyping", body: "High-fidelity Figma prototypes that de-risk decisions before code." },
  { title: "User Research", body: "Interviews, usability testing, Hotjar, Mixpanel, A/B experimentation." },
];

function Index() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="relative pt-40 pb-24 md:pt-56 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8">
              Product Designer · Tel Aviv
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tight leading-[0.95] text-balance max-w-5xl">
              Designing products people <span className="text-accent-gradient">use every day</span>
              <span className="text-muted-foreground">.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground">
              Conversion-focused product designer. I ship experiences that move the metric —
              from homepage CVR to retention curves to ARR. Currently designing at{" "}
              <span className="text-foreground">GlassesUSA</span>.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 font-medium hover:opacity-90 transition-opacity"
              >
                Selected work <span aria-hidden>↓</span>
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium hover:bg-secondary transition-colors"
              >
                About me
              </a>
            </div>
          </Reveal>

          {/* Hero stat strip */}
          <Reveal delay={0.55}>
            <div className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 border-t border-border/60 pt-10">
              {[
                { v: 24, s: "%", p: "+", l: "Conversion lift" },
                { v: 120, p: "$", s: "K", l: "Incremental MRR" },
                { v: 4.6, s: "★", l: "App-store rating" },
                { v: 112, s: "%", p: "+", l: "User growth" },
              ].map((m, i) => (
                <div key={i}>
                  <div className="text-3xl md:text-4xl font-semibold tracking-tight">
                    <AnimatedNumber value={m.v} prefix={m.p} suffix={m.s} />
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                    {m.l}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-14">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                  Selected case studies
                </div>
                <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-balance max-w-3xl">
                  Outcomes, not screenshots.
                </h2>
              </div>
              <div className="hidden md:block text-sm text-muted-foreground">
                {caseStudies.length} projects
              </div>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            {caseStudies.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.08}>
                <Link
                  to="/case-study/$id"
                  params={{ id: c.id }}
                  className="group block"
                >
                  <MockupFrame
                    gradient={c.cover.gradient}
                    emoji={c.cover.emoji}
                    aspect="aspect-[4/3]"
                  >
                    <div className="absolute top-4 right-4 size-9 rounded-full glass flex items-center justify-center text-sm group-hover:scale-110 transition-transform">
                      ↗
                    </div>
                  </MockupFrame>
                  <div className="mt-5 flex items-baseline justify-between gap-6">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                        {c.client} · {c.year}
                      </div>
                      <h3 className="text-xl md:text-2xl font-medium leading-snug text-balance group-hover:text-accent-gradient transition-colors">
                        {c.title}
                      </h3>
                    </div>
                    <div className="shrink-0 text-sm text-muted-foreground hidden sm:block">
                      {c.role.split(" ").pop()}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About / Experience */}
      <section id="about" className="py-24 md:py-32 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
          <Reveal>
            <div className="sticky top-32">
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                About
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
                Eight years designing for growth.
              </h2>
              <p className="mt-6 text-muted-foreground">
                I partner with product, engineering and marketing to ship experiences
                that ship a number — not a Dribbble shot.
              </p>
            </div>
          </Reveal>

          <div className="space-y-10">
            {experience.map((e, i) => (
              <Reveal key={e.company} delay={i * 0.08}>
                <div className="grid grid-cols-[auto_1fr] gap-6 pb-10 border-b border-border/60 last:border-0">
                  <div className="text-sm text-muted-foreground tabular-nums whitespace-nowrap">
                    {e.period}
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-medium">{e.company}</div>
                    <div className="text-sm text-muted-foreground mt-1">{e.role}</div>
                    <p className="mt-4 text-foreground/85 leading-relaxed">{e.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-24 md:py-32 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              What I do
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight max-w-2xl text-balance">
              The craft behind the metric.
            </h2>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skills.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="p-7 rounded-2xl bg-card border border-border/60 h-full"
              >
                <div className="size-9 rounded-full bg-accent/15 text-accent-foreground flex items-center justify-center text-sm font-semibold mb-5">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="text-lg font-medium">{s.title}</div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
