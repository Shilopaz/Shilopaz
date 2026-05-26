import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { MetricCard } from "@/components/AnimatedNumber";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getCaseStudyBySlug } from "@/lib/case-studies.functions";

const studyQuery = (slug: string) =>
  queryOptions({
    queryKey: ["case-study", slug],
    queryFn: () => getCaseStudyBySlug({ data: { slug } }),
  });

export const Route = createFileRoute("/work/$slug")({
  loader: async ({ params, context }) => {
    const data = await context.queryClient.ensureQueryData(studyQuery(params.slug));
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => {
    const s = loaderData?.study;
    if (!s) return { meta: [{ title: "Case study — Shilo Paz" }] };
    return {
      meta: [
        { title: `${s.client} — ${s.title} · Shilo Paz` },
        { name: "description", content: s.tagline ?? s.overview ?? "" },
        { property: "og:title", content: `${s.client} — ${s.title}` },
        { property: "og:description", content: s.tagline ?? s.overview ?? "" },
        ...(s.cover_image_url
          ? [
              { property: "og:image", content: s.cover_image_url },
              { name: "twitter:image", content: s.cover_image_url },
            ]
          : []),
      ],
    };
  },
  component: CaseStudyPage,
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center text-muted-foreground px-5 text-center">
      {error.message}
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-muted-foreground">
      <p>Case study not found.</p>
      <Link to="/work" className="underline">All work</Link>
    </div>
  ),
});

function CaseStudyPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(studyQuery(slug));
  if (!data) return null;
  const { study, metrics, images, next } = data;

  const gallery = images.filter((i) => i.kind === "gallery");
  const fullbleed = images.filter((i) => i.kind === "fullbleed");
  const inline = images.filter((i) => i.kind === "inline");

  return (
    <div className="relative min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="relative pt-36 md:pt-44 pb-12">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <span aria-hidden>←</span> All work
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {study.client}
              {study.year ? ` · ${study.year}` : ""}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight leading-[1.02] text-balance max-w-5xl">
              {study.title}
            </h1>
          </Reveal>
          {study.tagline && (
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground">
                {study.tagline}
              </p>
            </Reveal>
          )}
          <Reveal delay={0.35}>
            <dl className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-6 border-t border-border/60 pt-8 text-sm">
              {[
                ["Role", study.role],
                ["Year", study.year],
                ["Duration", study.duration],
              ]
                .filter(([, v]) => !!v)
                .map(([k, v]) => (
                  <div key={k as string}>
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

      {study.cover_image_url && (
        <section className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-border/60">
              <img
                src={study.cover_image_url}
                alt={study.title}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </section>
      )}

      {metrics.length > 0 && (
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Key metrics
              </div>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl text-balance">
                Quantifiable proof.
              </h2>
            </Reveal>
            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {metrics.map((m, i) => (
                <MetricCard
                  key={m.id}
                  index={i}
                  value={Number(m.value)}
                  prefix={m.prefix ?? undefined}
                  suffix={m.suffix ?? undefined}
                  label={m.label}
                  sublabel={m.sublabel ?? undefined}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {[
        ["Overview", study.overview],
        ["Challenge", study.challenge],
        ["Solution", study.solution],
      ].map(([title, body], i) =>
        body ? (
          <section
            key={title as string}
            className="py-24 md:py-28 border-t border-border/60"
          >
            <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-[1fr_1.6fr] gap-12 md:gap-20">
              <Reveal>
                <div className="sticky top-32">
                  <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                    0{i + 1} · {title}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-balance">
                    {title}
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-lg text-foreground/85 leading-relaxed whitespace-pre-wrap">
                  {body}
                </p>
              </Reveal>
            </div>
          </section>
        ) : null,
      )}

      {gallery.length > 0 && (
        <section className="py-24 md:py-28 border-t border-border/60">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Process
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-10">
                Behind the scenes.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent>
                  {gallery.map((img) => (
                    <CarouselItem
                      key={img.id}
                      className="md:basis-2/3 lg:basis-1/2"
                    >
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border/60">
                        <img
                          src={img.image_url}
                          alt={img.caption ?? ""}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {img.caption && (
                        <p className="mt-3 text-sm text-muted-foreground">{img.caption}</p>
                      )}
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </Reveal>
          </div>
        </section>
      )}

      {fullbleed.map((img) => (
        <section key={img.id} className="py-12">
          <Reveal>
            <img
              src={img.image_url}
              alt={img.caption ?? ""}
              className="w-full h-auto object-cover"
            />
            {img.caption && (
              <div className="mx-auto max-w-6xl px-5 mt-3 text-sm text-muted-foreground">
                {img.caption}
              </div>
            )}
          </Reveal>
        </section>
      ))}

      {inline.length > 0 && (
        <section className="py-12">
          <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-2 gap-6">
            {inline.map((img) => (
              <Reveal key={img.id}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border/60">
                  <img
                    src={img.image_url}
                    alt={img.caption ?? ""}
                    className="w-full h-full object-cover"
                  />
                </div>
                {img.caption && (
                  <p className="mt-3 text-sm text-muted-foreground">{img.caption}</p>
                )}
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {study.outcome && (
        <section className="py-24 md:py-32 border-t border-border/60">
          <div className="mx-auto max-w-4xl px-5">
            <Reveal>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Outcome
              </div>
              <p className="text-2xl md:text-3xl font-medium tracking-tight leading-snug text-balance whitespace-pre-wrap">
                {study.outcome}
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {next && (
        <section className="py-24 md:py-32 border-t border-border/60">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Next project
              </div>
              <Link
                to="/work/$slug"
                params={{ slug: next.slug }}
                className="group block"
              >
                <div className="aspect-[21/9] rounded-2xl overflow-hidden border border-border/60 relative">
                  {next.cover_image_url ? (
                    <img
                      src={next.cover_image_url}
                      alt={next.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-white/5 to-black/40" />
                  )}
                  <div className="absolute top-5 right-5 size-10 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform">
                    ↗
                  </div>
                </div>
                <div className="mt-5">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    {next.client}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-medium text-balance group-hover:text-accent-gradient transition-colors">
                    {next.title}
                  </h3>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}