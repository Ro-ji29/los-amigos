import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { PageTransition } from "@/components/PageTransition";
import { MenuCard } from "@/components/MenuCard";
import { useContent } from "@/store/contentStore";
import { foodCategories } from "@/data/menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Los Amigos Lomé" },
      { name: "description", content: "Découvrez le menu complet de Los Amigos : tacos, fajitas, burritos, quesadillas et plus." },
      { property: "og:title", content: "Menu — Los Amigos" },
      { property: "og:description", content: "Tacos, fajitas, burritos, quesadillas, plats grillés." },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

function MenuPage() {
  const menu = useContent((s) => s.menu).filter((m) => m.kind === "food");
  const [cat, setCat] = useState<string>("Tous");
  const cats = ["Tous", ...foodCategories];
  const visible = useMemo(() => (cat === "Tous" ? menu : menu.filter((m) => m.category === cat)), [menu, cat]);

  return (
    <PageTransition>
      <section className="relative pt-32 pb-12 tile-pattern bg-charcoal">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <p className="font-accent italic text-gold mb-2">La Carte</p>
          <h1 className="font-display text-5xl sm:text-7xl">Notre Menu</h1>
          <p className="mt-3 text-cream/70 max-w-xl mx-auto">Saveurs authentiques du Mexique, préparées avec amour.</p>
        </div>
      </section>

      <div className="sticky top-16 z-30 bg-charcoal/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
          <div className="flex gap-2 py-4 min-w-max">
            {cats.map((c) => {
              const active = c === cat;
              return (
                <button key={c} onClick={() => setCat(c)} className={`relative px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                  active ? "text-charcoal" : "text-cream/70 hover:text-cream"
                }`}>
                  {active && <motion.span layoutId="menu-tab" className="absolute inset-0 bg-gold rounded-full" />}
                  <span className="relative">{c}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => <MenuCard key={item.id} item={item} />)}
        </div>
      </section>
    </PageTransition>
  );
}
