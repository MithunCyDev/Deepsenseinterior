import Link from "next/link";

type PageBannerProps = {
  title: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  image: string;
};

export function PageBanner({ title, breadcrumbs, image }: PageBannerProps) {
  return (
    <section className="relative flex min-h-[42vh] items-end overflow-hidden bg-charcoal md:min-h-[48vh]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-charcoal/55" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-32 md:pb-16">
        <h1 className="font-display text-4xl font-semibold uppercase tracking-[0.08em] text-white md:text-5xl">
          {title}
        </h1>
        <nav aria-label="Breadcrumb" className="mt-4">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/80">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                  {index > 0 ? <span aria-hidden>/</span> : null}
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href} className="transition hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isLast ? "text-white" : undefined}>
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
}
