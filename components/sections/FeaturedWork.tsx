"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";

type FeaturedWorkProps = {
  projects: Project[];
};

export function FeaturedWork({ projects }: FeaturedWorkProps) {
  return (
    <section className="bg-stone">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
              Featured work
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal md:text-4xl">
              Recent projects with clear outcomes
            </h2>
            <p className="mt-4 text-muted">
              A sample of residential and commercial spaces we have shaped
              across Bangladesh.
            </p>
          </div>
          <ButtonLink href="/projects" variant="ghost">
            All projects
          </ButtonLink>
        </div>

        <div className="mt-14 space-y-16 md:space-y-20">
          {projects.map((project, index) => {
            const reverse = index % 2 === 1;
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className={`group relative aspect-[4/3] overflow-hidden ${
                    reverse ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </Link>
                <div className={reverse ? "md:order-1" : undefined}>
                  <p className="text-xs tracking-[0.16em] text-muted uppercase">
                    {project.category} · {project.location} · {project.year}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-charcoal md:text-3xl">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                    {project.summary}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-6 inline-flex text-sm font-medium tracking-wide text-charcoal underline decoration-border underline-offset-4 transition hover:decoration-accent"
                  >
                    View project
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
