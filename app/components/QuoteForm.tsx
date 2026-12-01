"use client";

import { useState } from "react";
import { CheckCircle2, Clock, MessageCircle, Phone, Send } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const projectTypes = [
  "Construction clé en main",
  "Conception & plans",
  "Gros œuvre",
  "Second œuvre & finitions",
  "Rénovation & extension",
  "Autre",
];

const budgets = ["Moins de 15 M FCFA", "15 – 30 M FCFA", "30 – 60 M FCFA", "60 – 100 M FCFA", "Plus de 100 M FCFA"];

const input =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

export function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: projectTypes[0],
    location: "",
    terrain: "Oui",
    budget: budgets[1],
    message: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Bonjour ${site.name}, je souhaite obtenir un devis.`,
      "",
      `*Nom :* ${form.name}`,
      `*Téléphone :* ${form.phone}`,
      `*Type de projet :* ${form.type}`,
      `*Localisation :* ${form.location || "Non précisée"}`,
      `*Terrain disponible :* ${form.terrain}`,
      `*Budget estimé :* ${form.budget}`,
    ];
    if (form.message.trim()) lines.push("", `*Détails :* ${form.message.trim()}`);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="devis" className="bg-gradient-to-b from-white to-brand-50 py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-5 lg:px-8">
        <div data-reveal="left" className="lg:col-span-2">
          <p className="text-sm font-bold tracking-widest text-brand-500 uppercase">Devis gratuit</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Parlons de votre projet sur WhatsApp
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Remplissez ce court formulaire : votre demande s&apos;ouvre directement dans WhatsApp, prête à être
            envoyée à notre équipe. Réponse rapide garantie.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              { icon: Clock, text: "Réponse sous 24h ouvrées" },
              { icon: CheckCircle2, text: "Devis détaillé, gratuit et sans engagement" },
              { icon: Phone, text: `Ou appelez-nous : ${site.phoneDisplay}` },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 font-medium text-slate-700">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <Icon className="h-5 w-5" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          data-reveal="right"
          style={{ "--d": "150ms" } as React.CSSProperties}
          className="rounded-[2rem] bg-white p-7 shadow-xl shadow-brand-900/5 ring-1 ring-slate-100 sm:p-10 lg:col-span-3"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Nom complet *</span>
              <input required value={form.name} onChange={set("name")} placeholder="Ex : Kouamé Jean" className={input} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Téléphone *</span>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={set("phone")}
                placeholder="+225 07 00 00 00 00"
                className={input}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Type de projet</span>
              <select value={form.type} onChange={set("type")} className={input}>
                {projectTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Localisation du terrain</span>
              <input value={form.location} onChange={set("location")} placeholder="Ex : Bingerville" className={input} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Avez-vous déjà un terrain ?</span>
              <select value={form.terrain} onChange={set("terrain")} className={input}>
                <option>Oui</option>
                <option>Non, pas encore</option>
                <option>En cours d&apos;acquisition</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Budget estimé</span>
              <select value={form.budget} onChange={set("budget")} className={input}>
                {budgets.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold">Décrivez votre projet</span>
              <textarea
                rows={4}
                value={form.message}
                onChange={set("message")}
                placeholder="Nombre de pièces, style souhaité, délais..."
                className={`${input} resize-none`}
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-lg font-semibold text-white shadow-lg shadow-[#25D366]/30 transition hover:bg-[#1ebe5b]"
          >
            <MessageCircle className="h-5 w-5" /> Envoyer ma demande sur WhatsApp <Send className="h-4 w-4" />
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">
            Vos informations sont uniquement utilisées pour établir votre devis.
          </p>
        </form>
      </div>
    </section>
  );
}
