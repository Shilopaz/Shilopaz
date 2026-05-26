import { ImageIcon } from "lucide-react";

type Props = {
  width: number;
  height: number;
  ratio?: string;
  note?: string;
  className?: string;
  rounded?: string;
};

export function ImagePlaceholder({
  width,
  height,
  ratio,
  note,
  className = "",
  rounded = "rounded-2xl",
}: Props) {
  const aspect = { aspectRatio: `${width} / ${height}` };
  return (
    <div
      style={aspect}
      className={`relative w-full ${rounded} border border-dashed border-border bg-muted/30 flex flex-col items-center justify-center gap-2 text-muted-foreground overflow-hidden ${className}`}
    >
      <ImageIcon size={28} strokeWidth={1.25} className="opacity-60" />
      <div className="text-xs uppercase tracking-[0.25em] font-medium">
        {width.toLocaleString()} × {height.toLocaleString()} px
      </div>
      {ratio && (
        <div className="text-[10px] uppercase tracking-[0.3em] opacity-70">
          ratio {ratio}
        </div>
      )}
      {note && (
        <div className="mt-1 text-[10px] uppercase tracking-[0.25em] opacity-60 px-4 text-center">
          {note}
        </div>
      )}
    </div>
  );
}