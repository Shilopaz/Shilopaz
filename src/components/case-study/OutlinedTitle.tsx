type Props = { children: React.ReactNode; className?: string };

export function OutlinedTitle({ children, className = "" }: Props) {
  return (
    <h1
      className={`font-semibold tracking-tight leading-[0.95] text-[clamp(3.5rem,14vw,12rem)] text-balance ${className}`}
      style={{
        color: "transparent",
        WebkitTextStroke: "1.5px currentColor",
      }}
    >
      {children}
    </h1>
  );
}