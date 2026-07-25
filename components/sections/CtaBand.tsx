import { ButtonLink } from "@/components/ui/ButtonLink";

type CtaBandProps = {
  title?: string;
  description?: string;
};

export function CtaBand({
  title = "Ready to shape your next space?",
  description = "Book a consultation in Kishoreganj—or send plans online. We’ll respond within one business day.",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-stone-muted">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-6 py-20 text-center md:py-24">
        <h2 className="font-display text-3xl font-semibold text-charcoal md:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">{description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact">Get consultation</ButtonLink>
          <ButtonLink href="/projects" variant="ghost">
            View projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
