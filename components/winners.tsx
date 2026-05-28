import { Trophy } from "lucide-react";
import { winners } from "@/data/draws";

export function Winners() {
  return (
    <section id="ganadores" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-neon">
              Últimos ganadores
            </p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Premios entregados con confianza
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {winners.map((winner) => (
            <article
              key={`${winner.name}-${winner.ticket}`}
              className="rounded-xl border border-white/10 bg-white/[0.045] p-5 shadow-card"
            >
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-neon text-ink">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-black text-white">{winner.name}</h3>
                  <p className="text-sm text-white/55">{winner.city}</p>
                </div>
              </div>
              <div className="mt-5 rounded-lg border border-white/10 bg-ink/44 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/42">
                  Premio
                </p>
                <p className="mt-1 font-black text-white">{winner.prize}</p>
                <p className="mt-3 text-sm font-bold text-neon">
                  Ticket ganador {winner.ticket}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
