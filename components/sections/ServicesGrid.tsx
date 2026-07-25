import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/data/services";
import { ButtonLink } from "@/components/ui/ButtonLink";

type ServicesGridProps = {
  services: Service[];
  showHeader?: boolean;
  limit?: number;
  /** Shorter homepage intro; omit for the full services page. */
  compactHeader?: boolean;
};

export function ServicesGrid({
  services,
  showHeader = true,
  limit,
  compactHeader = false,
}: ServicesGridProps) {
  const items = limit ? services.slice(0, limit) : services;

  return (
    <section className="bg-stone">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        {showHeader ? (
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
              Our services
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal md:text-4xl">
              Spaces planned with intention
            </h2>
            <p className="mt-4 text-muted">
              {compactHeader
                ? "Residential, commercial, and workplace interiors—from brief to handover."
                : "From first consultation to handover, we cover residential, commercial, and workplace interiors across Bangladesh."}
            </p>
          </div>
        ) : null}

        <div
          className={`grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ${showHeader ? "mt-14" : ""}`}
        >
          {items.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-charcoal transition group-hover:text-accent">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {service.shortDescription}
              </p>
            </Link>
          ))}
        </div>

        {showHeader && limit ? (
          <div className="mt-12 text-center">
            <ButtonLink href="/services" variant="ghost">
              All services
            </ButtonLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
