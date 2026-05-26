import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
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
    body: "Leading user retention, reorder flows, and personalized merchandising. Running data-driven A/B tests and translating insights into UI improvements.",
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


function Index() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="relative pt-28 pb-8 md:pt-36 md:pb-12 overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <h1 className="text-6xl sm:text-8xl md:text-[10rem] lg:text-[12rem] font-bold tracking-[-0.055em] leading-[0.88] text-balance">
              I'm Shilo Paz
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 md:mt-8 max-w-3xl text-2xl sm:text-3xl md:text-4xl tracking-[-0.02em] text-muted-foreground leading-snug">
              Product designer — here's some of my work.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Work — starts in first fold */}
      <section id="work" className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-10">
              <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-balance">
                Selected case studies
              </h2>
              <div className="hidden md:block text-sm text-muted-foreground">
                {caseStudies.length} projects
              </div>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            {caseStudies.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.08} className="h-full">
                <Link
                  to="/case-study/$id"
                  params={{ id: c.id }}
                  className="group block h-full"
                >
                  <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-[#0b0b10] flex flex-col">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.08),transparent_60%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_90%,rgba(0,0,0,0.55),transparent_55%)]" />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-black/40" />
                    <div className="absolute top-4 right-4 size-9 rounded-full glass flex items-center justify-center text-sm group-hover:scale-110 transition-transform z-10">
                      ↗
                    </div>
                    <div className="relative flex-1 flex items-center justify-center px-8 min-h-[240px] md:min-h-[280px]">
                      <img
                        src={c.logo}
                        alt={`${c.client} logo`}
                        className="h-10 md:h-12 w-auto max-w-[55%] object-contain opacity-95 transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="relative pb-8">
                      <div className="mx-8 border-t border-white/20" />
                      <div className="px-8 pt-6">
                        <h3 className="text-lg md:text-xl font-medium leading-snug text-balance group-hover:text-accent-gradient transition-colors line-clamp-1">
                          {c.title}
                        </h3>
                        <p className="mt-2 text-sm md:text-base text-muted-foreground leading-relaxed line-clamp-3">
                          {c.subtitle}
                        </p>
                      </div>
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
        <div className="mx-auto max-w-4xl px-5">
          <Reveal>
            <div className="mb-16 md:mb-20 max-w-3xl">
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                About
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
                Five years designing for growth.
              </h2>
              <p className="mt-6 text-muted-foreground text-lg">
                Collaborating with product managers, developers, and marketing teams to deliver high-performing products that drive measurable results.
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


      <SiteFooter />
    </div>
  );
}
