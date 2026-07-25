import { stats } from "@/lib/constants";

export function Stats() {
  return (
    <section className="border-y border-border bg-stone-muted">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center md:text-left">
            <p className="font-display text-3xl font-semibold text-charcoal md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm tracking-wide text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
