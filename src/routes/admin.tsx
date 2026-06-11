import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Clock, Plus, Trash2, UtensilsCrossed, Wine, QrCode, Download, Printer } from "lucide-react";
import { useState, useEffect } from "react";
import { PinGate } from "@/components/PinGate";
import { useContent } from "@/store/contentStore";
import { foodCategories, drinkCategories } from "@/data/menu";
import { formatFCFA } from "@/lib/whatsapp";
import type { MenuItem } from "@/lib/types";
import QRCode from "qrcode";

export const Route = createFileRoute("/admin")({
  component: () => <PinGate pin="1234" title="Admin"><Admin /></PinGate>,
});

const TABS = ["Menu", "Bar", "Événements", "Horaires", "Codes QR", "Historique"] as const;

function Admin() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Menu");
  return (
    <div className="min-h-screen bg-charcoal">
      <header className="bg-card border-b border-border px-6 py-4">
        <div className="font-display text-2xl">LOS <span className="text-gold">AMIGOS</span> · Admin</div>
        <div className="text-xs text-muted-foreground">Gestion du contenu</div>
      </header>
      <div className="border-b border-border px-4 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-3 text-sm font-medium border-b-2 transition whitespace-nowrap ${
              tab === t ? "border-gold text-gold" : "border-transparent text-cream/70 hover:text-cream"
            }`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {tab === "Menu" && <MenuMgmt kind="food" cats={foodCategories} Icon={UtensilsCrossed} />}
        {tab === "Bar" && <MenuMgmt kind="drink" cats={drinkCategories} Icon={Wine} />}
        {tab === "Événements" && <EventsMgmt />}
        {tab === "Horaires" && <HoursMgmt />}
        {tab === "Codes QR" && <QrMgmt />}
        {tab === "Historique" && <History />}
      </div>
    </div>
  );
}

function MenuMgmt({ kind, cats, Icon }: { kind: "food" | "drink"; cats: string[]; Icon: React.ComponentType<{ className?: string }> }) {
  const items = useContent((s) => s.menu).filter((i) => i.kind === kind);
  const add = useContent((s) => s.addMenuItem);
  const update = useContent((s) => s.updateMenuItem);
  const remove = useContent((s) => s.removeMenuItem);
  const [draft, setDraft] = useState<Partial<MenuItem>>({ category: cats[0], price: 0, veg: false });

  const create = () => {
    if (!draft.name || !draft.price) return;
    add({ id: crypto.randomUUID(), kind, category: draft.category || cats[0], name: draft.name!, description: draft.description || "", price: Number(draft.price), image: draft.image, veg: draft.veg });
    setDraft({ category: cats[0], price: 0, veg: false });
  };

  return (
    <div>
      <h2 className="font-display text-2xl mb-4 flex items-center gap-2"><Icon className="w-5 h-5 text-gold" /> Gestion {kind === "food" ? "du Menu" : "du Bar"}</h2>
      <div className="bg-card rounded-2xl p-5 border border-border grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <input placeholder="Nom" value={draft.name || ""} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className={inp} />
        <input placeholder="Description" value={draft.description || ""} onChange={(e) => setDraft({ ...draft, description: e.target.value })} className={inp} />
        <input type="number" placeholder="Prix FCFA" value={draft.price || ""} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} className={inp} />
        <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} className={inp}>
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input placeholder="URL image (optionnel)" value={draft.image || ""} onChange={(e) => setDraft({ ...draft, image: e.target.value })} className={inp} />
        <label className="flex items-center gap-2 px-3 py-2 bg-secondary rounded-lg border border-border">
          <input type="checkbox" checked={!!draft.veg} onChange={(e) => setDraft({ ...draft, veg: e.target.checked })} />
          <span className="text-sm">Végétarien</span>
        </label>
        <button onClick={create} className="sm:col-span-2 lg:col-span-3 bg-chili text-white py-2.5 rounded-full font-semibold flex items-center justify-center gap-2"><Plus className="w-4 h-4" /> Ajouter</button>
      </div>

      <div className="space-y-2">
        {items.map((i) => (
          <div key={i.id} className="bg-card rounded-xl p-4 border-l-2 border-chili flex flex-wrap items-center gap-3">
            <input value={i.name} onChange={(e) => update(i.id, { name: e.target.value })} className={inp + " flex-1 min-w-[180px]"} />
            <input type="number" value={i.price} onChange={(e) => update(i.id, { price: Number(e.target.value) })} className={inp + " w-32"} />
            <select value={i.category} onChange={(e) => update(i.id, { category: e.target.value })} className={inp + " w-44"}>
              {cats.map((c) => <option key={c}>{c}</option>)}
            </select>
            <label className="flex items-center gap-1 text-xs"><input type="checkbox" checked={!!i.veg} onChange={(e) => update(i.id, { veg: e.target.checked })} /> Végé</label>
            <button onClick={() => remove(i.id)} className="text-chili hover:bg-chili/10 p-2 rounded-full"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function EventsMgmt() {
  const events = useContent((s) => s.events);
  const add = useContent((s) => s.addEvent);
  const update = useContent((s) => s.updateEvent);
  const remove = useContent((s) => s.removeEvent);
  const [d, setD] = useState({ title: "", schedule: "", description: "" });

  return (
    <div>
      <h2 className="font-display text-2xl mb-4 flex items-center gap-2"><Calendar className="w-5 h-5 text-gold" /> Événements</h2>
      <div className="bg-card rounded-2xl p-5 border border-border grid sm:grid-cols-3 gap-3 mb-6">
        <input placeholder="Titre" value={d.title} onChange={(e) => setD({ ...d, title: e.target.value })} className={inp} />
        <input placeholder="Horaire" value={d.schedule} onChange={(e) => setD({ ...d, schedule: e.target.value })} className={inp} />
        <input placeholder="Description" value={d.description} onChange={(e) => setD({ ...d, description: e.target.value })} className={inp} />
        <button onClick={() => { if (d.title) { add({ id: crypto.randomUUID(), ...d }); setD({ title: "", schedule: "", description: "" }); } }}
          className="sm:col-span-3 bg-chili text-white py-2.5 rounded-full font-semibold flex items-center justify-center gap-2"><Plus className="w-4 h-4" /> Ajouter</button>
      </div>
      <div className="space-y-2">
        {events.map((e) => (
          <div key={e.id} className="bg-card rounded-xl p-4 border-l-2 border-gold grid sm:grid-cols-4 gap-2 items-center">
            <input value={e.title} onChange={(ev) => update(e.id, { title: ev.target.value })} className={inp} />
            <input value={e.schedule} onChange={(ev) => update(e.id, { schedule: ev.target.value })} className={inp} />
            <input value={e.description} onChange={(ev) => update(e.id, { description: ev.target.value })} className={inp + " sm:col-span-1"} />
            <button onClick={() => remove(e.id)} className="text-chili hover:bg-chili/10 p-2 rounded-full justify-self-end"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function HoursMgmt() {
  const hours = useContent((s) => s.hours);
  const setHours = useContent((s) => s.setHours);
  return (
    <div className="max-w-xl">
      <h2 className="font-display text-2xl mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-gold" /> Horaires d'ouverture</h2>
      <textarea value={hours} onChange={(e) => setHours(e.target.value)} rows={3} className={inp + " w-full"} />
    </div>
  );
}

function History() {
  const orders = useContent((s) => s.orders);
  const clear = useContent((s) => s.clearOrders);
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl">Historique des commandes</h2>
        <button onClick={clear} className="text-xs text-chili border border-chili px-3 py-1.5 rounded-full">Vider</button>
      </div>
      <div className="space-y-2">
        {orders.length === 0 && <div className="text-muted-foreground text-sm">Aucune commande enregistrée.</div>}
        {orders.map((o) => (
          <div key={o.id} className="bg-card rounded-xl p-4 border border-border text-sm">
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Table {o.table}</span>
              <span className="text-muted-foreground text-xs">{new Date(o.createdAt).toLocaleString("fr-FR")}</span>
            </div>
            <ul className="text-xs text-cream/80">
              {o.items.map((i) => <li key={i.id}>{i.name} × {i.qty}</li>)}
            </ul>
            <div className="flex justify-between mt-2 pt-2 border-t border-border">
              <span className="text-xs uppercase text-muted-foreground">{o.status}</span>
              <span className="font-bold text-gold">{formatFCFA(o.total)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const inp = "bg-secondary border border-border rounded-lg px-3 py-2 text-sm focus:border-gold outline-none";

function printAll(tables: string[]) {
  const promises = tables.map(
    (t) =>
      new Promise<{ table: string; url: string }>((resolve) => {
        const url = `${window.location.origin}/table/${encodeURIComponent(t)}`;
        QRCode.toDataURL(
          url,
          { width: 300, margin: 2 },
          (err, dataUrl) => {
            resolve({ table: t, url: dataUrl || "" });
          }
        );
      })
  );

  Promise.all(promises).then((results) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const cardsHtml = results
      .map(
        (r) => `
      <div class="card">
        <div class="logo">LOS AMIGOS</div>
        <div class="subtitle">Restaurant · Lounge · Bar</div>
        <img src="${r.url}" />
        <div class="table-num">TABLE ${r.table}</div>
        <div class="instructions">Scannez pour commander</div>
      </div>
    `
      )
      .join("");

    printWindow.document.write(`
      <html>
        <head>
          <title>Impression QR Codes - Los Amigos</title>
          <style>
            @media print {
              body {
                background: #fff;
                color: #000;
              }
            }
            body {
              margin: 0;
              padding: 20px;
              font-family: 'Playfair Display', serif;
              background: #fff;
              color: #1A1A1A;
            }
            .grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 30px;
            }
            .card {
              border: 2px dashed #999;
              border-radius: 15px;
              padding: 30px 20px;
              text-align: center;
              page-break-inside: avoid;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              background: #fff;
            }
            .logo {
              font-size: 20px;
              font-weight: bold;
              margin-bottom: 2px;
              letter-spacing: 2px;
            }
            .subtitle {
              font-size: 8px;
              text-transform: uppercase;
              color: #666;
              margin-bottom: 15px;
              letter-spacing: 1px;
            }
            img {
              width: 180px;
              height: 180px;
              margin-bottom: 15px;
            }
            .table-num {
              font-size: 24px;
              font-weight: bold;
              margin-bottom: 5px;
            }
            .instructions {
              font-size: 12px;
              color: #444;
            }
          </style>
        </head>
        <body>
          <div class="grid">
            ${cardsHtml}
          </div>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  });
}

function TableQrCard({ table, onRemove }: { table: string; onRemove: () => void }) {
  const [qrUrl, setQrUrl] = useState<string>("");
  const tableUrl = `${window.location.origin}/table/${encodeURIComponent(table)}`;

  useEffect(() => {
    QRCode.toDataURL(
      tableUrl,
      {
        width: 300,
        margin: 2,
        color: {
          dark: "#1A1A1A",
          light: "#FFFFFF",
        },
      },
      (err, url) => {
        if (!err) setQrUrl(url);
      }
    );
  }, [tableUrl]);

  const download = () => {
    if (!qrUrl) return;
    const link = document.createElement("a");
    link.href = qrUrl;
    link.download = `qrcode-table-${table}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const printSingle = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>Impression Table ${table}</title>
          <style>
            body {
              margin: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              font-family: 'Playfair Display', serif;
              background: #fff;
              color: #1A1A1A;
            }
            .card {
              border: 3px solid #1A1A1A;
              border-radius: 20px;
              padding: 40px;
              text-align: center;
              max-width: 350px;
              box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            }
            .logo {
              font-size: 24px;
              font-weight: bold;
              margin-bottom: 5px;
              letter-spacing: 2px;
            }
            .subtitle {
              font-size: 10px;
              text-transform: uppercase;
              color: #666;
              margin-bottom: 20px;
              letter-spacing: 1px;
            }
            img {
              width: 250px;
              height: 250px;
              margin-bottom: 20px;
            }
            .table-num {
              font-size: 32px;
              font-weight: bold;
              margin-bottom: 10px;
            }
            .instructions {
              font-size: 14px;
              color: #444;
            }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="logo">LOS AMIGOS</div>
            <div class="subtitle">Restaurant · Lounge · Bar</div>
            <img src="${qrUrl}" />
            <div class="table-num">TABLE ${table}</div>
            <div class="instructions">Scannez pour commander</div>
          </div>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="bg-card rounded-2xl p-5 border border-border flex flex-col items-center">
      <div className="text-center mb-3">
        <h3 className="font-display font-bold text-xl text-gold">Table {table}</h3>
        <p className="text-[10px] text-cream/55 truncate max-w-[180px]">{tableUrl}</p>
      </div>
      
      <div className="bg-white p-3 rounded-xl mb-4 aspect-square flex items-center justify-center w-44 h-44 shadow-lg">
        {qrUrl ? (
          <img src={qrUrl} alt={`QR Code Table ${table}`} className="w-full h-full object-contain" />
        ) : (
          <div className="w-full h-full bg-secondary animate-pulse rounded-lg" />
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 w-full mt-auto">
        <button onClick={download} className="flex items-center justify-center gap-1.5 px-3 py-2 bg-secondary hover:bg-secondary/80 text-cream text-xs font-semibold rounded-xl border border-border transition active:scale-95 cursor-pointer">
          <Download className="w-3.5 h-3.5" /> Télécharger
        </button>
        <button onClick={printSingle} className="flex items-center justify-center gap-1.5 px-3 py-2 bg-gold/20 hover:bg-gold/30 text-gold text-xs font-semibold rounded-xl border border-gold/30 transition active:scale-95 cursor-pointer">
          <Printer className="w-3.5 h-3.5" /> Imprimer
        </button>
        <button onClick={onRemove} className="col-span-2 flex items-center justify-center gap-1.5 px-3 py-2 bg-chili/10 hover:bg-chili/20 text-chili text-xs font-semibold rounded-xl border border-chili/30 transition mt-1 active:scale-95 cursor-pointer">
          <Trash2 className="w-3.5 h-3.5" /> Supprimer
        </button>
      </div>
    </div>
  );
}

function QrMgmt() {
  const tables = useContent((s) => s.tables) || [];
  const addTable = useContent((s) => s.addTable);
  const removeTable = useContent((s) => s.removeTable);
  const [newTable, setNewTable] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTable.trim()) return;
    addTable(newTable.trim());
    setNewTable("");
  };

  const handlePrintAll = () => {
    printAll(tables);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="font-display text-2xl flex items-center gap-2">
          <QrCode className="w-5 h-5 text-gold" /> Gestion des Codes QR par Table
        </h2>
        {tables.length > 0 && (
          <button
            onClick={handlePrintAll}
            className="bg-gold text-charcoal hover:bg-gold/90 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition active:scale-95 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Imprimer toutes les tables
          </button>
        )}
      </div>

      <div className="bg-card rounded-2xl p-5 border border-border mb-8">
        <h3 className="text-sm font-semibold mb-3 text-cream/80">Ajouter une nouvelle table</h3>
        <form onSubmit={handleAdd} className="flex gap-2 max-w-md">
          <input
            type="text"
            placeholder="Ex: 6, VIP, Terrasse 3..."
            value={newTable}
            onChange={(e) => setNewTable(e.target.value)}
            className="bg-secondary border border-border rounded-lg px-3 py-2 text-sm focus:border-gold outline-none flex-1"
          />
          <button
            type="submit"
            className="bg-chili hover:bg-chili/90 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-1 text-sm transition active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Ajouter
          </button>
        </form>
      </div>

      {tables.length === 0 ? (
        <div className="text-center py-10 bg-card rounded-2xl border border-dashed border-border text-muted-foreground text-sm">
          Aucune table configurée. Ajoutez une table ci-dessus pour générer son code QR.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tables.map((t) => (
            <TableQrCard key={t} table={t} onRemove={() => removeTable(t)} />
          ))}
        </div>
      )}
    </div>
  );
}
