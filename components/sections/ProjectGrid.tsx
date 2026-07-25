"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  type Project,
  type ProjectCategory,
  projectCategories,
} from "@/lib/data/projects";

type ProjectGridProps = {
  projects: Project[];
  showHeader?: boolean;
  enableFilter?: boolean;
};

export function ProjectGrid({
  projects,
  showHeader = true,
  enableFilter = true,
}: ProjectGridProps) {
  const [active, setActive] = useState<ProjectCategory | "All">("All");

  const filtered = useMemo(() => {
    if (!enableFilter || active === "All") {
      return projects;
    }
    return projects.filter((project) => project.category === active);
  }, [active, enableFilter, projects]);

  return (
    <section className="bg-stone">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        {showHeader ? (
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
                Our projects
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal md:text-4xl">
                Recent work across Bangladesh
              </h2>
            </div>
            {enableFilter ? (
              <div className="flex flex-wrap gap-2">
                {projectCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActive(category)}
                    className={`px-4 py-2 text-xs tracking-[0.12em] uppercase transition ${
                      active === category
                        ? "bg-charcoal text-white"
                        : "border border-border text-muted hover:border-charcoal hover:text-charcoal"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : enableFilter ? (
          <div className="mb-10 flex flex-wrap gap-2">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={`px-4 py-2 text-xs tracking-[0.12em] uppercase transition ${
                  active === category
                    ? "bg-charcoal text-white"
                    : "border border-border text-muted hover:border-charcoal hover:text-charcoal"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        ) : null}

        <div className={`grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ${showHeader ? "mt-12" : ""}`}>
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.cover}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 transition duration-500 group-hover:bg-charcoal/35" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs tracking-[0.16em] text-white/80 uppercase">
                    {project.category}
                  </p>
                  <p className="mt-1 font-display text-lg text-white">{project.title}</p>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-lg font-semibold text-charcoal">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {project.location} · {project.year}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
