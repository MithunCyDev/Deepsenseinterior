import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/layout/PageBanner";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { processSteps } from "@/lib/constants";
import { getFeaturedProjects } from "@/lib/data/projects";
import { getServiceBySlug, services } from "@/lib/data/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service" };
  }
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const related = getFeaturedProjects().slice(0, 3);

  return (
    <>
      <PageBanner
        title={service.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        image={service.image}
      />

      <section className="bg-stone">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_0.8fr] md:py-28">
          <div>
            <h2 className="font-display text-3xl font-semibold text-charcoal">Overview</h2>
            <p className="mt-5 text-base leading-relaxed text-muted">{service.description}</p>

            <h3 className="mt-10 font-display text-xl font-semibold text-charcoal">
              What’s included
            </h3>
            <ul className="mt-4 space-y-3">
              {service.scope.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[420px]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-stone-muted">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-2xl font-semibold text-charcoal">How we work</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.step}>
                <p className="text-sm tracking-[0.16em] text-accent">{step.step}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              Related projects
            </h2>
            <Link href="/projects" className="text-sm text-accent hover:text-accent-hover">
              View all
            </Link>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {related.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                  {project.title}
                </h3>
                <p className="text-sm text-muted">{project.location}</p>
              </Link>
            ))}
          </div>
          <div className="mt-12">
            <ButtonLink href="/contact">Discuss this service</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
