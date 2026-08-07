// PLACEHOLDER testimonials: illustrative examples, not real client quotes,
// until Stage 3+ replaces these with genuine client feedback.

export type Testimonial = {
  name: string;
  context: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Ama K.",
    context: "Rented an apartment in Osu",
    quote:
      "I was moving from Kumasi and didn't know Accra well. Jayden's team sent me options that actually matched what I asked for, and I moved in within two weeks.",
  },
  {
    name: "Kwabena T.",
    context: "Bought land in Kwabenya",
    quote:
      "They checked the documents on three plots before I picked one, and told me when a deal didn't look right. That's rare, and it's why I'd go back to them.",
  },
  {
    name: "Linda A.",
    context: "Landlord, Property Management client",
    quote:
      "I live abroad and needed someone I could trust with my property. They deal with tenants and repairs, and I just get a report each month.",
  },
  {
    name: "Yaw B.",
    context: "Booked a short stay in East Legon",
    quote:
      "Came in for a work trip and needed a place fast. The apartment matched the photos, and check-in was simple.",
  },
];
