import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChevronDown, Music, Star, UtensilsCrossed, Wine } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { MenuCard } from "@/components/MenuCard";
import { useContent } from "@/store/contentStore";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Los Amigos — Restaurant Mexicain, Lounge & Bar à Lomé" },
      { name: "description", content: "Bienvenidos a Los Amigos : tacos, fajitas, margaritas et ambiance mexicaine au cœur de Lomé." },
      { property: "og:title", content: "Los Amigos — Mexican Vibes in the Heart of Lomé" },
      { property: "og:description", content: "Restaurant Mexicain · Lounge · Bar à Lomé, Togo." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const reviews = [
  { text: "If you are in Lomé and want some good Mexican food, this is your place! The staff is nice, the selection is good, and they have the coldest beer in town.", author: "Visiteur" },
  { text: "Authentic margaritas, Tex-Mex style food, generous portions, and friendly service.", author: "Local" },
  { text: "So cool to have a Mexican restaurant in Togo. The ambiance is welcoming with both indoor and outdoor seating.", author: "Expat" },
];

function HomePage() {
  const menu = useContent((s) => s.menu);
  const signatures = menu.filter((m) => ["t1", "f1", "g3", "c1", "b2", "d1"].includes(m.id));
  const [r, setR] = useState(0);
  useEffect(() => { const t = setInterval(() => setR((x) => (x + 1) % reviews.length), 5000); return () => clearInterval(t); }, []);

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1600&auto=format&fit=crop" alt="Tacos" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
          <div className="absolute inset-0 tile-pattern opacity-30" />
        </div>

        {/* Floating pepper-like accents */}
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-2 h-6 rounded-full bg-chili/40 blur-sm"
            style={{ left: `${10 + i * 14}%`, top: `${20 + (i % 3) * 20}%` }}
            animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="font-accent italic text-gold text-lg sm:text-xl mb-3">
            Mexican Vibes in the Heart of Lomé
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-display font-bold text-5xl sm:text-7xl md:text-8xl text-balance leading-[1.05]">
            Bienvenidos a <span className="text-chili">Los</span> <span className="text-gold">Amigos</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-6 text-cream/85 text-base sm:text-lg max-w-2xl mx-auto">
            Restaurant Mexicain · Lounge · Bar — Lomé, Togo
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/menu" className="px-7 py-3 rounded-full bg-chili hover:bg-chili/90 text-white font-semibold shadow-lg shadow-chili/30 active:scale-95 transition">Voir le Menu</Link>
            <Link to="/reserver" className="px-7 py-3 rounded-full border-2 border-gold text-gold hover:bg-gold hover:text-charcoal font-semibold active:scale-95 transition">Réserver une Table</Link>
          </motion.div>
        </div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold" animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-7 h-7" />
        </motion.div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-3 gap-6">
          {[
            { Icon: UtensilsCrossed, title: "Cuisine Mexicaine Authentique", desc: "Tacos, fajitas, burritos & plus." },
            { Icon: Wine, title: "Bar & Cocktails", desc: "Margaritas, tequila & mezcal." },
            { Icon: Music, title: "Lounge & Ambiance", desc: "Musique live & terrasse extérieure." },
          ].map(({ Icon, title, desc }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-7 text-center border border-border hover:border-gold/50 hover:-translate-y-1 transition">
              <Icon className="w-10 h-10 text-gold mx-auto mb-4" />
              <h3 className="font-display text-xl mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SIGNATURES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="text-gold font-accent italic">Nos Incontournables</p>
              <h2 className="font-display text-4xl sm:text-5xl">Signature Dishes</h2>
            </div>
            <Link to="/menu" className="text-gold hover:underline font-medium">Voir tout le menu →</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {signatures.map((item) => <MenuCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-20 bg-card/50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-gold font-accent italic mb-2">Notre Maison</p>
            <h2 className="font-display text-4xl sm:text-5xl mb-5">L'esprit mexicain à Lomé</h2>
            <p className="text-cream/80 leading-relaxed">
              Los Amigos rassemble les saveurs vibrantes du Mexique et la chaleur d'un lounge ouest-africain.
              Tortillas grillées, viandes marinées, cocktails frais, lumière douce et terrasse à ciel ouvert :
              une parenthèse festive au cœur d'Avénou.
            </p>
            <Link to="/contact" className="mt-6 inline-flex px-6 py-2.5 rounded-full border-2 border-gold text-gold hover:bg-gold hover:text-charcoal font-semibold transition">Notre Histoire</Link>
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop" alt="Ambiance" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-gold font-accent italic">Ils en parlent</p>
          <h2 className="font-display text-4xl sm:text-5xl mb-10">Avis des amigos</h2>
          <motion.div key={r} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl p-8 border border-border">
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-gold text-gold" />)}
            </div>
            <p className="text-lg italic text-cream/90 font-accent">"{reviews[r].text}"</p>
            <p className="mt-4 text-sm text-muted-foreground">— {reviews[r].author}</p>
          </motion.div>
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, i) => (
              <button key={i} onClick={() => setR(i)} className={`h-2 rounded-full transition-all ${i === r ? "bg-gold w-8" : "bg-cream/30 w-2"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="brand-gradient rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 tile-pattern opacity-20" />
            <div className="relative">
              <h3 className="font-display text-3xl sm:text-5xl mb-4">Réservez votre table dès maintenant</h3>
              <p className="text-cream/90 mb-7">Vivez la fiesta mexicaine au cœur de Lomé.</p>
              <Link to="/reserver" className="inline-flex px-8 py-3 rounded-full bg-charcoal text-gold border border-gold hover:bg-gold hover:text-charcoal font-semibold transition active:scale-95">Réserver</Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
