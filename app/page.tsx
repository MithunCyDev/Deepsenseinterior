import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Stats } from "@/components/sections/Stats";
import { Welcome } from "@/components/sections/Welcome";
import { getFeaturedProjects } from "@/lib/data/projects";
import { services } from "@/lib/data/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <Stats />
      <ServicesGrid services={services} limit={6} />
      <Process />
      <ProjectGrid projects={getFeaturedProjects()} />
      <CtaBand />
    </>
  );
}
