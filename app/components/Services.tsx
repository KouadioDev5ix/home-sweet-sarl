import { Building2, DraftingCompass, Hammer, HardHat, PaintRoller, KeyRound, ArrowRight } from "lucide-react";
import { delay, whatsappLink } from "@/lib/site";

const services = [
  {
    icon: DraftingCompass,
    title: "Conception & plans",
    text: "Plans architecturaux, modélisation 3D et permis de construire adaptés à votre terrain et à votre budget.",
  },
  {
    icon: KeyRound,
    title: "Construction clé en main",
    text: "Nous prenons tout en charge, des fondations aux finitions. Vous récupérez simplement les clés.",
  },
  {
    icon: HardHat,
    title: "Gros œuvre",
    text: "Terrassement, fondations, élévation des murs, dalles et charpente réalisés dans les règles de l'art.",
  },
  {
    icon: PaintRoller,
    title: "Second œuvre & finitions",
    text: "Électricité, plomberie, carrelage, menuiserie, peinture et faux plafonds pour un intérieur soigné.",
  },
  {
    icon: Hammer,
    title: "Rénovation & extension",
    text: "Agrandissement, surélévation ou remise à neuf : nous redonnons vie à votre maison existante.",
  },
  {
    icon: Building2,
    title: "Suivi & gestion de chantier",
    text: "Un chef de projet dédié, des rapports réguliers avec photos et un respect strict du planning.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-widest text-brand-500 uppercase">Nos services</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Un savoir-faire complet pour votre projet
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Du premier croquis à la dernière couche de peinture, nos équipes maîtrisent chaque corps de métier.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              data-reveal
              style={delay((i % 3) * 120)}
              className="group relative rounded-3xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 transition group-hover:bg-brand-500 group-hover:text-white">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
              <a
                href={whatsappLink(`Bonjour SH Group Sarl, je suis intéressé(e) par votre service « ${title} ».`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:gap-2.5 transition-all"
              >
                Demander un devis <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
