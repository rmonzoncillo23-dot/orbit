"use client";

import {
  ArrowRight,
  Clock3,
  Flame,
  Radio,
  Sparkles,
  Tag,
  Ticket,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CountdownTimer } from "@/components/countdown-timer";
import type { DrawProduct } from "@/data/draws";

type ProductCardProps = {
  product: DrawProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  const progress = Math.round((product.soldTickets / product.totalTickets) * 100);
  const [lastTicketSeconds, setLastTicketSeconds] = useState(
    product.lastTicketSeconds,
  );
  const [viewerPulse, setViewerPulse] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLastTicketSeconds((current) => (current >= 59 ? 7 : current + 1));
      setViewerPulse((current) => (current + 1) % 4);
    }, 2600);

    return () => window.clearInterval(interval);
  }, []);

  const viewers = product.viewers + viewerPulse;

  return (
    <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.045] shadow-card transition duration-500 hover:-translate-y-2 hover:border-neon/45 hover:shadow-glow">
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute inset-x-8 -top-20 h-28 rounded-full bg-neon/20 blur-3xl" />
      </div>
      <div className="relative h-56 overflow-hidden bg-graphite">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full border border-neon/30 bg-neon/14 px-3 py-1.5 text-xs font-black text-neon backdrop-blur">
            <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
            En vivo ahora
          </span>
          <span className="rounded-full border border-acid/30 bg-acid/10 px-3 py-1.5 text-xs font-black text-acid backdrop-blur">
            {product.urgency}
          </span>
          <span className="rounded-full border border-white/14 bg-ink/74 px-3 py-1.5 text-xs font-black text-white backdrop-blur">
            {product.condition}
          </span>
          <span className="rounded-full border border-neon/25 bg-neon/12 px-3 py-1.5 text-xs font-bold text-neon backdrop-blur">
            {product.category}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 rounded-full border border-white/12 bg-ink/74 px-3 py-1.5 text-xs font-bold text-white/82 backdrop-blur transition duration-300 group-hover:border-neon/35">
          <Users className="mr-1.5 inline h-3.5 w-3.5 text-neon" />
          {viewers} personas viendo
        </div>
      </div>

      <div className="relative p-4">
        <h3 className="text-xl font-black text-white">{product.name}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neon/20 bg-neon/10 px-2.5 py-1 text-xs font-black text-neon">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            {product.participation}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-bold text-white/62">
            <Sparkles className="h-3.5 w-3.5 text-neon" />
            Ultimo ticket hace {lastTicketSeconds}s
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-white/10 bg-ink/42 p-3 transition duration-300 group-hover:border-neon/25">
            <p className="flex items-center gap-2 text-xs font-medium text-white/52">
              <Ticket className="h-4 w-4 text-neon" />
              Ticket digital
            </p>
            <p className="mt-1 text-lg font-black text-white">
              {product.ticketPrice}
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-ink/42 p-3 transition duration-300 group-hover:border-neon/25">
            <p className="flex items-center gap-2 text-xs font-medium text-white/52">
              <Clock3 className="h-4 w-4 text-neon" />
              Tiempo
            </p>
            <CountdownTimer initialTime={product.endsIn} />
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-semibold text-white/64">
              {product.soldTickets} de {product.totalTickets} tickets vendidos
            </span>
            <span className="font-black text-neon">{progress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="animated-progress h-full rounded-full bg-gradient-to-r from-neon to-acid transition-[width] duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-white/50">
            <Flame className="h-3.5 w-3.5 text-neon" />
            Quedan {product.remainingTickets} tickets disponibles
          </p>
        </div>

        <Link
          href={`/sorteos/${product.id}`}
          className="premium-button mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-black text-ink transition duration-300 hover:bg-neon hover:shadow-glow active:scale-[0.98]"
        >
          <Tag className="h-4 w-4" />
          Participar
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
