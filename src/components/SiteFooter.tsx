import { Linkedin, Mail, Phone } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

function ContactLinks({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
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
        <span>054-217-2796</span>
      </a>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-border/60 mt-32">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-12 items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-white mb-6">
              Let's build something
            </div>
            <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-balance text-white">
              Want to hear more?
            </h2>
            {/* Desktop: inline buttons */}
            <ContactLinks className="mt-8 hidden md:flex flex-wrap gap-3" />

            {/* Mobile: drawer */}
            <div className="mt-8 md:hidden">
              <Drawer>
                <DrawerTrigger className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-medium hover:bg-secondary transition-colors text-white">
                  <Mail size={18} />
                  <span>Contact me</span>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Get in touch</DrawerTitle>
                  </DrawerHeader>
                  <ContactLinks className="flex flex-col gap-3 px-4 pb-8" />
                </DrawerContent>
              </Drawer>
            </div>
          </div>
          <div className="text-xs text-white md:text-right">
            <div>© {new Date().getFullYear()} Shilo Paz</div>
          </div>
        </div>
      </div>
    </footer>
  );
}