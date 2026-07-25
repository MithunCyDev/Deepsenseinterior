import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { siteConfig } from "@/lib/constants";
import { projects } from "@/lib/data/projects";
import { siteImages } from "@/lib/data/site-images";

export const metadata: Metadata = {
  title: "Projects",
  description: `Browse interior design projects by ${siteConfig.name} across Kishoreganj, Dhaka, and beyond.`,
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        title="Our Projects"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        image={siteImages.banners.projects}
      />
      <ProjectGrid projects={projects} showHeader={false} enableFilter />
      <CtaBand />
    </>
  );
}
