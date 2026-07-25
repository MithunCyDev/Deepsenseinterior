import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Welcome() {
  return (
    <section className="bg-stone">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
            alt="Bright living space with soft seating and natural light"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
            Welcome
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal md:text-4xl">
            Design with depth, not decoration alone
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Deepsense Interior is a Kishoreganj-based studio crafting
            residential and commercial spaces that respect how Bangladeshi
            families and teams actually live. We pair clear planning with warm
            materials so every room works harder and feels quieter.
          </p>
          <div className="mt-8">
            <ButtonLink href="/about" variant="ghost">
              Learn more about us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
