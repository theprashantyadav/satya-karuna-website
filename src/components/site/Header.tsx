import { Link } from "@tanstack/react-router";
import { Menu, X, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/activities", label: "Activities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/donate", label: "Donate" },
  { to: "/join", label: "Join" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-background/95"
      }`}
    >
      <div className="container-page flex items-center justify-between py-2 min-h-[150px]">
        {/* LEFT LOGO */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/logo.png"
            alt="Satya Karuna Foundation"
            className="h-36 w-auto object-contain"
          />
        </Link>

        {/* CENTER NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="px-3.5 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition"
              activeProps={{ className: "text-primary bg-primary/10" }}
            >
              {n.label}
            </Link>
          ))}

          <Link to="/donate" className="btn-primary ml-3 !py-2.5 !px-5 text-sm">
            <Heart className="h-4 w-4" />
            Donate
          </Link>
        </nav>

        {/* RIGHT LOGO */}
        <Link to="/" className="hidden md:flex items-center shrink-0">
          <img
            src="/logo.png"
            alt="Satya Karuna Foundation"
            className="h-36 w-auto object-contain"
          />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-full border border-border bg-background"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-border bg-background"
          >
            <div className="container-page py-4 flex flex-col gap-2">
              <div className="flex items-center justify-center gap-6 mb-4">
                <img
                  src="/logo.png"
                  alt="Satya Karuna Foundation"
                  className="h-24 object-contain"
                />

                <img
                  src="/logo.png"
                  alt="Satya Karuna Foundation"
                  className="h-24 object-contain"
                />
              </div>

              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: n.to === "/" }}
                  className="px-4 py-3 rounded-xl text-base font-medium text-foreground hover:bg-muted"
                  activeProps={{ className: "bg-primary/10 text-primary" }}
                >
                  {n.label}
                </Link>
              ))}

              <Link to="/donate" onClick={() => setOpen(false)} className="btn-primary mt-2">
                <Heart className="h-4 w-4" />
                Donate Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
