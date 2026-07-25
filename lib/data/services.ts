export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  scope: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "residential-interior",
    title: "Residential Interior",
    shortDescription:
      "Warm, practical homes tailored to Bangladeshi family life and climate.",
    description:
      "From apartments in Banani to duplexes in Chattogram, we design living spaces that feel personal, breathable, and easy to maintain—balancing aesthetics with storage, natural light, and everyday comfort.",
    scope: [
      "Space planning & furniture layouts",
      "Material & finish selection",
      "Custom millwork & storage",
      "Lighting & soft furnishings",
    ],
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern living room with warm wood and soft seating",
  },
  {
    slug: "commercial-interior",
    title: "Commercial Interior",
    shortDescription:
      "Retail and hospitality spaces that attract guests and support operations.",
    description:
      "We craft restaurants, cafés, and showrooms that tell your brand story while staying durable under daily use—circulation, acoustics, and lighting included.",
    scope: [
      "Brand-aligned spatial concept",
      "Customer flow & zoning",
      "Durable finishes for high traffic",
      "Signage & feature walls",
    ],
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Bright commercial interior with open seating",
  },
  {
    slug: "office-design",
    title: "Office Design",
    shortDescription:
      "Productive workplaces that feel calm, collaborative, and local.",
    description:
      "Open plans, meeting pods, and focused work zones designed for Dhaka offices—improving morale without wasting square footage.",
    scope: [
      "Workstation & meeting room planning",
      "Acoustic & lighting strategy",
      "Breakout & reception design",
      "Brand identity in finishes",
    ],
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Contemporary office with natural light",
  },
  {
    slug: "kitchen-bath",
    title: "Kitchen & Bath",
    shortDescription:
      "Hardworking wet areas with smart storage and moisture-ready materials.",
    description:
      "Kitchens and bathrooms redesigned for cooking culture, water pressure realities, and easy cleaning—without sacrificing a refined look.",
    scope: [
      "Ergonomic kitchen layouts",
      "Waterproofing-aware finishes",
      "Vanity & cabinet detailing",
      "Fixture & accessory selection",
    ],
    image:
      "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Modern kitchen with island and pendant lights",
  },
  {
    slug: "renovation",
    title: "Renovation & Remodeling",
    shortDescription:
      "Refresh existing spaces with phased work that minimizes disruption.",
    description:
      "Whether you are upgrading a flat before moving in or renewing a shopfront, we manage design and coordination so renovation feels controlled, not chaotic.",
    scope: [
      "Existing condition assessment",
      "Phased renovation planning",
      "Contractor coordination support",
      "Before–after styling",
    ],
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Renovated apartment interior with open kitchen",
  },
  {
    slug: "3d-visualization",
    title: "3D Visualization",
    shortDescription:
      "Photoreal visuals so you can approve the look before construction starts.",
    description:
      "Walk through your future home or office in 3D—materials, lighting, and furniture—so decisions are confident and change orders stay low.",
    scope: [
      "3D modeling from drawings",
      "Material & lighting studies",
      "Presentation boards",
      "Revision rounds before build",
    ],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Architectural interior visualization of living space",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
