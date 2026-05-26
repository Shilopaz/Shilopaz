import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { listPublishedCaseStudies } from "@/lib/case-studies.functions";

const worksQuery = queryOptions({
  queryKey: ["case-studies", "published"],
  queryFn: () => listPublishedCaseStudies(),
});

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Shilo Paz" },
      {
        name: "description",
        content: "Selected product design case studies — conversion, retention and revenue.",
      },
      { property: "og:title", content: "Work — Shilo Paz" },
      {
        property: "og:description",
        content: "Selected product design case studies.",
      },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(worksQuery),
  component: WorkIndex,
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center text-muted-foreground">
      {error.message}
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center text-muted-foreground">
      Not found.
    </div>
  ),
});

function WorkIndex() {
  const { data: studies } = useSuspenseQuery(worksQuery);

  return (
    <div className="relative min-h-screen">
      <SiteHeader />

      <section className="pt-36 md:pt-44 pb-12">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
              Work
            </div>
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-balance max-w-4xl">
              Selected case studies.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5">
          {studies.length === 0 ? (
            <div className="py-24 text-center text-muted-foreground">
              No published case studies yet.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6 md:gap-10">
              {studies.map((c, i) => (
                <Reveal key={c.id} delay={i * 0.06} className="h-full">
                  <Link
                    to="/work/$slug"
                    params={{ slug: c.slug }}
                    className="group block h-full"
                  >
                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#0b0b10]">
                      {c.cover_image_url ? (
                        <img
                          src={c.cover_image_url}
                          alt={`${c.client} — ${c.title}`}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-black/40" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4 size-9 rounded-full glass flex items-center justify-center text-sm group-hover:scale-110 transition-transform z-10">
                        ↗
                      </div>
                      <div className="absolute bottom-0 inset-x-0 p-6">
                        <div className="text-xs uppercase tracking-widest text-white/70 mb-2">
                          {c.client} {c.year ? `· ${c.year}` : ""}
                        </div>
                        <h3 className="text-2xl md:text-3xl font-medium text-white leading-snug text-balance line-clamp-2">
                          {c.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}