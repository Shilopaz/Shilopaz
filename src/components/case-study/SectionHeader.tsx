import { Reveal } from "@/components/Reveal";

type Props = { index: number; title: string; eyebrow?: string };

export function SectionHeader({ index, title, eyebrow }: Props) {
  return (
    <Reveal>
      <div className="mb-12 md:mb-16">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
          {String(index).padStart(2, "0")} {eyebrow ? `· ${eyebrow}` : ""}
        </div>
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-balance">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}