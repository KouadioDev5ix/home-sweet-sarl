import Image from "next/image";
import { MapPin } from "lucide-react";
import { delay, img } from "@/lib/site";

const projects = [
  { id: "photo-1512917774080-9991f1c4c750", title: "Villa contemporaine R+1", place: "Cocody, Abidjan", tag: "Clé en main", big: true },
  { id: "photo-1600596542815-ffad4c1539a9", title: "Maison familiale 5 pièces", place: "Bingerville", tag: "Construction" },
  { id: "photo-1600607687939-ce8a6c25118c", title: "Aménagement intérieur", place: "Marcory", tag: "Finitions" },
  { id: "photo-1564013799919-ab600027ffc6", title: "Villa avec piscine", place: "Assinie", tag: "Clé en main" },
  { id: "photo-1541888946425-d81bb19240f5", title: "Chantier résidence duplex", place: "Yopougon", tag: "Gros œuvre" },
];

export function Projects() {
  return (
    <section id="realisations" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-widest text-brand-500 uppercase">Nos réalisations</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Des projets dont nous sommes fiers
            </h2>
          </div>
          <p className="max-w-md text-slate-600">
            Chaque maison raconte l&apos;histoire d&apos;une famille. Découvrez quelques-uns de nos chantiers récents.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[260px] gap-5 md:grid-cols-3">
          {projects.map((p, i) => (
            <figure
              key={p.id}
              data-reveal="zoom"
              style={delay(i * 110)}
              className={`group relative overflow-hidden rounded-3xl ${p.big ? "md:col-span-2 md:row-span-2" : ""}`}
            >
              <Image
                src={img(p.id, p.big ? 1400 : 800)}
                alt={p.title}
                fill
                sizes={p.big ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-700">
                {p.tag}
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className={`font-bold ${p.big ? "text-2xl" : "text-lg"}`}>{p.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
                  <MapPin className="h-4 w-4" /> {p.place}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
