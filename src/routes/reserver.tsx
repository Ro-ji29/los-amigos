import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, Clock, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { PageTransition } from "@/components/PageTransition";
import { openWhatsApp } from "@/lib/whatsapp";
import { useContent } from "@/store/contentStore";

export const Route = createFileRoute("/reserver")({
  head: () => ({
    meta: [
      { title: "Réserver une table — Los Amigos Lomé" },
      { name: "description", content: "Réservez votre table chez Los Amigos via WhatsApp en quelques secondes." },
      { property: "og:title", content: "Réserver — Los Amigos" },
      { property: "og:description", content: "Réservez votre table à Los Amigos Lomé." },
      { property: "og:url", content: "/reserver" },
    ],
    links: [{ rel: "canonical", href: "/reserver" }],
  }),
  component: ReserverPage,
});

function ReserverPage() {
  const hours = useContent((s) => s.hours);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", date: "", time: "", guests: "2", notes: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Demande de reservation Los Amigos:\nNom: ${f.name}\nDate: ${f.date}\nHeure: ${f.time}\nNombre de personnes: ${f.guests}\nContact: ${f.phone}\nDemandes speciales: ${f.notes || "Aucune"}`;
    openWhatsApp(msg);
    setSent(true);
  };

  if (sent) {
    return (
      <PageTransition>
        <div className="min-h-[80vh] flex items-center justify-center pt-24 px-6">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-card rounded-3xl p-10 text-center max-w-md border border-border">
            <div className="w-16 h-16 rounded-full bg-avocado/20 mx-auto flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-avocado" />
            </div>
            <h2 className="font-display text-3xl mb-3">Demande envoyée!</h2>
            <p className="text-cream/80">Votre demande a été transmise via WhatsApp. Nous vous confirmons sous peu.</p>
            <button onClick={() => setSent(false)} className="mt-6 px-6 py-2 rounded-full border border-gold text-gold">Nouvelle réservation</button>
          </motion.div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="pt-32 pb-10 text-center px-6">
        <p className="font-accent italic text-gold mb-2">Reservación</p>
        <h1 className="font-display text-5xl sm:text-7xl">Réserver une Table</h1>
        <p className="text-cream/70 mt-3 max-w-xl mx-auto">Remplissez le formulaire — confirmation rapide via WhatsApp.</p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-5 gap-8">
        <form onSubmit={submit} className="md:col-span-3 bg-card rounded-2xl p-6 sm:p-8 border border-border space-y-4">
          <Field label="Nom complet"><input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={inp} /></Field>
          <Field label="Téléphone / WhatsApp"><input required type="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={inp} /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Date"><input required type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className={inp} /></Field>
            <Field label="Heure"><input required type="time" value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} className={inp} /></Field>
          </div>
          <Field label="Nombre de personnes">
            <select value={f.guests} onChange={(e) => setF({ ...f, guests: e.target.value })} className={inp}>
              {[1,2,3,4,5,6,7,8,10,12].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </Field>
          <Field label="Demandes spéciales (optionnel)">
            <textarea value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} rows={3} className={inp} />
          </Field>
          <button type="submit" className="w-full bg-chili hover:bg-chili/90 text-white font-semibold py-3 rounded-full active:scale-95 transition">
            Confirmer la Réservation
          </button>
        </form>

        <aside className="md:col-span-2 space-y-4">
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="font-display text-xl mb-4">Informations</h3>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3"><MapPin className="w-5 h-5 text-chili shrink-0 mt-0.5" /><div>Rue Café Informatique, Immeuble Keur Josel, Quartier Avénou, Lomé</div></div>
              <div className="flex gap-3"><Phone className="w-5 h-5 text-chili shrink-0 mt-0.5" /><div>+228 70 91 06 22</div></div>
              <div className="flex gap-3"><Clock className="w-5 h-5 text-chili shrink-0 mt-0.5" /><div>{hours}</div></div>
            </div>
          </div>
          <div className="bg-card rounded-2xl overflow-hidden border border-border">
            <iframe
              title="Localisation"
              src="https://www.google.com/maps?q=Quartier+Avenou,+Lome,+Togo&output=embed"
              className="w-full h-64 grayscale-[20%]"
              loading="lazy"
            />
          </div>
        </aside>
      </section>
    </PageTransition>
  );
}

const inp = "w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold outline-none";
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="block text-xs font-semibold uppercase tracking-wider text-cream/70 mb-1.5">{label}</span>{children}</label>;
}
