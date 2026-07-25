export const siteConfig = {
  name: "Deepsense Interior Firm",
  shortName: "Deepsense",
  tagline: "Thoughtful interiors for modern Bangladeshi living",
  description:
    "Deepsense Interior is a Kishoreganj-based interior design firm creating calm, functional spaces for homes and workplaces across Bangladesh.",
  url: "https://deepsenseinterior.com",
  email: "deepsenseinterior@gmail.com",
  phone: "+880 1671-091030",
  phoneHref: "tel:+8801671091030",
  whatsapp: "https://wa.me/8801671091030",
  address: {
    line1: "Pourosova mur, College Road",
    line2: "Kishoreganj Sadar, 2300",
  },
  hours: "Sat–Thu · 10:00 AM – 7:00 PM",
  serviceAreas: ["Kishoreganj", "Dhaka", "Mymensingh"],
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61575268727320",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We listen to how you live and work, visit the space, and align on budget, timeline, and style.",
  },
  {
    step: "02",
    title: "Concept",
    description:
      "Mood boards, layouts, and material palettes turn your brief into a clear design direction.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Detailed drawings, 3D visuals, and vendor coordination prepare the project for build.",
  },
  {
    step: "04",
    title: "Delivery",
    description:
      "On-site supervision and styling ensure the finished interior matches the approved vision.",
  },
] as const;

export const stats = [
  { value: "120+", label: "Projects delivered" },
  { value: "8", label: "Years of practice" },
  { value: "95+", label: "Happy clients" },
  { value: "3", label: "Cities served" },
] as const;

/** Calm credibility line for the homepage — not a flashy stat dashboard. */
export const trustSignals = [
  { label: "8 years", detail: "of practice" },
  { label: "120+", detail: "projects delivered" },
  { label: "Kishoreganj", detail: "studio base" },
  { label: "WhatsApp", detail: "free consult", href: siteConfig.whatsapp },
] as const;
