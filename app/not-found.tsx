import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-charcoal text-white">
      <div className="mx-auto max-w-6xl px-6 py-32 text-center">
        <p className="text-xs tracking-[0.2em] text-accent uppercase">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-white/65">
          The room you are looking for does not exist—or the link may have
          moved.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Back home</ButtonLink>
          <ButtonLink href="/projects" variant="outlineLight">
            Browse projects
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
