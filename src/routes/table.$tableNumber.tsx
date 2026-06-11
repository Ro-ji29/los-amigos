import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, Minus, Plus, Send, ShoppingCart, UtensilsCrossed } from "lucide-react";
import { useMemo, useState } from "react";
import { useContent } from "@/store/contentStore";
import { foodCategories, drinkCategories } from "@/data/menu";
import { formatFCFA, openWhatsApp } from "@/lib/whatsapp";
import type { CartItem, MenuItem, Order } from "@/lib/types";

export const Route = createFileRoute("/table/$tableNumber")({
  component: TablePage,
});

function TablePage() {
  const { tableNumber } = Route.useParams();
  const menu = useContent((s) => s.menu);
  const addOrder = useContent((s) => s.addOrder);
  const allCats = ["Tous", ...foodCategories, ...drinkCategories];
  const [cat, setCat] = useState("Tous");
  const [items, setItems] = useState<CartItem[]>([]);
  const [sent, setSent] = useState(false);

  const visible = useMemo(() => (cat === "Tous" ? menu : menu.filter((m) => m.category === cat)), [menu, cat]);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  const add = (m: MenuItem) =>
    setItems((s) => {
      const ex = s.find((i) => i.id === m.id);
      if (ex) return s.map((i) => (i.id === m.id ? { ...i, qty: i.qty + 1 } : i));
      return [...s, { ...m, qty: 1 }];
    });
  const inc = (id: string) => setItems((s) => s.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
  const dec = (id: string) => setItems((s) => s.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0));

  const send = () => {
    if (!items.length) return;
    const lines = items.map((i) => `- ${i.name} x${i.qty}`).join("\n");
    const msg = `Commande Table ${tableNumber}:\n${lines}\nTotal: ${formatFCFA(total)}`;
    openWhatsApp(msg);
    const order: Order = { id: crypto.randomUUID(), table: tableNumber, items, total, createdAt: Date.now(), status: "pending" };
    addOrder(order);
    setItems([]);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-charcoal pb-32">
      <header className="sticky top-0 z-30 bg-charcoal/95 backdrop-blur border-b border-border">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-chili/20 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-chili" />
            </span>
            <div>
              <div className="font-display font-bold text-lg leading-none">LOS <span className="text-gold">AMIGOS</span></div>
              <div className="text-[10px] text-cream/60 uppercase tracking-widest">Table {tableNumber}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-cream/60">Total</div>
            <div className="font-bold text-gold">{formatFCFA(total)}</div>
          </div>
        </div>
        <div className="overflow-x-auto px-4 pb-3">
          <div className="flex gap-2 min-w-max">
            {allCats.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
                cat === c ? "bg-gold text-charcoal" : "bg-secondary text-cream/70"
              }`}>{c}</button>
            ))}
          </div>
        </div>
      </header>

      <div className="px-4 py-5 text-center">
        <h1 className="font-display text-2xl">Bienvenue Table <span className="text-gold">{tableNumber}</span></h1>
        <p className="text-xs text-cream/60 mt-1">Sélectionnez vos plats ci-dessous</p>
      </div>

      <div className="px-4 grid grid-cols-2 gap-3">
        {visible.map((m) => {
          const inCart = items.find((i) => i.id === m.id);
          return (
            <div key={m.id} className="bg-card rounded-xl overflow-hidden border border-border flex flex-col">
              {m.image && <img src={m.image} alt={m.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />}
              <div className="p-3 flex-1 flex flex-col">
                <div className="font-display text-sm leading-tight">{m.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2 flex-1">{m.description}</div>
                <div className="flex items-center justify-between mt-3">
                  <div className="text-gold font-bold text-sm">{formatFCFA(m.price)}</div>
                  {inCart ? (
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => dec(m.id)} className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                      <span className="w-5 text-center text-sm font-bold">{inCart.qty}</span>
                      <button onClick={() => inc(m.id)} className="w-7 h-7 rounded-full bg-avocado flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                    </div>
                  ) : (
                    <button onClick={() => add(m)} className="w-8 h-8 rounded-full bg-chili text-white flex items-center justify-center active:scale-90"><Plus className="w-4 h-4" /></button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {count > 0 && (
        <motion.div initial={{ y: 100 }} animate={{ y: 0 }} className="fixed bottom-4 left-4 right-4 z-40">
          <button onClick={send} className="w-full bg-chili text-white font-semibold py-4 rounded-full flex items-center justify-center gap-2 shadow-2xl shadow-chili/40 active:scale-95">
            <ShoppingCart className="w-5 h-5" />
            <span>Envoyer la commande ({count})</span>
            <span className="ml-2 font-bold">{formatFCFA(total)}</span>
            <Send className="w-4 h-4 ml-1" />
          </button>
        </motion.div>
      )}

      {sent && (
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-avocado text-white px-5 py-3 rounded-full flex items-center gap-2 shadow-lg z-50">
          <Check className="w-5 h-5" /> Commande envoyée! Notre équipe arrive bientôt.
        </motion.div>
      )}
    </div>
  );
}
