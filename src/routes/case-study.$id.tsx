import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { MockupFrame } from "@/components/MockupFrame";
import { MetricCard } from "@/components/AnimatedNumber";
import { getCaseStudy, getNextCaseStudy, type CaseStudy } from "@/data/case-studies";

export const Route = createFileRoute("/case-study/$id")({
  loader: ({ params }): { study: CaseStudy } => {
    const study = getCaseStudy(params.id);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.study;
    if (!s) return { meta: [{ title: "Case study — Shilo Paz" }] };
    return {
      meta: [
        { title: `${s.client} — ${s.title} · Shilo Paz` },
        { name: "description", content: s.impact },
        { property: "og:title", content: `${s.client} — ${s.title}` },
        { property: "og:description", content: s.impact },
      ],
    };
  },
  component: CaseStudyPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center text-muted-foreground">
      Case study not found.
    </div>
  ),
});

function CaseStudyPage() {
  const { study } = Route.useLoaderData() as { study: CaseStudy };
  const next = getNextCaseStudy(study.id);

  return (
    <div className="relative min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="relative pt-40 md:pt-48 pb-16 overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <span aria-hidden>←</span> All work
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {study.client} · {study.year}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight leading-[1.02] text-balance max-w-5xl">
              {study.title}
            </h1>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground">
              {study.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.35}>
            <dl className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 border-t border-border/60 pt-8 text-sm">
              {[
                ["Role", study.role],
                ["Timeline", study.timeline],
                ["Platform", study.platform],
                ["Impact", study.impact],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    {k}
                  </dt>
                  <dd className="text-foreground/90 leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Hero mockup */}
      <section className="mx-auto max-w-6xl px-5">
        <Reveal>
          <MockupFrame
            gradient={study.cover.gradient}
            emoji={study.cover.emoji}
            aspect="aspect-[16/9]"
            label={`${study.client} · ${study.year}`}
          />
        </Reveal>
      </section>

      {/* Metrics */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Key metrics
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl text-balance">
              Quantifiable proof, before the deep dive.
            </h2>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {study.metrics.map((m, i) => (
              <MetricCard
                key={i}
                index={i}
                value={m.value}
                prefix={m.prefix}
                suffix={m.suffix}
                label={m.label}
                sublabel={m.sublabel}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-24 md:py-28 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-[1fr_1.6fr] gap-12 md:gap-20">
          <Reveal>
            <div className="sticky top-32">
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                01 · Problem
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                {study.problem.headline}
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-foreground/85 leading-relaxed">{study.problem.body}</p>
            <ul className="mt-8 space-y-3">
              {study.problem.pains.map((p) => (
                <li
                  key={p}
                  className="flex gap-4 p-5 rounded-xl bg-card border border-border/60"
                >
                  <span className="text-accent-gradient font-semibold">—</span>
                  <span className="text-foreground/85">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Solution */}
      <section className="py-24 md:py-28 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_1.6fr] gap-12 md:gap-20 mb-16">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                  02 · Solution
                </div>
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                  {study.solution.headline}
                </h2>
              </div>
              <p className="text-lg text-foreground/85 leading-relaxed">{study.solution.body}</p>
            </div>
          </Reveal>

          <div className="space-y-6 md:space-y-10">
            {study.solution.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div
                  className={`grid md:grid-cols-2 gap-6 md:gap-10 items-center ${
                    i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <MockupFrame
                    gradient={study.cover.gradient}
                    emoji={["📐", "🧩", "⚡", "🎯"][i % 4]}
                  />
                  <div className="px-1">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                      Step {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-medium tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-foreground/80 leading-relaxed">{step.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-24 md:py-32 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-[1fr_1.6fr] gap-12 md:gap-20">
          <Reveal>
            <div className="sticky top-32">
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                03 · Results
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                {study.results.headline}
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-foreground/85 leading-relaxed">{study.results.body}</p>
            <ul className="mt-8 space-y-4">
              {study.results.takeaways.map((t, i) => (
                <li key={t} className="flex gap-4">
                  <span className="text-accent-gradient font-semibold tabular-nums">
                    0{i + 1}
                  </span>
                  <span className="text-foreground/85">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Next */}
      <section className="py-24 md:py-32 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-10">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                  Next project
                </div>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
                  Keep reading
                </h2>
              </div>
              <Link
                to="/"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                All work →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/case-study/$id"
              params={{ id: next.id }}
              className="group block"
            >
              <MockupFrame
                gradient={next.cover.gradient}
                emoji={next.cover.emoji}
                aspect="aspect-[21/9]"
              >
                <div className="absolute top-5 right-5 size-10 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform">
                  ↗
                </div>
              </MockupFrame>
              <div className="mt-5 flex items-baseline justify-between gap-6">
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    {next.client} · {next.year}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-medium text-balance group-hover:text-accent-gradient transition-colors">
                    {next.title}
                  </h3>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}