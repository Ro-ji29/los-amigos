import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, Wine } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { MenuCard } from "@/components/MenuCard";
import { useContent } from "@/store/contentStore";
import { drinkCategories } from "@/data/menu";
import { formatFCFA } from "@/lib/whatsapp";

export const Route = createFileRoute("/lounge")({
  head: () => ({
    meta: [
      { title: "Lounge & Bar — Los Amigos Lomé" },
      { name: "description", content: "Cocktails, tequila, mezcal et ambiance lounge au cœur de Lomé." },
      { property: "og:title", content: "Lounge & Bar — Los Amigos" },
      { property: "og:description", content: "Cocktails signatures, tequila, mezcal et ambiance unique." },
      { property: "og:url", content: "/lounge" },
    ],
    links: [{ rel: "canonical", href: "/lounge" }],
  }),
  component: LoungePage,
});

function LoungePage() {
  const drinks = useContent((s) => s.menu).filter((m) => m.kind === "drink");
  const events = useContent((s) => s.events);
  const tequila = drinks.filter((d) => d.category === "Tequila & Mezcal");

  return (
    <PageTransition>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1600&auto=format&fit=crop" alt="Bar" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/70 to-charcoal" />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <Wine className="w-10 h-10 text-gold mx-auto mb-4" />
          <h1 className="font-display text-5xl sm:text-7xl">Lounge & Bar</h1>
          <p className="font-accent italic text-gold mt-3 text-lg">Cocktails, Tequila, Mezcal & Ambiance</p>
        </div>
      </section>

      {drinkCategories.filter((c) => c !== "Tequila & Mezcal").map((cat) => {
        const items = drinks.filter((d) => d.category === cat);
        if (!items.length) return null;
        return (
          <section key={cat} className="py-12">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="font-display text-3xl sm:text-4xl mb-8 border-l-4 border-chili pl-4">{cat}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((it) => <MenuCard key={it.id} item={it} />)}
              </div>
            </div>
          </section>
        );
      })}

      {/* Tequila list */}
      <section className="py-12 bg-card/40">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-display text-3xl sm:text-4xl mb-8 border-l-4 border-gold pl-4">Tequila & Mezcal</h2>
          <div className="divide-y divide-border bg-card rounded-2xl border border-border">
            {tequila.map((t) => (
              <div key={t.id} className="flex justify-between items-center p-5">
                <div>
                  <div className="font-display text-lg">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.description}</div>
                </div>
                <div className="text-gold font-bold">{formatFCFA(t.price)}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground italic mt-4 text-center">L'abus d'alcool est dangereux pour la santé. À consommer avec modération.</p>
        </div>
      </section>

      {/* Ambiance */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-3 mb-10">
            {[
              "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1531042438876-2c1b0c95098b?w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=600&auto=format&fit=crop"
            ].map((url, i) => (
              <motion.div key={url} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <img src={url} alt="Ambiance" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display text-3xl mb-3">Une ambiance unique</h3>
            <p className="text-cream/80">Venez profiter d'une ambiance unique — musique live certains soirs, terrasse extérieure et cocktails faits maison.</p>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-16 bg-card/40">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-display text-3xl sm:text-4xl mb-8 text-center">Soirées à venir</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {events.map((e) => (
              <div key={e.id} className="bg-card rounded-2xl p-6 border-l-4 border-chili">
                <Calendar className="w-6 h-6 text-gold mb-3" />
                <h3 className="font-display text-xl">{e.title}</h3>
                <p className="text-xs text-gold mt-1">{e.schedule}</p>
                <p className="text-sm text-muted-foreground mt-3">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
