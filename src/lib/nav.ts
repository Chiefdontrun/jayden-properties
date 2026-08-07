export const WHATSAPP_URL = "https://wa.me/233204021636";

export type NavLink = {
  label: string;
  href: string;
};

// Primary header nav — kept short on purpose. The drawer below carries the
// full site map, including a few sections that don't fit here.
export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Buy", href: "/buy" },
  { label: "Rent", href: "/rent" },
  { label: "Land", href: "/land" },
  { label: "Short Stays", href: "/short-stays" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Full drawer list — a superset of primaryNav, used by both the mobile
// hamburger and the desktop "open full menu" trigger.
export const drawerNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Property Rentals", href: "/rent" },
  { label: "Property Sales", href: "/buy" },
  { label: "Land Sales", href: "/land" },
  { label: "Airbnb / Short Stays", href: "/short-stays" },
  { label: "Property Management", href: "/property-management" },
  { label: "Property Development", href: "/property-development" },
  { label: "Commercial Properties", href: "/commercial" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];
