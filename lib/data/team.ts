export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Ayesha Rahman",
    role: "Principal Designer",
    bio: "Leads concept and client relationships with a focus on calm, climate-aware interiors.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Rafiul Hasan",
    role: "Project Architect",
    bio: "Turns concepts into buildable details and coordinates with contractors across Dhaka.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Nadia Chowdhury",
    role: "Interior Stylist",
    bio: "Curates furniture, textiles, and art that make finished rooms feel lived-in from day one.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Imran Kabir",
    role: "3D Visualization Lead",
    bio: "Builds photoreal walkthroughs so clients can approve materials and lighting with confidence.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
  },
];

export const values = [
  {
    title: "Listen first",
    description:
      "Every project starts with how you live—routines, guests, storage needs, and budget reality.",
  },
  {
    title: "Design for climate",
    description:
      "Materials and layouts respect Bangladesh’s heat, humidity, and monsoon light patterns.",
  },
  {
    title: "Build with clarity",
    description:
      "Drawings, schedules, and site notes keep craftsmen aligned and surprises rare.",
  },
] as const;
