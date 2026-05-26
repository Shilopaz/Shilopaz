import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { MockupFrame } from "@/components/MockupFrame";
import { ImagePlaceholder } from "@/components/case-study/ImagePlaceholder";
import { VideoPlaceholder } from "@/components/case-study/VideoPlaceholder";
import { AnimatedNumber } from "@/components/AnimatedNumber";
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

  const hasProcess = !!study.process?.length;
  const isGallery = study.layout === "gallery";
  // Section numbering: Problem is always 01. Process (if present) is 02.
  // Solution becomes 03 when process exists, else 02. Results follows.
  const solutionIndex = hasProcess ? 3 : 2;
  const resultsIndex = hasProcess ? 4 : 3;
  const showSolution = !hasProcess && !isGallery; // Maytronics replaces Solution with Process

  // Parse a metric string like "75 min", "460K", "over 1M", "$1.2M", "+30%"
  // into prefix / number / suffix so we can animate the numeric part.
  const parseMetric = (raw: string) => {
    const match = raw.match(/^(.*?)(-?\d+(?:[.,]\d+)?)(.*)$/);
    if (!match) return { prefix: raw, value: null as number | null, suffix: "", decimals: 0 };
    const [, prefix, numStr, suffix] = match;
    const normalized = numStr.replace(/,/g, "");
    const value = parseFloat(normalized);
    const decimals = normalized.includes(".") ? normalized.split(".")[1].length : 0;
    return { prefix, value, suffix, decimals };
  };

  return (
    <div className="relative min-h-screen">
      <SiteHeader />

      {/* Hero — fits in fold */}
      <section className="relative h-screen min-h-[640px] flex flex-col overflow-hidden">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 md:pt-32 flex-1 flex flex-col">
          <Reveal>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <span aria-hidden>←</span> All work
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {study.client} · {study.year}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.02] text-balance max-w-5xl">
              {study.title}
            </h1>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-4 max-w-2xl text-base md:text-lg text-muted-foreground">
              {study.subtitle}
            </p>
          </Reveal>

          {study.cta && (
            <Reveal delay={0.3}>
              <a
                href={study.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
              >
                {study.cta.label}
                <span aria-hidden>→</span>
              </a>
            </Reveal>
          )}

          <Reveal delay={0.35} className="mt-6 flex-1 min-h-0 pb-8">
            <div className="h-full">
              {study.heroMedia?.kind === "video" ? (
                <VideoPlaceholder
                  aspect="h-full"
                  src={study.heroMedia.src}
                  label="Hero video — plays once"
                />
              ) : (
                <MockupFrame
                  gradient={study.cover.gradient}
                  emoji={study.cover.emoji}
                  image={study.cover.image}
                  aspect="h-full"
                  label={`${study.client} · ${study.year}`}
                />
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tight mb-16 md:mb-24">
              Overview
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            <Reveal delay={0.1}>
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-5">
                About {study.client}
              </h3>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {study.overview?.about ?? study.subtitle}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-5">
                The project
              </h3>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {study.overview?.project ?? study.description}
              </p>
            </Reveal>
          </div>

          <div className="border-t border-border my-20 md:my-28" />

          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-6">
                Goal
              </h3>
              <p className="text-xl md:text-2xl font-medium leading-snug text-balance">
                {study.overview?.goal ?? study.solution.headline}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery (1:1 grid) */}
      {isGallery && study.gallery && (
        <section className="py-24 md:py-28 border-t border-border/60">
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {Array.from({ length: study.gallery.count }).map((_, i) => {
                const src = study.gallery?.images?.[i];
                return (
                  <Reveal key={i} delay={i * 0.05}>
                    {src ? (
                      <img
                        src={src}
                        alt=""
                        loading="lazy"
                        className="aspect-square w-full rounded-2xl object-cover border border-border/60"
                      />
                    ) : (
                      <ImagePlaceholder width={1000} height={1000} ratio="1:1" />
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Problem */}
      {!isGallery && (
      <section className="py-24 md:py-28 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              01 · Problem
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance max-w-3xl">
              {study.problem.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-foreground/85 leading-relaxed max-w-3xl">
              {study.problem.body}
            </p>
            <ul className="mt-10 space-y-3 max-w-3xl">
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
      )}

      {/* Solution */}
      {hasProcess && !isGallery && (
      <section className="py-24 md:py-28 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="mb-16">
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                02 · Process
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance max-w-3xl">
                From sketches to a shipped product.
              </h2>
            </div>
          </Reveal>

          <div className="space-y-16 md:space-y-24">
            {study.process!.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="max-w-3xl">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                    Step {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-medium tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-foreground/80 leading-relaxed">{item.body}</p>
                </div>
                <div className="mt-8">
                  {item.media === "carousel" ? (
                    <ProcessCarousel images={item.images} />
                  ) : item.image ? (
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/9] w-full rounded-2xl object-cover border border-border/60"
                    />
                  ) : (
                    <ImagePlaceholder width={1600} height={900} ratio="16:9" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Solution */}
      {showSolution && (
      <section className="py-24 md:py-28 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="mb-16">
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                {String(solutionIndex).padStart(2, "0")} · Solution
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance max-w-3xl">
                {study.solution.headline}
              </h2>
              <p className="mt-6 text-lg text-foreground/85 leading-relaxed max-w-3xl">
                {study.solution.body}
              </p>
            </div>
          </Reveal>

          <div className="space-y-6 md:space-y-10">
            {study.solution.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="max-w-3xl">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                    Step {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-medium tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-foreground/80 leading-relaxed">{step.body}</p>
                </div>
                <div className="mt-8">
                  {step.media === "video" ? (
                    step.video ? (
                      <video
                        src={step.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="aspect-[16/9] w-full rounded-2xl object-cover border border-border/60"
                      />
                    ) : (
                      <VideoPlaceholder aspect="aspect-[16/9]" />
                    )
                  ) : step.image ? (
                    <img
                      src={step.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/9] w-full rounded-2xl object-cover border border-border/60"
                    />
                  ) : (
                    <MockupFrame
                      gradient={study.cover.gradient}
                      emoji={["📐", "🧩", "⚡", "🎯"][i % 4]}
                      aspect="aspect-[16/9]"
                    />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Results */}
      {!study.hideResults && !isGallery && (
      <section className="py-24 md:py-32 border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              {String(resultsIndex).padStart(2, "0")} · Results
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance max-w-3xl">
              {study.results.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-foreground/85 leading-relaxed max-w-3xl">
              {study.results.body}
            </p>
          </Reveal>

          <div className="mt-16 md:mt-24 grid grid-cols-3 gap-3 sm:gap-5">
            {study.results.metrics.map((m, i) => {
              const parsed = parseMetric(String(m.value));
              return (
              <Reveal key={m.label} delay={i * 0.08}>
                <div className="p-4 sm:p-8 md:p-10 rounded-xl sm:rounded-2xl bg-card border border-border/60 h-full">
                  <div className="text-2xl sm:text-4xl md:text-6xl font-semibold tracking-tight text-accent-gradient tabular-nums break-words">
                    {parsed.value === null ? (
                      m.value
                    ) : (
                      <AnimatedNumber
                        value={parsed.value}
                        prefix={parsed.prefix}
                        suffix={parsed.suffix}
                        decimals={parsed.decimals}
                        duration={1.2}
                      />
                    )}
                  </div>
                  <div className="mt-2 sm:mt-4 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-muted-foreground">
                    {m.label}
                  </div>
                </div>
              </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.3}>
            <p className="mt-6 text-xs text-muted-foreground tracking-wide">
              {study.resultsCadence ?? "Results per month"}
            </p>
          </Reveal>
        </div>
      </section>
      )}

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
                image={next.thumbnail ?? next.cover.image}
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

function ProcessCarousel({ images }: { images?: string[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 0);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollByDir = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.42, behavior: "smooth" });
  };

  const items = images?.length ? images : null;

  return (
    <div className="relative">
      <div ref={scrollerRef} className="-mx-5 px-5 overflow-x-auto">
        <div className="flex gap-4 md:gap-6 snap-x snap-mandatory">
          {items
            ? items.map((src, k) => (
                <div
                  key={k}
                  className="snap-start shrink-0 w-[80%] sm:w-[55%] md:w-[40%]"
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-2xl object-cover border border-border/60"
                  />
                </div>
              ))
            : [0, 1, 2].map((k) => (
                <div
                  key={k}
                  className="snap-start shrink-0 w-[80%] sm:w-[55%] md:w-[40%]"
                >
                  <ImagePlaceholder width={800} height={1000} ratio="4:5" />
                </div>
              ))}
        </div>
      </div>
      <button
        type="button"
        aria-label="Previous image"
        onClick={() => scrollByDir(-1)}
        disabled={!canPrev}
        className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 size-10 rounded-full items-center justify-center bg-card/80 backdrop-blur border border-border/60 text-foreground hover:bg-card shadow-md transition disabled:opacity-40 disabled:pointer-events-none"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={() => scrollByDir(1)}
        disabled={!canNext}
        className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 size-10 rounded-full items-center justify-center bg-card/80 backdrop-blur border border-border/60 text-foreground hover:bg-card shadow-md transition disabled:opacity-40 disabled:pointer-events-none"
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}