import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, MessageCircle, Music2, Phone, UtensilsCrossed } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-9 h-9 rounded-full bg-chili/20 border border-chili/40 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-chili" />
            </span>
            <span className="font-display font-bold tracking-wide text-lg">
              LOS <span className="text-gold">AMIGOS</span>
            </span>
          </div>
          <p className="font-accent italic text-cream/80 max-w-md">
            Mexican Vibes in the Heart of Lomé
          </p>
          <p className="mt-4 text-sm text-muted-foreground max-w-md">
            Restaurant Mexicain · Lounge · Bar — saveurs authentiques et ambiance chaleureuse au cœur d'Avénou.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gold mb-3 uppercase tracking-wider">Navigation</h4>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/menu", label: "Menu" },
              { to: "/lounge", label: "Lounge & Bar" },
              { to: "/gallery", label: "Gallery" },
              { to: "/reserver", label: "Réserver" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-cream/70 hover:text-gold transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gold mb-3 uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm text-cream/70">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-chili shrink-0" />Rue Café Informatique, Immeuble Keur Josel, Quartier Avénou, Lomé</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 text-chili shrink-0" />+228 70 91 06 22</li>
            <li className="flex items-center gap-4 pt-2">
              <a href="https://instagram.com/los_amigos_lome" target="_blank" rel="noopener" className="text-cream/70 hover:text-gold" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-cream/70 hover:text-gold" aria-label="TikTok"><Music2 className="w-5 h-5" /></a>
              <a href="https://wa.me/22870910622" target="_blank" rel="noopener" className="text-cream/70 hover:text-gold" aria-label="WhatsApp"><MessageCircle className="w-5 h-5" /></a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-cream/50">
        © 2025 Los Amigos Lomé. Tous droits réservés.
      </div>
    </footer>
  );
}
