"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { whatsappLink } from "@/lib/site";

const links = [
  { href: "#services", label: "Services" },
  { href: "#apropos", label: "À propos" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#temoignages", label: "Témoignages" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      // Section active = la dernière dont le haut a dépassé la barre de navigation.
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      let current = "";
      if (atBottom) {
        current = links[links.length - 1].href;
      } else {
        for (const l of links) {
          const el = document.querySelector(l.href);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = l.href;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent au-dessus de la bannière, blanc dès qu'on défile.
  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-white/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo light={!solid} />
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "page" : undefined}
                className={`relative py-2 text-sm font-medium transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-500 after:transition-transform ${
                  active === l.href
                    ? "text-brand-600 after:scale-x-100"
                    : `after:scale-x-0 ${solid ? "text-slate-700 hover:text-brand-600" : "text-white/90 hover:text-white"}`
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="#devis"
            className="hidden items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition hover:bg-brand-600 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" /> Devis gratuit
          </a>
          <button
            onClick={() => setOpen(!open)}
            className={`rounded-lg p-2 lg:hidden ${solid ? "text-ink" : "text-white"}`}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-slate-100 bg-white px-5 pb-6 lg:hidden">
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href ? "page" : undefined}
                  className={`block border-l-4 py-3 pl-3 font-medium transition ${
                    active === l.href
                      ? "border-brand-500 bg-brand-50 text-brand-600"
                      : "border-transparent text-slate-700"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink("Bonjour SH Group Sarl, je souhaite obtenir un devis.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-semibold text-white"
          >
            <MessageCircle className="h-5 w-5" /> Écrire sur WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
