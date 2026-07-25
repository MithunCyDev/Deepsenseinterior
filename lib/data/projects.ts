/**
 * Project media currently uses demo Unsplash URLs.
 * Later: replace `cover` / `gallery` with `/images/projects/...` paths.
 */

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Office"
  | "Restaurant";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  summary: string;
  brief: string;
  materials: string[];
  cover: string;
  gallery: string[];
  featured?: boolean;
};

export const projectCategories: Array<ProjectCategory | "All"> = [
  "All",
  "Residential",
  "Commercial",
  "Office",
  "Restaurant",
];

export const projects: Project[] = [
  {
    slug: "gulshan-apartment-retreat",
    title: "Gulshan Apartment Retreat",
    category: "Residential",
    location: "Gulshan, Dhaka",
    year: "2025",
    summary: "A soft, light-filled flat designed for a growing family.",
    brief:
      "The clients wanted a calm home that still felt welcoming for guests. We opened the living–dining axis, added deep storage along a gallery wall, and chose breathable textiles suited to Dhaka’s humidity.",
    materials: [
      "Oak veneer",
      "Limewash paint",
      "Terrazzo accents",
      "Linen textiles",
    ],
    cover:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
  },
  {
    slug: "banani-loft-living",
    title: "Banani Loft Living",
    category: "Residential",
    location: "Banani, Dhaka",
    year: "2024",
    summary: "Compact loft planning with vertical storage and warm neutrals.",
    brief:
      "A young couple needed every square foot to work harder. Mezzanine storage, a galley kitchen, and layered lighting made the loft feel twice as large.",
    materials: ["Walnut laminate", "Matte black metal", "Concrete-look tiles"],
    cover:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
  },
  {
    slug: "agrabad-showroom",
    title: "Agrabad Concept Showroom",
    category: "Commercial",
    location: "Agrabad, Chattogram",
    year: "2025",
    summary:
      "A material-led showroom that guides customers through product stories.",
    brief:
      "Circulation islands and feature lighting help visitors compare finishes while staff retain clear sightlines across the floor.",
    materials: ["Polished concrete", "Brushed brass", "Acoustic felt panels"],
    cover:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
  },
  {
    slug: "motijheel-workspace",
    title: "Motijheel Collaborative Office",
    category: "Office",
    location: "Motijheel, Dhaka",
    year: "2024",
    summary: "An open office tuned for focus zones and meeting culture.",
    brief:
      "We softened a deep floor plate with daylight corridors, phone booths, and a reception that doubles as an informal lounge for clients.",
    materials: ["Carpet tiles", "Glass partitions", "Plywood joinery"],
    cover:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
  },
  {
    slug: "dhanmondi-bistro",
    title: "Dhanmondi Evening Bistro",
    category: "Restaurant",
    location: "Dhanmondi, Dhaka",
    year: "2023",
    summary: "Intimate dining with warm timber and low ambient light.",
    brief:
      "Booth seating, acoustic ceilings, and a visible kitchen pass create energy without noise fatigue—ideal for long dinners.",
    materials: ["Reclaimed timber", "Handmade tiles", "Leather upholstery"],
    cover:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
  },
  {
    slug: "uttara-family-home",
    title: "Uttara Family Home",
    category: "Residential",
    location: "Uttara, Dhaka",
    year: "2023",
    summary: "Multi-generational living with shared and private zones.",
    brief:
      "Parents and adult children share one roof. Clear zoning, dual living areas, and a prayer niche respect daily routines while keeping a unified palette.",
    materials: ["Teak accents", "Neutral ceramics", "Sheer curtains"],
    cover:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d36708?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d36708?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "sylhet-cafe-corner",
    title: "Sylhet Café Corner",
    category: "Restaurant",
    location: "Zindabazar, Sylhet",
    year: "2024",
    summary: "A bright café designed for all-day coffee and light meals.",
    brief:
      "High stools at the window, a green material story, and easy-clean surfaces suit humid Sylhet weather and busy footfall.",
    materials: ["Microcement", "Rattan", "Planted screens"],
    cover:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "teigaon-studio-hq",
    title: "Tejgaon Studio HQ",
    category: "Office",
    location: "Tejgaon, Dhaka",
    year: "2025",
    summary: "A creative studio with workshop bay and client lounge.",
    brief:
      "Designers needed messy-making space beside polished presentation areas. Sliding screens and robust flooring keep both modes productive.",
    materials: ["Exposed brick", "Steel shelving", "Resilient flooring"],
    cover:
      "https://images.unsplash.com/photo-1497215728101-856002f2d2b4?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497215728101-856002f2d2b4?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=80",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectsByCategory(
  category: ProjectCategory | "All",
): Project[] {
  if (category === "All") {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}
