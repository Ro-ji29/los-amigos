import { Leaf, Plus } from "lucide-react";
import { motion } from "framer-motion";
import type { MenuItem } from "@/lib/types";
import { formatFCFA } from "@/lib/whatsapp";
import { useCart } from "@/store/cartStore";

export function MenuCard({ item }: { item: MenuItem }) {
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group bg-card rounded-2xl overflow-hidden border-l-2 border-chili/60 border-t border-r border-b border-border flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {item.image && (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        {item.veg && (
          <span className="absolute top-3 left-3 bg-avocado/90 text-white text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1 backdrop-blur">
            <Leaf className="w-3 h-3" /> Végé
          </span>
        )}
        <span className="absolute bottom-3 right-3 bg-charcoal/90 text-gold text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur">
          {formatFCFA(item.price)}
        </span>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display text-lg leading-tight">{item.name}</h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2 flex-1">{item.description}</p>
        <button
          onClick={() => { add(item); setOpen(true); }}
          className="mt-4 inline-flex items-center justify-center gap-2 bg-chili/15 hover:bg-chili text-chili hover:text-white font-medium text-sm py-2 rounded-full transition active:scale-95 border border-chili/30"
        >
          <Plus className="w-4 h-4" /> Ajouter
        </button>
      </div>
    </motion.div>
  );
}
