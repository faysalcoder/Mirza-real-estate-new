import type { Testimonial } from "@/data/types";

// Sample reviews for development only. None is approved: the public site renders
// only `approved: true` items, which the client adds from their Zillow and Google reviews.
export const testimonials: Testimonial[] = [
  {
    id: "sample-1",
    clientName: "Sample review (development only)",
    quote:
      "This is a placeholder review used while the site is being built. Real client reviews are added from the dashboard once the client approves them.",
    rating: 5,
    source: "direct",
    serviceType: "sold",
    agentSlug: "nazneen-mirza",
    date: "2026-01-01",
    featured: false,
    approved: false,
  },
  {
    id: "sample-2",
    clientName: "Sample review (development only)",
    quote:
      "A second placeholder review so the reviews layout can be checked with more than one card. It never appears on the public site.",
    rating: 5,
    source: "direct",
    serviceType: "bought",
    agentSlug: "mamun-mirza",
    date: "2026-01-02",
    featured: false,
    approved: false,
  },
];
