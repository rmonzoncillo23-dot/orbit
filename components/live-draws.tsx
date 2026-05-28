import { ProductCard } from "@/components/product-card";
import type { DrawProduct } from "@/data/draws";

type LiveDrawsProps = {
  draws: DrawProduct[];
};

export function LiveDraws({ draws }: LiveDrawsProps) {
  return (
    <section id="sorteos" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-neon">
              Sorteos en vivo
            </p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Productos listos para participar
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-white/58 sm:text-base">
            Cada participación queda asociada a un ticket digital para seguir el
            avance del sorteo con claridad.
          </p>
        </div>

        {draws.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {draws.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="glass-panel mt-8 rounded-xl px-5 py-12 text-center">
            <div className="mx-auto mb-4 h-2 w-24 rounded-full bg-gradient-to-r from-neon via-acid to-cyan shadow-glow" />
            <h3 className="text-2xl font-black text-white">
              Aún no hay sorteos activos.
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/55">
              Cuando se publique un nuevo sorteo, aparecerá aquí con sus tickets
              digitales, progreso y actividad en vivo.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
