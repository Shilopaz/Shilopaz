import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type Props = {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
};

export function AnimatedNumber({ value, prefix = "", suffix = "", duration = 1.8, decimals }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);
  const d = decimals ?? (Number.isInteger(value) ? 0 : 1);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toFixed(d)}
      {suffix}
    </span>
  );
}

export function MetricCard({
  value,
  prefix,
  suffix,
  label,
  sublabel,
  index = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel?: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative p-8 md:p-10 rounded-2xl bg-card border border-border/60 overflow-hidden group"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: "radial-gradient(400px circle at 50% 0%, var(--accent) / 0.06, transparent 60%)" }} />
      <div className="text-5xl md:text-6xl font-semibold tracking-tight text-accent-gradient">
        <AnimatedNumber value={value} prefix={prefix} suffix={suffix} />
      </div>
      <div className="mt-5 text-base font-medium">{label}</div>
      {sublabel && <div className="mt-1 text-sm text-muted-foreground">{sublabel}</div>}
    </motion.div>
  );
}