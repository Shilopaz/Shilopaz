import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Linkedin, Mail, Phone, X } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { ContactModal } from "@/components/ContactModal";
import { useIsMobile } from "@/hooks/use-mobile";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const isMobile = useIsMobile();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-6xl px-5 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "glass rounded-full px-5 py-2.5 max-w-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
            : ""
        }`}
      >
        <Link to="/" className="text-sm tracking-[0.2em] font-semibold uppercase">
          Shilo Paz
        </Link>
        <nav className="flex items-center gap-7 text-sm text-muted-foreground">
          <a href="/#work" className="hover:text-foreground transition-colors">
            Work
          </a>
          <a href="/#about" className="hover:text-foreground transition-colors">
            About
          </a>
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-foreground text-background px-3 sm:px-4 py-1.5 font-medium hover:opacity-90 transition-opacity text-xs sm:text-sm"
          >
            Contact
            <span aria-hidden>↗</span>
          </button>
        </nav>
      </div>

      {isMobile ? (
        <Drawer open={contactOpen} onOpenChange={setContactOpen}>
        <DrawerContent className="bg-background border-border">
          <DrawerHeader className="flex items-center justify-between">
            <DrawerTitle className="text-left text-foreground">Get in touch</DrawerTitle>
            <DrawerClose asChild>
              <button
                type="button"
                aria-label="Close"
                className="inline-flex items-center justify-center p-2 rounded-full hover:bg-secondary transition-colors"
              >
                <X size={20} />
              </button>
            </DrawerClose>
          </DrawerHeader>
          <div className="flex flex-col gap-3 p-4 pb-8">
            <a
              href="https://www.linkedin.com/in/shilopaz/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-border px-5 py-3 font-medium hover:bg-secondary transition-colors text-foreground"
            >
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:Shilopaz5@gmail.com"
              className="inline-flex items-center gap-3 rounded-full border border-border px-5 py-3 font-medium hover:bg-secondary transition-colors text-foreground"
            >
              <Mail size={18} />
              <span>Shilopaz5@gmail.com</span>
            </a>
            <a
              href="tel:0542172796"
              className="inline-flex items-center gap-3 rounded-full border border-border px-5 py-3 font-medium hover:bg-secondary transition-colors text-foreground"
            >
              <Phone size={18} />
              <span>054-217-2796</span>
            </a>
          </div>
        </DrawerContent>
      </Drawer>
      ) : (
        <ContactModal open={contactOpen} onOpenChange={setContactOpen} />
      )}
    </header>
  );
}
