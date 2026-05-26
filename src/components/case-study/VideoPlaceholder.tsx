import { Play } from "lucide-react";

type Props = {
  aspect?: string;
  className?: string;
  rounded?: string;
  label?: string;
  src?: string;
};

export function VideoPlaceholder({
  aspect = "aspect-[16/10]",
  className = "",
  rounded = "rounded-2xl",
  label = "Video — plays once",
  src,
}: Props) {
  if (src) {
    return (
      <video
        src={src}
        autoPlay
        muted
        playsInline
        className={`w-full ${aspect} ${rounded} object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`relative w-full ${aspect} ${rounded} border border-dashed border-border bg-muted/30 flex flex-col items-center justify-center gap-3 text-muted-foreground overflow-hidden ${className}`}
    >
      <div className="size-14 rounded-full border border-border/70 flex items-center justify-center bg-background/40">
        <Play size={22} strokeWidth={1.5} className="opacity-80 translate-x-[1px]" />
      </div>
      <div className="text-[10px] uppercase tracking-[0.3em] font-medium">{label}</div>
    </div>
  );
}