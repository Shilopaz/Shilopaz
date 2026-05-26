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
          {/* Desktop nav */}
          <a href="/#work" className="hidden md:block hover:text-foreground transition-colors">
            Work
          </a>
          <a href="/#about" className="hidden md:block hover:text-foreground transition-colors">
            About
          </a>
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="hidden md:inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-foreground text-background px-3 sm:px-4 py-1.5 font-medium hover:opacity-90 transition-opacity text-xs sm:text-sm"
          >
            Contact
            <span aria-hidden>↗</span>
          </button>

          {/* Mobile drawer */}
          <Drawer>
            <DrawerTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="md:hidden inline-flex items-center justify-center p-2 rounded-full hover:bg-secondary transition-colors"
              >
                <Menu size={20} />
              </button>
            </DrawerTrigger>
            <DrawerContent className="bg-background border-border">
              <DrawerHeader className="flex items-center justify-between">
                <DrawerTitle className="text-left text-foreground">Menu</DrawerTitle>
                <DrawerClose asChild>
                  <button
                    type="button"
                    aria-label="Close menu"
                    className="inline-flex items-center justify-center p-2 rounded-full hover:bg-secondary transition-colors"
                  >
                    <X size={20} />
                  </button>
                </DrawerClose>
              </DrawerHeader>
              <div className="flex flex-col gap-2 p-4 pb-8">
                <a
                  href="/#work"
                  className="text-lg font-medium text-foreground py-3 px-4 rounded-lg hover:bg-secondary transition-colors"
                >
                  Work
                </a>
                <a
                  href="/#about"
                  className="text-lg font-medium text-foreground py-3 px-4 rounded-lg hover:bg-secondary transition-colors"
                >
                  About
                </a>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-6 py-3 font-medium hover:opacity-90 transition-opacity text-base"
                >
                  Contact
                  <span aria-hidden>↗</span>
                </button>
              </div>
            </DrawerContent>
          </Drawer>
        </nav>
      </div>
      <ContactModal open={contactOpen} onOpenChange={setContactOpen} />
    </header>
  );
}