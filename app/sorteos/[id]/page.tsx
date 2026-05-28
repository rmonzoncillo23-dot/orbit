import {
  Activity,
  ArrowLeft,
  BadgeCheck,
  Eye,
  ShieldCheck,
  TicketCheck,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { CountdownTimer } from "@/components/countdown-timer";
import { Navbar } from "@/components/navbar";
import { getDrawById } from "@/lib/draws";

type DrawPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const trustItems = [
  {
    title: "Sorteo transparente",
    icon: ShieldCheck,
  },
  {
    title: "Tickets digitales",
    icon: TicketCheck,
  },
  {
    title: "Ganador verificable",
    icon: BadgeCheck,
  },
];

export default async function DrawPage({ params }: DrawPageProps) {
  const { id } = await params;
  const draw = await getDrawById(id);

  if (!draw) {
    return (
      <main className="min-h-screen overflow-hidden bg-radial-grid">
        <Navbar />
        <section className="px-4 pb-20 pt-28 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="glass-panel rounded-2xl px-5 py-14 text-center">
              <div className="mx-auto mb-5 h-2 w-24 rounded-full bg-gradient-to-r from-neon via-acid to-cyan shadow-glow" />
              <h1 className="text-3xl font-black text-white">
                Sorteo no disponible
              </h1>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/58">
                Este sorteo puede haber finalizado o no estar publicado.
              </p>
              <Link
                href="/#sorteos"
                className="premium-button mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-neon px-5 py-3 text-sm font-black text-ink shadow-glow transition hover:bg-acid"
              >
                <ArrowLeft className="h-4 w-4" />
                Volver a sorteos
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const progress = Math.round((draw.soldTickets / draw.totalTickets) * 100);

  return (
    <main className="min-h-screen overflow-hidden bg-radial-grid">
      <Navbar />
      <section className="px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pb-24 lg:pt-32">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/#sorteos"
            className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-white/58 transition hover:text-neon"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a sorteos
          </Link>

          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="glass-panel neon-ring relative overflow-hidden rounded-2xl p-3 sm:p-4">
              <div className="relative h-[360px] overflow-hidden rounded-xl bg-graphite sm:h-[520px]">
                <Image
                  src={draw.image}
                  alt={draw.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/72 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-neon/30 bg-ink/70 px-3 py-2 text-xs font-black text-neon backdrop-blur">
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
                    En vivo ahora
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/10 px-3 py-2 text-xs font-bold text-white backdrop-blur">
                    <Eye className="mr-1.5 inline h-3.5 w-3.5 text-neon" />
                    {draw.viewers} personas viendo
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div className="glass-panel rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-xs font-black text-white">
                    {draw.condition}
                  </span>
                  <span className="rounded-full border border-neon/25 bg-neon/10 px-3 py-1.5 text-xs font-black text-neon">
                    {draw.category}
                  </span>
                  <span className="rounded-full border border-acid/25 bg-acid/10 px-3 py-1.5 text-xs font-black text-acid">
                    {draw.urgency}
                  </span>
                </div>

                <h1 className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl">
                  {draw.name}
                </h1>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-white/10 bg-ink/46 p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/42">
                      Ticket
                    </p>
                    <p className="mt-1 text-2xl font-black text-white">
                      {draw.ticketPrice}
                    </p>
                  </div>
                  <div className="rounded-lg border border-neon/20 bg-neon/10 p-4">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-neon">
                      Tiempo restante
                    </p>
                    <CountdownTimer initialTime={draw.endsIn} />
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-semibold text-white/64">
                      {draw.soldTickets} de {draw.totalTickets} tickets vendidos
                    </span>
                    <span className="font-black text-neon">{progress}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="animated-progress h-full rounded-full bg-gradient-to-r from-neon to-acid"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs font-bold text-white/50">
                    Quedan {draw.remainingTickets} tickets disponibles.
                  </p>
                </div>

                <button className="premium-button mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-neon px-5 text-sm font-black text-ink shadow-glow transition hover:bg-acid active:scale-[0.98]">
                  <TicketCheck className="h-5 w-5" />
                  Seleccionar tickets
                </button>
              </div>

              <div className="glass-panel rounded-2xl p-5 sm:p-6">
                <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-neon">
                  <Activity className="h-4 w-4" />
                  Actividad en vivo
                </p>
                <div className="mt-4 grid gap-3">
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                    <p className="text-sm font-black text-white">
                      Último ticket hace {draw.lastTicketSeconds} segundos
                    </p>
                    <p className="mt-1 text-xs text-white/50">
                      La participación sigue activa en este sorteo.
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                    <p className="flex items-center gap-2 text-sm font-black text-white">
                      <Trophy className="h-4 w-4 text-neon" />
                      Ganadores recientes verificados
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {trustItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-white/[0.045] p-4"
                    >
                      <div className="grid h-10 w-10 place-items-center rounded-lg bg-neon text-ink">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="mt-3 text-sm font-black text-white">
                        {item.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
