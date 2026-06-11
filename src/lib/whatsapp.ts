export const WHATSAPP_NUMBER = "22870910622";

export function openWhatsApp(message: string) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  if (typeof window !== "undefined") window.open(url, "_blank", "noopener");
}

export function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR").replace(/,/g, " ") + " FCFA";
}
