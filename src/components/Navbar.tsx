import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingCart, UtensilsCrossed, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/store/cartStore";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/lounge", label: "Lounge & Bar" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reserver", label: "Réserver" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const count = useCart((s) => s.count());
  const setCartOpen = useCart((s) => s.setOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-charcoal/95 backdrop-blur border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-full bg-chili/20 border border-chili/40 flex items-center justify-center group-hover:rotate-6 transition-transform">
            <UtensilsCrossed className="w-5 h-5 text-chili" />
          </span>
          <span className="font-display font-bold tracking-wide text-lg text-cream">
            LOS <span className="text-gold">AMIGOS</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "text-gold" : "text-cream/80 hover:text-cream"
                }`}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="active-underline"
                    className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-gold rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCartOpen(true)}
            className="relative w-10 h-10 rounded-full bg-secondary hover:bg-secondary/70 flex items-center justify-center text-cream"
            aria-label="Panier"
          >
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-chili text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                {count}
              </span>
            )}
          </button>
          <Link
            to="/menu"
            className="hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-chili hover:bg-chili/90 text-white text-sm font-semibold transition active:scale-95"
          >
            Commander
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-cream"
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-charcoal border-t border-border"
          >
            <nav className="flex flex-col p-4 gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`px-4 py-3 rounded-lg text-base font-medium ${
                    pathname === l.to
                      ? "bg-chili/15 text-gold border-l-2 border-gold"
                      : "text-cream/80 hover:bg-secondary"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
