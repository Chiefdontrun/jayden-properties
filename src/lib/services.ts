export type Service = {
  title: string;
  description: string;
  icon: "home" | "key" | "map" | "bed" | "clipboard" | "hard-hat";
  href: string;
};

export const services: Service[] = [
  {
    title: "Property Sales",
    description:
      "From first viewing to signed papers, we walk buyers and sellers through every step of an Accra property sale.",
    icon: "home",
    href: "/buy",
  },
  {
    title: "Property Rentals",
    description:
      "We match tenants with homes that fit their budget, and help landlords find tenants they can trust.",
    icon: "key",
    href: "/rent",
  },
  {
    title: "Land Sales",
    description:
      "We verify title and documentation on every plot we list, so you're not buying blind.",
    icon: "map",
    href: "/land",
  },
  {
    title: "Short Stays",
    description:
      "Furnished apartments for business trips and holidays, ready whenever you land.",
    icon: "bed",
    href: "/short-stays",
  },
  {
    title: "Property Management",
    description:
      "We handle tenants, maintenance, and rent collection, so your property earns without becoming a second job.",
    icon: "clipboard",
    href: "/property-management",
  },
  {
    title: "Property Development",
    description:
      "From land acquisition to a finished build, we manage development projects for clients across Accra.",
    icon: "hard-hat",
    href: "/property-development",
  },
];
