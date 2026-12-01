export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path d="M10 58V28L32 8l22 20v30" stroke="currentColor" strokeWidth="5.5" />
      <path d="M22 58V44M32 58V36M42 58V31" stroke="currentColor" strokeWidth="5.5" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#accueil" className="flex items-center gap-2.5" aria-label="SH Group Sarl — accueil">
      <LogoMark className={`h-9 w-9 ${light ? "text-brand-300" : "text-brand-500"}`} />
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          SH Group <span className="font-semibold">Sarl</span>
        </span>
        <span className={`block text-[10px] font-medium ${light ? "text-white/60" : "text-slate-500"}`}>
          Concevoir et Bâtir est notre priorité
        </span>
      </span>
    </a>
  );
}
