import { siteConfig, trustSignals } from "@/lib/constants";

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-stone-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <p className="max-w-xs text-sm leading-relaxed text-muted">
          Interior studio based in {siteConfig.address.line2.split(",")[0]},
          serving homes and workplaces across Bangladesh.
        </p>
        <ul className="grid grid-cols-2 gap-x-10 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-12">
          {trustSignals.map((signal) => {
            const content = (
              <>
                <span className="font-display text-base font-semibold text-charcoal">
                  {signal.label}
                </span>
                <span className="mt-0.5 block text-xs tracking-wide text-muted uppercase">
                  {signal.detail}
                </span>
              </>
            );

            return (
              <li key={signal.label}>
                {"href" in signal && signal.href ? (
                  <a
                    href={signal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition hover:text-accent"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
