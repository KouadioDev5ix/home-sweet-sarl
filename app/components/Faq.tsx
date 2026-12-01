import { ChevronDown } from "lucide-react";
import { delay } from "@/lib/site";

const faqs = [
  {
    q: "Combien de temps dure la construction d'une maison ?",
    a: "En moyenne 6 à 12 mois selon la taille et la complexité du projet. Un planning détaillé vous est remis dès la signature du contrat.",
  },
  {
    q: "Le devis est-il vraiment gratuit ?",
    a: "Oui. Après échange sur votre besoin et visite du terrain, nous vous remettons un devis détaillé, gratuit et sans engagement.",
  },
  {
    q: "Puis-je suivre mon chantier depuis l'étranger ?",
    a: "Absolument. Votre chef de projet vous envoie chaque semaine des photos et vidéos de l'avancement directement sur WhatsApp.",
  },
  {
    q: "Proposez-vous un paiement échelonné ?",
    a: "Oui, le paiement se fait par tranches, en fonction de l'avancement des travaux et des étapes validées ensemble.",
  },
  {
    q: "M'aidez-vous pour le permis de construire ?",
    a: "Oui, nous préparons l'ensemble des plans et documents nécessaires et vous accompagnons dans les démarches administratives.",
  },
];

export function Faq() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div data-reveal className="text-center">
          <p className="text-sm font-bold tracking-widest text-brand-500 uppercase">FAQ</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Questions fréquentes</h2>
        </div>
        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => (
            <details key={f.q} data-reveal style={delay(i * 80)} className="group rounded-2xl border border-slate-200 bg-white p-6 open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-brand-500 transition group-open:rotate-180" />
              </summary>
              <p className="mt-4 leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
