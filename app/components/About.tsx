import Image from "next/image";
import { Award, CheckCircle2, Clock, ShieldCheck, Users } from "lucide-react";
import { delay, img } from "@/lib/site";

const stats = [
  { value: 150, suffix: "+", label: "Maisons livrées" },
  { value: 10, suffix: "+", label: "Années d'expérience" },
  { value: 45, suffix: "", label: "Artisans qualifiés" },
  { value: 98, suffix: "%", label: "Clients satisfaits" },
];

const reasons = [
  { icon: ShieldCheck, title: "Garantie décennale", text: "Votre construction est assurée pendant 10 ans." },
  { icon: Clock, title: "Délais respectés", text: "Un planning clair, signé dès le départ." },
  { icon: Award, title: "Matériaux de qualité", text: "Des fournisseurs sélectionnés et certifiés." },
  { icon: Users, title: "Interlocuteur unique", text: "Un chef de projet dédié du début à la fin." },
];

const steps = [
  "Rencontre et étude de votre besoin",
  "Plans, devis détaillé et validation",
  "Construction avec suivi photo hebdomadaire",
  "Réception des travaux et remise des clés",
];

export function About() {
  return (
    <section id="apropos" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div data-reveal="left" className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                <Image
                  src={img("photo-1504307651254-35680f356dfd", 800)}
                  alt="Équipe SH Group Sarl sur un chantier"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div
                data-reveal="left"
                style={delay(200)}
                className="relative mt-12 aspect-[3/4] overflow-hidden rounded-3xl"
              >
                <Image
                  src={img("photo-1503387762-592deb58ef4e", 800)}
                  alt="Plans d'architecture"
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div data-reveal="right">
            <p className="text-sm font-bold tracking-widest text-brand-500 uppercase">À propos de nous</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Concevoir et bâtir, c&apos;est notre priorité
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              SH Group Sarl est une entreprise de construction spécialisée dans la réalisation de maisons
              individuelles et de villas. Notre mission : transformer votre rêve de maison en une réalité solide,
              durable et à votre image.
            </p>
            <ul className="mt-8 space-y-4">
              {steps.map((s, i) => (
                <li key={s} data-reveal style={delay(250 + i * 120)} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1 font-medium text-slate-700">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <div key={title} data-reveal style={delay(i * 100)} className="rounded-3xl bg-white p-7 shadow-sm">
              <Icon className="h-8 w-8 text-brand-500" />
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>

        <div
          data-reveal="zoom"
          className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-brand-400 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-brand-500 px-6 py-10 text-center text-white">
              <p className="text-4xl font-extrabold tabular-nums lg:text-5xl" data-count={s.value} data-suffix={s.suffix}>
                {s.value}
                {s.suffix}
              </p>
              <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-white/80">
                <CheckCircle2 className="h-4 w-4" /> {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
