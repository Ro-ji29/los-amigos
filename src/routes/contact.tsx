import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";
import { PageTransition } from "@/components/PageTransition";
import { openWhatsApp } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Los Amigos Lomé" },
      { name: "description", content: "Contact, adresse et localisation de Los Amigos à Lomé, Quartier Avénou." },
      { property: "og:title", content: "Contact — Los Amigos" },
      { property: "og:description", content: "Adresse, téléphone et localisation à Lomé." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [f, setF] = useState({ name: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(`Message Los Amigos:\nDe: ${f.name}\n${f.message}`);
  };

  return (
    <PageTransition>
      <section className="pt-32 pb-10 text-center px-6">
        <p className="font-accent italic text-gold mb-2">Hola Amigos</p>
        <h1 className="font-display text-5xl sm:text-7xl">Contact</h1>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <InfoCard Icon={MapPin} title="Adresse" content="Rue Café Informatique, Immeuble Keur Josel, Quartier Avénou, Lomé, Togo" />
          <InfoCard Icon={Phone} title="Téléphone" content="+228 70 91 06 22" />
          <InfoCard Icon={MessageCircle} title="WhatsApp" content="+228 70 91 06 22" link="https://wa.me/22870910622" />
          <InfoCard Icon={Instagram} title="Instagram" content="@los_amigos_lome" link="https://instagram.com/los_amigos_lome" />

          <div className="bg-card rounded-2xl overflow-hidden border border-border">
            <iframe title="Localisation"
              src="https://www.google.com/maps?q=Quartier+Avenou,+Lome,+Togo&output=embed"
              className="w-full h-72" loading="lazy" />
          </div>
        </div>

        <form onSubmit={submit} className="bg-card rounded-2xl p-6 sm:p-8 border border-border space-y-4 h-fit">
          <h3 className="font-display text-2xl">Envoyez-nous un message</h3>
          <input required placeholder="Votre nom" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })}
            className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold outline-none" />
          <textarea required rows={6} placeholder="Votre message" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })}
            className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm focus:border-gold outline-none" />
          <button type="submit" className="w-full bg-chili hover:bg-chili/90 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 active:scale-95">
            <Send className="w-4 h-4" /> Envoyer via WhatsApp
          </button>
        </form>
      </section>
    </PageTransition>
  );
}

function InfoCard({ Icon, title, content, link }: { Icon: React.ComponentType<{ className?: string }>; title: string; content: string; link?: string }) {
  const Inner = (
    <div className="bg-card rounded-2xl p-5 border-l-2 border-chili flex gap-4 items-start hover:border-gold transition">
      <div className="w-10 h-10 rounded-full bg-chili/15 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-chili" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-gold font-semibold">{title}</div>
        <div className="text-sm text-cream/90 mt-1">{content}</div>
      </div>
    </div>
  );
  return link ? <a href={link} target="_blank" rel="noopener">{Inner}</a> : Inner;
}
