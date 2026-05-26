import type { ReactNode } from "react";

type Props = {
  gradient: string;
  emoji: string;
  label?: string;
  aspect?: string;
  image?: string;
  children?: ReactNode;
};

export function MockupFrame({ gradient, emoji, label, aspect = "aspect-[16/10]", image, children }: Props) {
  return (
    <div className={`relative ${aspect} w-full rounded-2xl overflow-hidden border border-border/60 bg-card`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
      {image ? (
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-7xl md:text-8xl opacity-80 drop-shadow-2xl">{emoji}</div>
          </div>
        </>
      )}
      {label && (
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs uppercase tracking-widest text-foreground/80">
          <span>{label}</span>
          <span aria-hidden>↗</span>
        </div>
      )}
      {children}
    </div>
  );
}