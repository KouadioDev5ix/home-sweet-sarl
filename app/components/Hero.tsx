import Image from "next/image";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { delay, img, whatsappLink } from "@/lib/site";

const description =
  "Villas, duplex et maisons individuelles : nous prenons en charge les plans, le gros œuvre et les finitions, de l'étude du terrain jusqu'à la remise des clés.";

export function Hero() {
  return (
    <section id="accueil" className="relative flex min-h-svh items-center overflow-hidden bg-ink text-white">
      {/* Image de fond plein écran */}
      <Image
        src={img("photo-1613490493576-7fde63acd811", 2400)}
        alt="Villa moderne construite par SH Group Sarl"
        fill
        priority
        sizes="100vw"
        className="hero-zoom object-cover"
      />
      {/* Voile pour la lisibilité du texte */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/60 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-24 pb-16 lg:px-8">
        <div className="max-w-2xl">
          <p data-reveal className="text-sm font-semibold tracking-[0.25em] text-brand-300 uppercase">
            Construction de maisons clé en main
          </p>
          <h1
            data-reveal
            style={delay(120)}
            className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          >
            Concevoir et bâtir <br className="hidden sm:block" />
            <span className="text-brand-300">la maison de vos rêves.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
            {description.split(" ").map((word, i) => (
              <span key={i} className="word-in" style={delay(450 + i * 45)}>
                {word}{" "}
              </span>
            ))}
          </p>
          <div
            data-reveal
            style={delay(450 + description.split(" ").length * 45)}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#devis"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-4 font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600"
            >
              Demander un devis gratuit <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href={whatsappLink("Bonjour SH Group Sarl, j'ai un projet de construction et j'aimerais en discuter.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-ink"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <a
        href="#services"
        aria-label="Découvrir nos services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 transition hover:text-white"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" />
      </a>
    </section>
  );
}
