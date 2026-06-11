import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — Los Amigos Lomé" },
      { name: "description", content: "Plats, cocktails, ambiance — découvrez Los Amigos en images." },
      { property: "og:title", content: "Galerie — Los Amigos" },
      { property: "og:description", content: "Photos de plats, cocktails et ambiance." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

type Photo = { url: string; cat: string };
const photos: Photo[] = [
  { url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop", cat: "Plats" },
  { url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&auto=format&fit=crop", cat: "Cocktails" },
  { url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop", cat: "Ambiance" },
  { url: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=600&auto=format&fit=crop", cat: "Plats" },
  { url: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&auto=format&fit=crop", cat: "Plats" },
  { url: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=600&auto=format&fit=crop", cat: "Cocktails" },
  { url: "https://images.unsplash.com/photo-1531042438876-2c1b0c95098b?w=600&auto=format&fit=crop", cat: "Ambiance" },
  { url: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=600&auto=format&fit=crop", cat: "Plats" },
  { url: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=600&auto=format&fit=crop", cat: "Cocktails" },
  { url: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&auto=format&fit=crop", cat: "Événements" },
  { url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop", cat: "Plats" },
  { url: "https://images.unsplash.com/photo-1485686531765-ba63b07845a7?w=600&auto=format&fit=crop", cat: "Ambiance" },
];

const cats = ["Tous", "Plats", "Cocktails", "Ambiance", "Événements"];

function GalleryPage() {
  const [cat, setCat] = useState("Tous");
  const [open, setOpen] = useState<string | null>(null);
  const visible = cat === "Tous" ? photos : photos.filter((p) => p.cat === cat);

  return (
    <PageTransition>
      <section className="pt-32 pb-10 text-center">
        <p className="font-accent italic text-gold mb-2">Galerie</p>
        <h1 className="font-display text-5xl sm:text-7xl">Los Amigos en images</h1>
      </section>

      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-2 mb-10">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-5 py-2 rounded-full text-sm font-medium border transition ${
            cat === c ? "bg-gold border-gold text-charcoal" : "border-border text-cream/70 hover:border-gold/50"
          }`}>{c}</button>
        ))}
      </div>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {visible.map((p) => {
            const url = p.url;
            return (
              <motion.button
                key={p.url}
                layout
                onClick={() => setOpen(url)}
                className="mb-4 block w-full overflow-hidden rounded-2xl border border-border break-inside-avoid group"
                whileHover={{ scale: 1.02 }}
              >
                <img src={url} alt={p.cat} loading="lazy" className="w-full h-auto group-hover:brightness-110 transition" />
              </motion.button>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-charcoal/95 flex items-center justify-center p-4" onClick={() => setOpen(null)}>
            <button className="absolute top-5 right-5 w-10 h-10 rounded-full bg-secondary flex items-center justify-center"><X className="w-5 h-5" /></button>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={open} alt="Photo" className="max-h-[85vh] max-w-[95vw] rounded-xl object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
