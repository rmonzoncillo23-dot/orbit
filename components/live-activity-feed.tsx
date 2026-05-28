"use client";

import { Activity, CircleDot, ShoppingBag, Sparkles, Trophy } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { liveActivities } from "@/data/draws";

export function LiveActivityFeed() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(liveActivities.length - 1);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => {
        setPreviousIndex(current);
        return (current + 1) % liveActivities.length;
      });
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  const visibleItems = useMemo(
    () => [liveActivities[activeIndex], liveActivities[previousIndex]],
    [activeIndex, previousIndex],
  );

  return (
    <section className="px-4 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="glass-panel relative overflow-hidden rounded-xl px-4 py-4 sm:px-5">
          <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-neon via-acid to-cyan" />
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="relative grid h-11 w-11 place-items-center rounded-lg bg-neon/12 text-neon">
                <Activity className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-neon shadow-glow" />
              </div>
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-neon">
                  <CircleDot className="h-3.5 w-3.5 animate-pulse" />
                  Actividad en vivo
                </p>
                <div className="relative mt-1 h-7 overflow-hidden">
                  <p
                    key={visibleItems[0]}
                    className="animate-feedIn text-base font-black text-white sm:text-lg"
                  >
                    {visibleItems[0]}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold text-white/62">
              <Sparkles className="h-4 w-4 text-neon" />
              Actualizado cada pocos segundos
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-ink/38 px-3 py-3 transition duration-300 hover:border-neon/25">
              <p className="flex items-center gap-2 text-xs font-bold text-white/46">
                <ShoppingBag className="h-4 w-4 text-neon" />
                Compra reciente
              </p>
              <p className="mt-1 text-sm font-black text-white">
                Valentina compro ticket #108
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-ink/38 px-3 py-3 transition duration-300 hover:border-neon/25">
              <p className="flex items-center gap-2 text-xs font-bold text-white/46">
                <Trophy className="h-4 w-4 text-neon" />
                Ganador reciente
              </p>
              <p className="mt-1 text-sm font-black text-white">
                Camila gano un iPhone
              </p>
            </div>
            <div className="rounded-lg border border-neon/20 bg-neon/10 px-3 py-3 transition duration-300 hover:bg-neon/14 sm:col-span-2 lg:col-span-1">
              <p className="flex items-center gap-2 text-xs font-bold text-neon">
                <CircleDot className="h-4 w-4 animate-pulse" />
                Realtime
              </p>
              <p className="mt-1 text-sm font-black text-white">
                Alta participacion en sorteos activos
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
