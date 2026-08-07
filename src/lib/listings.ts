// PLACEHOLDER listing data: sample properties standing in for real,
// database-backed listings until Stage 3 wires up the admin dashboard.
// Photos are stock Unsplash images, not actual Jayden Properties listings.

export type ListingCategory = "sale" | "rent" | "land" | "short-stay" | "commercial";

export type Listing = {
  id: string;
  title: string;
  category: ListingCategory;
  location: string;
  price: string;
  image: string;
  beds?: number;
  baths?: number;
  sizeSqm?: number;
  badge: string;
};

const u = (id: string) => `https://images.unsplash.com/photo-${id}?w=1200&q=80&auto=format&fit=crop`;

export const listings: Listing[] = [
  // Sale
  {
    id: "sale-1",
    title: "Modern 4-Bedroom House",
    category: "sale",
    location: "East Legon, Accra",
    price: "GHS 2,800,000",
    image: u("1568605114967-8130f3a36994"),
    beds: 4,
    baths: 4,
    badge: "For Sale",
  },
  {
    id: "sale-2",
    title: "Contemporary Family Home",
    category: "sale",
    location: "Cantonments, Accra",
    price: "GHS 3,500,000",
    image: u("1583608205776-bfd35f0d9f83"),
    beds: 5,
    baths: 5,
    badge: "For Sale",
  },
  {
    id: "sale-3",
    title: "Executive Villa with Pool",
    category: "sale",
    location: "Airport Residential, Accra",
    price: "GHS 4,200,000",
    image: u("1580587771525-78b9dba3b914"),
    beds: 5,
    baths: 6,
    badge: "For Sale",
  },
  {
    id: "sale-4",
    title: "Minimalist 3-Bedroom House",
    category: "sale",
    location: "Dzorwulu, Accra",
    price: "GHS 1,950,000",
    image: u("1523217582562-09d0def993a6"),
    beds: 3,
    baths: 3,
    badge: "For Sale",
  },
  {
    id: "sale-5",
    title: "Riverside 4-Bedroom Home",
    category: "sale",
    location: "Trasacco Valley, Accra",
    price: "GHS 3,100,000",
    image: u("1600607688969-a5bfcd646154"),
    beds: 4,
    baths: 5,
    badge: "For Sale",
  },

  // Rent
  {
    id: "rent-1",
    title: "Furnished 2-Bedroom Apartment",
    category: "rent",
    location: "Osu, Accra",
    price: "GHS 6,500 / month",
    image: u("1493809842364-78817add7ffb"),
    beds: 2,
    baths: 2,
    badge: "For Rent",
  },
  {
    id: "rent-2",
    title: "Cozy 1-Bedroom Flat",
    category: "rent",
    location: "Labone, Accra",
    price: "GHS 3,800 / month",
    image: u("1502672023488-70e25813eb80"),
    beds: 1,
    baths: 1,
    badge: "For Rent",
  },
  {
    id: "rent-3",
    title: "Spacious 3-Bedroom Apartment",
    category: "rent",
    location: "East Legon, Accra",
    price: "GHS 9,000 / month",
    image: u("1522708323590-d24dbb6b0267"),
    beds: 3,
    baths: 3,
    badge: "For Rent",
  },
  {
    id: "rent-4",
    title: "Modern Studio Apartment",
    category: "rent",
    location: "Cantonments, Accra",
    price: "GHS 4,200 / month",
    image: u("1554995207-c18c203602cb"),
    beds: 1,
    baths: 1,
    badge: "For Rent",
  },
  {
    id: "rent-5",
    title: "Family 4-Bedroom Townhouse",
    category: "rent",
    location: "Spintex, Accra",
    price: "GHS 8,500 / month",
    image: u("1560448204-e02f11c3d0e2"),
    beds: 4,
    baths: 4,
    badge: "For Rent",
  },
  {
    id: "rent-6",
    title: "Executive 2-Bedroom Apartment",
    category: "rent",
    location: "Airport Residential, Accra",
    price: "GHS 7,200 / month",
    image: u("1600210492486-724fe5c67fb0"),
    beds: 2,
    baths: 2,
    badge: "For Rent",
  },

  // Land
  {
    id: "land-1",
    title: "Registered Land Parcel",
    category: "land",
    location: "Oyarifa, Accra",
    price: "GHS 180,000",
    image: u("1500382017468-9049fed747ef"),
    sizeSqm: 743,
    badge: "Land",
  },
  {
    id: "land-2",
    title: "Prime Residential Plot",
    category: "land",
    location: "Kwabenya, Accra",
    price: "GHS 220,000",
    image: u("1500932334442-8761ee4810a7"),
    sizeSqm: 929,
    badge: "Land",
  },
  {
    id: "land-3",
    title: "Residential Land Parcel",
    category: "land",
    location: "Ningo Prampram, Accra",
    price: "GHS 95,000",
    image: u("1500382017468-9049fed747ef"),
    sizeSqm: 557,
    badge: "Land",
  },
  {
    id: "land-4",
    title: "Commercial-Zoned Plot",
    category: "land",
    location: "Tema, Accra",
    price: "GHS 350,000",
    image: u("1500932334442-8761ee4810a7"),
    sizeSqm: 1337,
    badge: "Land",
  },

  // Short stay
  {
    id: "short-1",
    title: "Chic Loft near Osu",
    category: "short-stay",
    location: "Osu, Accra",
    price: "GHS 450 / night",
    image: u("1497366811353-6870744d04b2"),
    beds: 1,
    baths: 1,
    badge: "Short Stay",
  },
  {
    id: "short-2",
    title: "Airport-Close Studio",
    category: "short-stay",
    location: "Airport Residential, Accra",
    price: "GHS 380 / night",
    image: u("1512918728675-ed5a9ecdebfd"),
    beds: 1,
    baths: 1,
    badge: "Short Stay",
  },
  {
    id: "short-3",
    title: "Bright 2-Bedroom Getaway",
    category: "short-stay",
    location: "East Legon, Accra",
    price: "GHS 650 / night",
    image: u("1524758631624-e2822e304c36"),
    beds: 2,
    baths: 2,
    badge: "Short Stay",
  },
  {
    id: "short-4",
    title: "Garden Retreat",
    category: "short-stay",
    location: "Labone, Accra",
    price: "GHS 500 / night",
    image: u("1615874959474-d609969a20ed"),
    beds: 1,
    baths: 1,
    badge: "Short Stay",
  },
  {
    id: "short-5",
    title: "Poolside Escape",
    category: "short-stay",
    location: "Airport Residential, Accra",
    price: "GHS 900 / night",
    image: u("1544427920-c49ccfb85579"),
    beds: 2,
    baths: 2,
    badge: "Short Stay",
  },

  // Commercial
  {
    id: "commercial-1",
    title: "Open-Plan Office Suite",
    category: "commercial",
    location: "Ridge, Accra",
    price: "GHS 12,000 / month",
    image: u("1497366216548-37526070297c"),
    sizeSqm: 250,
    badge: "Commercial",
  },
  {
    id: "commercial-2",
    title: "Retail Storefront",
    category: "commercial",
    location: "Osu Oxford Street, Accra",
    price: "GHS 15,000 / month",
    image: u("1600047509807-ba8f99d2cdde"),
    sizeSqm: 150,
    badge: "Commercial",
  },
  {
    id: "commercial-3",
    title: "Corporate Office Floor",
    category: "commercial",
    location: "Airport City, Accra",
    price: "GHS 28,000 / month",
    image: u("1486406146926-c627a92ad1ab"),
    sizeSqm: 600,
    badge: "Commercial",
  },
];

export const featuredListingId = "sale-3";

export function listingsByCategory(category: ListingCategory, limit?: number) {
  const filtered = listings.filter((l) => l.category === category);
  return limit ? filtered.slice(0, limit) : filtered;
}
