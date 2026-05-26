import { useEffect, useState } from "react";

export type SideNavItem = { id: string; label: string };

type Props = { items: SideNavItem[] };

export function SideNav({ items }: Props) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive((visible[0].target as HTMLElement).id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Case study sections"
      className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-6 text-[10px] uppercase tracking-[0.3em]"
    >
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`writing-vertical-rl rotate-180 transition-all duration-300 ${
              isActive
                ? "text-foreground opacity-100"
                : "text-muted-foreground opacity-60 hover:opacity-100"
            }`}
            style={{ writingMode: "vertical-rl" }}
          >
            <span className="inline-flex items-center gap-2">
              <span
                className={`inline-block h-px transition-all duration-300 ${
                  isActive ? "w-6 bg-foreground" : "w-2 bg-muted-foreground"
                }`}
              />
              {item.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}