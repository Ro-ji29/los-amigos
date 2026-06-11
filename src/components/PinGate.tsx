import { Delete, Lock } from "lucide-react";
import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";

export function PinGate({ pin, title, children }: { pin: string; title: string; children: ReactNode }) {
  const [entered, setEntered] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const push = (d: string) => {
    setError(false);
    const next = (entered + d).slice(0, 4);
    setEntered(next);
    if (next.length === 4) {
      if (next === pin) setTimeout(() => setUnlocked(true), 150);
      else { setError(true); setTimeout(() => setEntered(""), 600); }
    }
  };

  if (unlocked) return <>{children}</>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-charcoal p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl p-8 w-full max-w-sm border border-border"
      >
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-chili/20 mx-auto flex items-center justify-center mb-3">
            <Lock className="w-6 h-6 text-chili" />
          </div>
          <h2 className="font-display text-xl">{title}</h2>
          <p className="text-xs text-muted-foreground mt-1">Saisissez le code PIN à 4 chiffres</p>
        </div>

        <div className={`flex justify-center gap-3 mb-6 ${error ? "animate-pulse" : ""}`}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`w-12 h-14 rounded-lg border flex items-center justify-center text-xl font-bold ${
              error ? "border-chili text-chili" : entered[i] ? "border-gold bg-gold/10 text-gold" : "border-border"
            }`}>
              {entered[i] ? "•" : ""}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {["1","2","3","4","5","6","7","8","9"].map((d) => (
            <button key={d} onClick={() => push(d)} className="h-14 rounded-xl bg-secondary hover:bg-chili/80 text-lg font-semibold transition active:scale-95">{d}</button>
          ))}
          <button onClick={() => setEntered("")} className="h-14 rounded-xl bg-secondary hover:bg-secondary/70 text-xs text-muted-foreground">Effacer</button>
          <button onClick={() => push("0")} className="h-14 rounded-xl bg-secondary hover:bg-chili/80 text-lg font-semibold transition active:scale-95">0</button>
          <button onClick={() => setEntered((e) => e.slice(0, -1))} className="h-14 rounded-xl bg-secondary hover:bg-secondary/70 flex items-center justify-center"><Delete className="w-5 h-5" /></button>
        </div>
      </motion.div>
    </div>
  );
}
