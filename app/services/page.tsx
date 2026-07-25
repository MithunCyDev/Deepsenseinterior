import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { siteConfig } from "@/lib/constants";
import { services } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore interior design services from ${siteConfig.name}—residential, commercial, office, renovation, and 3D visualization.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
      />
      <ServicesGrid services={services} showHeader={false} />
      <CtaBand
        title="Not sure which service you need?"
        description="Tell us about your space—we’ll recommend the right package for your timeline and budget."
      />
    </>
  );
}
