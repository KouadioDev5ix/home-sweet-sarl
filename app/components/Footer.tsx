import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { site, whatsappLink } from "@/lib/site";

export function Footer() {
  const contacts = [
    { icon: Phone, label: "Téléphone", value: site.phoneDisplay, href: `tel:+${site.whatsapp}` },
    { icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Adresse", value: site.address },
    { icon: Clock, label: "Horaires", value: site.hours },
  ];

  return (
    <footer id="contact" className="text-white">
      <div className="bg-[linear-gradient(to_bottom,white_50%,var(--color-ink)_50%)] px-5 lg:px-8">
        <div data-reveal="zoom" className="mx-auto max-w-7xl rounded-[2rem] bg-brand-500 p-8 shadow-2xl sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Prêt à bâtir la maison de vos rêves ?</h2>
              <p className="mt-2 text-white/80">Écrivez-nous dès maintenant, un conseiller vous répond rapidement.</p>
            </div>
            <a
              href={whatsappLink("Bonjour SH Group Sarl, je souhaite démarrer mon projet de construction.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-brand-700 transition hover:bg-brand-50"
            >
              <MessageCircle className="h-5 w-5" /> Démarrer sur WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="bg-ink">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 pt-16 pb-14 lg:grid-cols-3">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs leading-relaxed text-white/60">
              Entreprise de construction de maisons individuelles et villas, de la conception à la remise des clés.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-white/50">{label}</p>
                  {href ? (
                    <a href={href} className="font-medium hover:text-brand-300">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-7 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} SH Group Sarl. Tous droits réservés.</p>
          <p>{site.slogan}</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
