import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/layout/PageBanner";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getProjectBySlug, projects } from "@/lib/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const more = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <PageBanner
        title={project.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
        image={project.cover}
      />

      <section className="bg-stone">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="text-sm tracking-[0.14em] text-accent uppercase">
              {project.category}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
              Project brief
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              {project.brief}
            </p>

            <h3 className="mt-10 font-display text-xl font-semibold text-charcoal">
              Materials
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.materials.map((material) => (
                <li
                  key={material}
                  className="border border-border px-3 py-1.5 text-sm text-muted"
                >
                  {material}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit border border-border bg-white p-6">
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="tracking-[0.12em] text-muted uppercase">
                  Location
                </dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {project.location}
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.12em] text-muted uppercase">Year</dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {project.year}
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.12em] text-muted uppercase">
                  Category
                </dt>
                <dd className="mt-1 font-medium text-charcoal">
                  {project.category}
                </dd>
              </div>
            </dl>
            <div className="mt-8">
              <ButtonLink href="/contact" className="w-full">
                Start a similar project
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-stone-muted">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-2xl font-semibold text-charcoal">
            Gallery
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <div
                key={image}
                className={`relative overflow-hidden ${index === 0 ? "md:col-span-2 aspect-[21/9]" : "aspect-[4/3]"}`}
              >
                <Image
                  src={image}
                  alt={`${project.title} gallery ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 80vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-2xl font-semibold text-charcoal">
            More projects
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {more.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.cover}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="text-sm text-muted">{item.location}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
