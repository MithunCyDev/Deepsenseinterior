import { processSteps } from "@/lib/constants";

export function Process() {
  return (
    <section className="bg-charcoal text-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
            Working process
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
            A clear path from brief to beautiful rooms
          </h2>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div key={step.step} className="border-t border-white/15 pt-6">
              <p className="font-display text-sm tracking-[0.2em] text-accent">
                {step.step}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
