export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-border/60 mt-32">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
              Let's build something
            </div>
            <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-balance">
              Got a product that needs to <span className="text-accent-gradient">convert</span>?
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              I work with teams who care about the metric on the other side of the pixel.
              Open for select engagements in 2026.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:hello@shilopaz.com"
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 font-medium hover:opacity-90 transition-opacity"
              >
                hello@shilopaz.com <span aria-hidden>↗</span>
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium hover:bg-secondary transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div className="text-sm text-muted-foreground space-y-2 md:text-right">
            <div>Tel Aviv · Remote</div>
            <div>Available Q1 2026</div>
            <div className="pt-6 text-xs">© {new Date().getFullYear()} Shilo Paz</div>
          </div>
        </div>
      </div>
    </footer>
  );
}