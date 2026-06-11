import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bell, CheckCheck, Clock, DollarSign, ShoppingBag, TrendingUp } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { PinGate } from "@/components/PinGate";
import { useContent } from "@/store/contentStore";
import { formatFCFA } from "@/lib/whatsapp";
import type { Order } from "@/lib/types";

export const Route = createFileRoute("/reception")({
  component: () => (
    <PinGate pin="2288" title="Réception"><Reception /></PinGate>
  ),
});

function Reception() {
  const orders = useContent((s) => s.orders);
  const setStatus = useContent((s) => s.setOrderStatus);
  const lastCount = useRef(orders.length);

  useEffect(() => {
    if (orders.length > lastCount.current) playChime();
    lastCount.current = orders.length;
  }, [orders.length]);

  const today = useMemo(() => {
    const start = new Date(); start.setHours(0,0,0,0);
    return orders.filter((o) => o.createdAt >= start.getTime());
  }, [orders]);

  const revenue = today.reduce((s, o) => s + o.total, 0);
  const itemCounts: Record<string, number> = {};
  today.forEach((o) => o.items.forEach((i) => { itemCounts[i.name] = (itemCounts[i.name] || 0) + i.qty; }));
  const topItem = Object.entries(itemCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";

  return (
    <div className="min-h-screen bg-charcoal">
      <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
        <div>
          <div className="font-display text-2xl">LOS <span className="text-gold">AMIGOS</span> · Réception</div>
          <div className="text-xs text-muted-foreground">Gestion des commandes en temps réel</div>
        </div>
        <Bell className="w-6 h-6 text-gold" />
      </header>

      <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat Icon={ShoppingBag} label="Commandes du jour" value={today.length.toString()} />
        <Stat Icon={DollarSign} label="Revenu" value={formatFCFA(revenue)} />
        <Stat Icon={TrendingUp} label="Plat populaire" value={topItem} />
        <Stat Icon={Clock} label="En attente" value={orders.filter((o) => o.status === "pending").length.toString()} />
      </div>

      <div className="p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orders.length === 0 && <div className="col-span-full text-center py-20 text-muted-foreground">Aucune commande pour le moment.</div>}
        {orders.map((o) => <OrderCard key={o.id} o={o} onStatus={(s) => setStatus(o.id, s)} />)}
      </div>
    </div>
  );
}

function Stat({ Icon, label, value }: { Icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="bg-card rounded-2xl p-5 border border-border">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center">
          <Icon className="w-5 h-5 text-gold" />
        </div>
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
          <div className="font-bold text-lg">{value}</div>
        </div>
      </div>
    </div>
  );
}

function OrderCard({ o, onStatus }: { o: Order; onStatus: (s: Order["status"]) => void }) {
  const dot = o.status === "pending" ? "bg-yellow-400" : o.status === "confirmed" ? "bg-amber" : "bg-avocado";
  const label = o.status === "pending" ? "En attente" : o.status === "confirmed" ? "Confirmée" : "Livrée";
  return (
    <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-5 border-l-4 border-chili">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-xs text-muted-foreground">Table</div>
          <div className="font-display text-2xl">{o.table}</div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className={`w-2.5 h-2.5 rounded-full ${dot}`} />
          <span className="text-cream/80">{label}</span>
        </div>
      </div>
      <ul className="text-sm space-y-1 mb-4 border-t border-border pt-3">
        {o.items.map((i) => (
          <li key={i.id} className="flex justify-between">
            <span className="text-cream/90">{i.name} <span className="text-muted-foreground">×{i.qty}</span></span>
            <span className="text-gold">{formatFCFA(i.price * i.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="flex justify-between items-center text-sm border-t border-border pt-3">
        <span className="text-muted-foreground text-xs">{new Date(o.createdAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>
        <span className="font-bold text-gold">{formatFCFA(o.total)}</span>
      </div>
      <div className="flex gap-2 mt-4">
        {o.status === "pending" && <button onClick={() => onStatus("confirmed")} className="flex-1 bg-gold text-charcoal font-semibold py-2 rounded-full text-sm active:scale-95">Confirmer</button>}
        {o.status === "confirmed" && <button onClick={() => onStatus("delivered")} className="flex-1 bg-avocado text-white font-semibold py-2 rounded-full text-sm active:scale-95 flex items-center justify-center gap-1"><CheckCheck className="w-4 h-4" /> Livré</button>}
        {o.status === "delivered" && <span className="flex-1 text-center text-xs text-avocado py-2">Terminée</span>}
      </div>
    </motion.div>
  );
}

function playChime() {
  try {
    const Ctx = (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
    const ctx = new Ctx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 880; g.gain.value = 0.15;
    o.start(); o.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.25);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    o.stop(ctx.currentTime + 0.3);
  } catch { /* noop */ }
}
