import { CtaBand } from "@/components/sections/CtaBand";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Welcome } from "@/components/sections/Welcome";
import { getFeaturedProjects } from "@/lib/data/projects";
import { services } from "@/lib/data/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <TrustStrip />
      <FeaturedWork projects={getFeaturedProjects()} />
      <ServicesGrid services={services} limit={6} compactHeader />
      <Process />
      <Testimonials />
      <CtaBand />
    </>
  );
}
