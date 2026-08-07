// PLACEHOLDER area data: representative Accra neighborhoods. Will pull from
// real listings' location data once the database exists (Stage 3+).

export type Area = {
  name: string;
  blurb: string;
  image: string;
};

const u = (id: string) => `https://images.unsplash.com/photo-${id}?w=800&q=80&auto=format&fit=crop`;

export const areas: Area[] = [
  {
    name: "East Legon",
    blurb: "Family homes and gated compounds, a short drive from the city center.",
    image: u("1568605114967-8130f3a36994"),
  },
  {
    name: "Cantonments",
    blurb: "Leafy, established, and close to embassies, schools, and the airport.",
    image: u("1583608205776-bfd35f0d9f83"),
  },
  {
    name: "Spintex",
    blurb: "Fast-growing and well-connected, popular with young families and professionals.",
    image: u("1449824913935-59a10b8d2000"),
  },
  {
    name: "Airport Residential",
    blurb: "Upscale apartments and offices, minutes from Kotoka International Airport.",
    image: u("1580977276076-ae4b8c219b8e"),
  },
  {
    name: "Osu",
    blurb: "Accra's liveliest strip, with restaurants, nightlife, and short-stay apartments nearby.",
    image: u("1600607688969-a5bfcd646154"),
  },
];
