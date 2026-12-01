import { Quote, Star } from "lucide-react";
import { delay } from "@/lib/site";

const testimonials = [
  {
    name: "Aïcha Koné",
    role: "Propriétaire d'une villa — Cocody",
    text: "SH Group Sarl a construit notre villa en 9 mois, exactement comme prévu. Le suivi photo chaque semaine nous a rassurés alors que nous étions à l'étranger.",
  },
  {
    name: "Jean-Marc Yao",
    role: "Maison familiale — Bingerville",
    text: "Équipe sérieuse et à l'écoute. Le devis était clair, sans mauvaise surprise à la fin. Les finitions sont impeccables, je recommande sans hésiter.",
  },
  {
    name: "Mariam Traoré",
    role: "Rénovation & extension — Marcory",
    text: "Ils ont transformé notre vieille maison en un espace moderne et lumineux. Le chef de chantier était toujours disponible sur WhatsApp pour répondre à nos questions.",
  },
  {
    name: "Serge Kouassi",
    role: "Duplex — Yopougon",
    text: "Des plans à la remise des clés, tout a été géré de façon professionnelle. Le rapport qualité-prix est excellent.",
  },
  {
    name: "Fatou Diallo",
    role: "Villa avec piscine — Assinie",
    text: "Une vraie relation de confiance. Ils nous ont conseillés sur les matériaux et le résultat dépasse nos attentes. Merci à toute l'équipe !",
  },
  {
    name: "Didier N'Guessan",
    role: "Construction clé en main — Abatta",
    text: "Délais tenus, chantier propre et ouvriers respectueux. C'est rare de nos jours. Nous lançons déjà notre deuxième projet avec eux.",
  },
];

export function Testimonials() {
  return (
    <section
      id="temoignages"
      className="relative overflow-hidden bg-ink py-24 text-white"
    >
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-brand-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-widest text-brand-300 uppercase">
            Témoignages
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ils nous ont confié leur projet
          </h2>
          <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-2">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="text-sm text-white/80">
              <strong className="text-white">4,9/5</strong> sur plus de 120 avis
            </span>
          </div>
        </div>

        <div className="mt-16 columns-1 gap-6 md:columns-2 lg:columns-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              data-reveal
              style={delay((i % 3) * 120)}
              className="mb-6 break-inside-avoid rounded-3xl bg-white/5 p-7 ring-1 ring-white/10"
            >
              <Quote className="h-8 w-8 text-brand-400" />
              <blockquote className="mt-4 leading-relaxed text-white/85">
                « {t.text} »
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-5">
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-white/60">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
