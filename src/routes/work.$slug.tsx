import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ImagePlaceholder } from "@/components/case-study/ImagePlaceholder";
import { SideNav, type SideNavItem } from "@/components/case-study/SideNav";
import { SectionHeader } from "@/components/case-study/SectionHeader";
import { OutlinedTitle } from "@/components/case-study/OutlinedTitle";

export const Route = createFileRoute("/work/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug} — Case study · Shilo Paz` },
      { name: "description", content: "Case study template." },
    ],
  }),
  component: CaseStudyPage,
});

const SECTIONS: SideNavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "starting-point", label: "Starting point" },
  { id: "inspiration", label: "Inspiration" },
  { id: "re-design", label: "Re-design" },
  { id: "implementation", label: "Implementation" },
];

function CaseStudyPage() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />
      <SideNav items={SECTIONS} />

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="pt-36 md:pt-44 pb-16">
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
            <div className="mt-14 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Client · Year
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-6">
              <OutlinedTitle>Project Name</OutlinedTitle>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <p className="mt-8 max-w-2xl text-lg md:text-2xl text-foreground/80 leading-snug">
              One-line subtitle describing the project in a single, sharp
              sentence.
            </p>
          </Reveal>

          {/* Highlight tag row */}
          <Reveal delay={0.35}>
            <div className="mt-10 flex flex-wrap gap-3">
              {["Tag one", "Tag two", "Tag three"].map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-foreground/80"
                >
                  <span className="size-5 rounded-full bg-muted inline-block" />
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Meta row */}
          <Reveal delay={0.45}>
            <dl className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 border-t border-border pt-8 text-sm">
              {["Role", "Year", "Duration", "Client"].map((k) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    {k}
                  </dt>
                  <dd className="text-foreground/90">—</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ─── COVER ────────────────────────────────────────────── */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <ImagePlaceholder
              width={2400}
              height={1500}
              ratio="16:10"
              note="Hero cover · JPG ≤ 500 KB"
            />
          </Reveal>
        </div>
      </section>

      {/* ─── 01 · OVERVIEW ────────────────────────────────────── */}
      <Section id="overview">
        <SectionHeader index={1} title="Overview" eyebrow="About" />
        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          {["About the client", "The project", "Goal"].map((h, i) => (
            <Reveal key={h} delay={i * 0.08}>
              <div>
                <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
                  {h}
                </h3>
                <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
                  Paragraph placeholder. Replace with body copy.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─── 02 · STARTING POINT ──────────────────────────────── */}
      <Section id="starting-point" bordered>
        <SectionHeader index={2} title="Starting point" eyebrow="Where it began" />

        <Reveal>
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent>
              {Array.from({ length: 4 }).map((_, i) => (
                <CarouselItem key={i} className="md:basis-2/3 lg:basis-1/2">
                  <ImagePlaceholder
                    width={1600}
                    height={1000}
                    ratio="16:10"
                    note={`Slide ${i + 1} · JPG`}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </Reveal>

        <div className="mt-20 grid md:grid-cols-2 gap-10 md:gap-16">
          <CompareBlock variant="x" label="Old" body="What used to be." />
          <CompareBlock variant="v" label="New" body="What we shipped." />
        </div>
      </Section>

      {/* ─── 03 · INSPIRATION ─────────────────────────────────── */}
      <Section id="inspiration" bordered>
        <SectionHeader index={3} title="Inspiration" eyebrow="Look & feel" />
        <Reveal>
          <p className="max-w-2xl text-base md:text-lg text-foreground/75 leading-relaxed mb-12">
            Short paragraph describing the visual concept and references.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <ImagePlaceholder
                width={1200}
                height={1200}
                ratio="1:1"
                note={`Tile ${i + 1}`}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─── 04 · RE-DESIGN ───────────────────────────────────── */}
      <Section id="re-design" bordered>
        <SectionHeader index={4} title="Re-design" eyebrow="Decisions" />

        {/* Color palette */}
        <Reveal>
          <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6">
            Color palette
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-20">
            {[
              "#5DD9A5",
              "#143B83",
              "#13BF91",
              "#E7F9F6",
              "#121728",
              "#FFFFFF",
            ].map((hex) => (
              <div key={hex} className="space-y-2">
                <div
                  className="aspect-square rounded-xl border border-border"
                  style={{ backgroundColor: hex }}
                />
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {hex}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Old vs New pair */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-10 mb-20">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">
              ✗ Old
            </div>
            <ImagePlaceholder width={1600} height={1000} ratio="16:10" />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">
              ✓ New
            </div>
            <ImagePlaceholder width={1600} height={1000} ratio="16:10" />
          </Reveal>
        </div>

        {/* Icon grid */}
        <Reveal>
          <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6">
            Iconography
          </h3>
        </Reveal>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <ImagePlaceholder
                width={256}
                height={256}
                ratio="1:1"
                note="SVG · 256px"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─── 05 · IMPLEMENTATION ──────────────────────────────── */}
      <Section id="implementation" bordered>
        <SectionHeader index={5} title="Implementation" eyebrow="In the wild" />
      </Section>
      <section className="pb-16">
        <Reveal>
          <div className="px-5 md:px-0">
            <ImagePlaceholder
              width={2880}
              height={1600}
              ratio="16:9"
              note="Fullbleed · JPG ≤ 800 KB"
              rounded="md:rounded-none rounded-2xl"
            />
          </div>
        </Reveal>
      </section>
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5 grid md:grid-cols-2 gap-6 md:gap-10">
          {Array.from({ length: 2 }).map((_, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <ImagePlaceholder
                width={1400}
                height={1000}
                ratio="7:5"
                note={`Image ${i + 1}`}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─── NEXT PROJECT ─────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-border">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Next project
            </div>
            <Link to="/work" className="group block">
              <ImagePlaceholder
                width={2400}
                height={1029}
                ratio="21:9"
                note="Next project cover"
              />
              <div className="mt-5">
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  Client
                </div>
                <h3 className="text-2xl md:text-3xl font-medium text-balance group-hover:text-accent-gradient transition-colors">
                  Next project title →
                </h3>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Section({
  id,
  bordered,
  children,
}: {
  id: string;
  bordered?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`py-24 md:py-32 scroll-mt-32 ${bordered ? "border-t border-border" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  );
}

function CompareBlock({
  variant,
  label,
  body,
}: {
  variant: "v" | "x";
  label: string;
  body: string;
}) {
  return (
    <Reveal>
      <div>
        <div
          className={`inline-flex items-center justify-center size-8 rounded-full mb-4 text-sm font-medium ${
            variant === "v"
              ? "bg-accent text-accent-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {variant === "v" ? "✓" : "✗"}
        </div>
        <h4 className="text-xl font-semibold mb-2">{label}</h4>
        <p className="text-base text-foreground/75 leading-relaxed">{body}</p>
      </div>
    </Reveal>
  );
}