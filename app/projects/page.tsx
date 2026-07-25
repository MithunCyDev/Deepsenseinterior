import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { siteConfig } from "@/lib/constants";
import { projects } from "@/lib/data/projects";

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
        image="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=2000&q=80"
      />
      <ProjectGrid projects={projects} showHeader={false} enableFilter />
      <CtaBand />
    </>
  );
}
