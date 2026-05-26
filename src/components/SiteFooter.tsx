import { Linkedin, Mail, Phone } from "lucide-react";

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
              Want to <span className="text-accent-gradient">hear more</span>?
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              I work with teams who care about the metric on the other side of the pixel.
              Open for select engagements in 2026.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/shilopaz/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-medium hover:bg-secondary transition-colors"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:Shilopaz5@gmail.com"
                aria-label="Email"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-medium hover:bg-secondary transition-colors"
              >
                <Mail size={18} />
                <span>Shilopaz5@gmail.com</span>
              </a>
              <a
                href="tel:0542172796"
                aria-label="Phone"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-medium hover:bg-secondary transition-colors"
              >
                <Phone size={18} />
                <span className="hidden sm:inline">054-217-2796</span>
              </a>
            </div>
          </div>
          <div className="text-sm text-muted-foreground md:text-right">
            <div className="text-xs">© {new Date().getFullYear()} Shilo Paz</div>
          </div>
        </div>
      </div>
    </footer>
  );
}