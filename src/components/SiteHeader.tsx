import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ContactModal } from "@/components/ContactModal";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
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
      <ContactModal open={contactOpen} onOpenChange={setContactOpen} />
    </header>
  );
}