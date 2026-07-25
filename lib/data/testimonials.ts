export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  project?: string;
};

/**
 * Placeholder client quotes until real testimonials are collected.
 * Swap copy here — no layout changes needed.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "They listened to how our family actually lives. The flat feels calmer, and every storage detail earns its place.",
    name: "Nadia Rahman",
    role: "Homeowner",
    project: "Gulshan Apartment Retreat",
  },
  {
    quote:
      "Clear drawings, honest budgets, and a site team that showed up. Our showroom opened on time and still looks sharp.",
    name: "Farhan Ahmed",
    role: "Retail founder",
    project: "Agrabad Concept Showroom",
  },
  {
    quote:
      "The office finally has quiet zones and a reception that impresses clients. Staff settled in within a week.",
    name: "Sabrina Chowdhury",
    role: "Operations lead",
    project: "Motijheel Collaborative Office",
  },
];
