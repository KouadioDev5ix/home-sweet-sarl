// Données de démo : à remplacer par les vraies informations du client.
export const site = {
  name: "SH Group Sarl",
  slogan: "Concevoir et Bâtir est notre priorité",
  // Numéro WhatsApp au format international, sans "+" ni espaces.
  whatsapp: "2250700000000",
  phoneDisplay: "+225 07 00 00 00 00",
  email: "contact@shgroup-sarl.com",
  address: "Cocody Angré, Abidjan — Côte d'Ivoire",
  hours: "Lun – Sam : 8h00 – 18h00",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

// Délai d'animation au scroll (effet cascade).
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as import("react").CSSProperties;
