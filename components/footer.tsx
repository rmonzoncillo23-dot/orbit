import { BadgeCheck, Instagram, Mail, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-neon text-sm font-black text-ink">
              S
            </span>
            <span className="text-lg font-black tracking-[0.16em] text-white">
              SORTEAME
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/55">
            Plataforma mobile first para descubrir productos, comprar tickets
            digitales y seguir cada sorteo con transparencia.
          </p>
        </div>

        <div>
          <h3 className="font-black text-white">Plataforma</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/58">
            <a href="#sorteos" className="transition hover:text-neon">
              Sorteos en vivo
            </a>
            <a href="#como-funciona" className="transition hover:text-neon">
              Cómo funciona
            </a>
            <a href="#ganadores" className="transition hover:text-neon">
              Ganadores
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-black text-white">Confianza</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/58">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-neon" />
              Sorteos transparentes
            </span>
            <span className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-neon" />
              Ganadores verificados
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-neon" />
              contacto@sorteame.cl
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/42 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 SORTEAME. Todos los derechos reservados.</p>
        <a
          href="#"
          className="inline-flex items-center gap-2 transition hover:text-neon"
        >
          <Instagram className="h-4 w-4" />
          @sorteame
        </a>
      </div>
    </footer>
  );
}
