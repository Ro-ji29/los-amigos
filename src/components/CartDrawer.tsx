import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Send, ShoppingCart, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/store/cartStore";
import { formatFCFA, openWhatsApp } from "@/lib/whatsapp";

export function CartDrawer() {
  const { items, open, setOpen, inc, dec, remove, clear, total } = useCart();
  const [name, setName] = useState("");

  const checkout = () => {
    if (!items.length) return;
    const lines = items.map((i) => `- ${i.name} x${i.qty} — ${formatFCFA(i.price * i.qty)}`).join("\n");
    const msg = `Nouvelle commande Los Amigos:\n${lines}\nTotal: ${formatFCFA(total())}\nTable/Nom: ${name || "Non precise"}`;
    openWhatsApp(msg);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[60]" onClick={() => setOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] bg-card z-[70] flex flex-col border-l border-border"
          >
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h3 className="font-display text-xl flex items-center gap-2"><ShoppingCart className="w-5 h-5 text-gold" /> Votre Panier</h3>
              <button onClick={() => setOpen(false)} className="w-9 h-9 rounded-full hover:bg-secondary flex items-center justify-center"><X className="w-5 h-5" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 && (
                <div className="text-center text-muted-foreground py-16">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-40" />
                  Votre panier est vide.
                </div>
              )}
              {items.map((i) => (
                <div key={i.id} className="flex gap-3 bg-secondary/50 rounded-xl p-3 border-l-2 border-chili">
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{i.name}</div>
                    <div className="text-xs text-muted-foreground">{formatFCFA(i.price)}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => dec(i.id)} className="w-7 h-7 rounded-full bg-charcoal flex items-center justify-center hover:bg-chili"><Minus className="w-3 h-3" /></button>
                      <span className="w-6 text-center text-sm font-semibold">{i.qty}</span>
                      <button onClick={() => inc(i.id)} className="w-7 h-7 rounded-full bg-charcoal flex items-center justify-center hover:bg-avocado"><Plus className="w-3 h-3" /></button>
                      <button onClick={() => remove(i.id)} className="ml-auto text-muted-foreground hover:text-chili"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-gold whitespace-nowrap">{formatFCFA(i.price * i.qty)}</div>
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border p-4 space-y-3">
                <input
                  value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom ou numéro de table"
                  className="w-full bg-secondary rounded-lg px-3 py-2 text-sm border border-border focus:border-gold outline-none"
                />
                <div className="flex justify-between text-base">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-bold text-gold">{formatFCFA(total())}</span>
                </div>
                <button
                  onClick={checkout}
                  className="w-full bg-chili hover:bg-chili/90 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 active:scale-95 transition"
                >
                  <Send className="w-4 h-4" /> Commander via WhatsApp
                </button>
                <button onClick={clear} className="w-full text-xs text-muted-foreground hover:text-chili">Vider le panier</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
