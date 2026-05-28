"use client";

import { Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Sorteos", href: "#sorteos" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Ganadores", href: "#ganadores" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/78 backdrop-blur-2xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="SORTEAME inicio">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-neon text-sm font-black text-ink shadow-glow">
            S
          </span>
          <span className="text-lg font-black tracking-[0.16em] text-white">
            SORTEAME
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/70 transition hover:text-neon"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/75">
            <ShieldCheck className="h-4 w-4 text-neon" />
            Verificado
          </div>
          <a
            href="#sorteos"
            className="rounded-lg bg-neon px-4 py-2 text-sm font-black text-ink transition hover:bg-acid"
          >
            Participar
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-white md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-label="Abrir menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-white/10 bg-ink/96 px-4 py-4 shadow-card md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-white/78 transition hover:bg-white/[0.06] hover:text-neon"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#sorteos"
              className="mt-2 rounded-lg bg-neon px-4 py-3 text-center text-sm font-black text-ink"
              onClick={() => setIsOpen(false)}
            >
              Participar
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
