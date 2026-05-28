import { ArrowRight, BadgeCheck, Eye, Sparkles, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CountdownTimer } from "@/components/countdown-timer";
import type { DrawProduct } from "@/data/draws";

type HeroProps = {
  featuredDraw?: DrawProduct;
};

const stats = [
  { label: "tickets digitales", value: "24K+" },
  { label: "ganadores reales", value: "1.2K" },
  { label: "sorteos activos", value: "86" },
];

export function Hero({ featuredDraw }: HeroProps) {
  const progress = featuredDraw
    ? Math.round((featuredDraw.soldTickets / featuredDraw.totalTickets) * 100)
    : 0;

  return (
    <section className="relative px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-36">
      <div className="absolute inset-x-0 top-16 h-px bg-gradient-to-r from-transparent via-neon/50 to-transparent" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.04fr_0.96fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon/25 bg-neon/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-neon">
            <Sparkles className="h-4 w-4" />
            Marketplace de sorteos
          </div>
          <h1 className="max-w-4xl text-balance text-5xl font-black leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            Participa por productos increíbles desde $1.000
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
            Tickets digitales, sorteos transparentes y ganadores reales.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#sorteos"
              className="premium-button inline-flex items-center justify-center gap-2 rounded-lg bg-neon px-6 py-4 text-sm font-black text-ink shadow-glow transition duration-300 hover:bg-acid active:scale-[0.98]"
            >
              Ver sorteos
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center rounded-lg border border-white/14 bg-white/[0.05] px-6 py-4 text-sm font-black text-white transition duration-300 hover:-translate-y-0.5 hover:border-neon/50 hover:text-neon active:scale-[0.98]"
            >
              Cómo funciona
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:max-w-xl">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/10 bg-white/[0.045] p-4 transition duration-300 hover:border-neon/30 hover:bg-white/[0.07]"
              >
                <p className="text-2xl font-black text-white">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-white/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-[32px] bg-neon/10 blur-3xl" />
          <div className="glass-panel neon-ring relative overflow-hidden rounded-2xl p-4 transition duration-500 hover:-translate-y-1 sm:p-5">
            <div className="relative h-[430px] overflow-hidden rounded-xl bg-graphite sm:h-[520px]">
              {featuredDraw ? (
                <Image
                  src={featuredDraw.image}
                  alt={featuredDraw.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover opacity-80"
                />
              ) : (
                <div className="grid h-full place-items-center bg-gradient-to-br from-graphite via-ink to-graphite px-6 text-center">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-neon">
                      Próximamente
                    </p>
                    <h2 className="mt-3 text-3xl font-black text-white">
                      Aún no hay sorteos activos.
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-white/58">
                      Cuando se publique uno nuevo, aparecerá aquí como destacado.
                    </p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/18 to-transparent" />
              {featuredDraw ? (
                <>
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-neon/30 bg-ink/70 px-3 py-2 text-xs font-bold text-neon backdrop-blur">
                      <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
                      En vivo
                    </span>
                    <span className="rounded-full border border-white/12 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur">
                      <Eye className="mr-1.5 inline h-3.5 w-3.5 text-neon" />
                      {featuredDraw.viewers} personas viendo
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="rounded-xl border border-white/14 bg-ink/74 p-4 backdrop-blur-xl">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-white/58">
                            Sorteo destacado
                          </p>
                          <h2 className="mt-1 text-2xl font-black text-white">
                            {featuredDraw.name}
                          </h2>
                        </div>
                        <div className="grid h-11 w-11 place-items-center rounded-lg bg-neon text-ink">
                          <BadgeCheck className="h-6 w-6" />
                        </div>
                      </div>
                      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="animated-progress h-full rounded-full bg-neon"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                        <span className="font-bold text-white">
                          {featuredDraw.ticketPrice} ticket
                        </span>
                        <CountdownTimer initialTime={featuredDraw.endsIn} compact />
                      </div>
                      <Link
                        href={`/sorteos/${featuredDraw.id}`}
                        className="premium-button mt-3 flex items-center justify-center gap-2 rounded-lg border border-neon/20 bg-neon/10 px-3 py-3 text-xs font-black text-neon transition hover:bg-neon hover:text-ink"
                      >
                        <Zap className="h-4 w-4" />
                        Ver sorteo destacado
                      </Link>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
