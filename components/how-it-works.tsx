import { Eye, Gift, MousePointer2, TicketCheck } from "lucide-react";

const steps = [
  {
    title: "Elige un producto",
    icon: MousePointer2,
  },
  {
    title: "Compra tickets",
    icon: TicketCheck,
  },
  {
    title: "Sigue el sorteo en vivo",
    icon: Eye,
  },
  {
    title: "Recibe tu premio",
    icon: Gift,
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-8 lg:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-neon">
              Cómo funciona
            </p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Una participación simple, trazable y emocionante
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative rounded-xl border border-white/10 bg-ink/54 p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-neon text-ink shadow-glow">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-sm font-black text-white/28">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-black text-white">
                    {step.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
