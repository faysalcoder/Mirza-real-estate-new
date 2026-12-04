import { ReviewsSection } from "@/components/testimonials/ReviewsSection";
import { getTestimonials } from "@/data";

/** Approved reviews (optionally one agent's), with the reviews section's own empty state. */
export async function TestimonialsBlock({ heading, agentSlug }: { heading: string; agentSlug?: string }) {
  const testimonials = await getTestimonials({ approved: true, agentSlug });
  return <ReviewsSection testimonials={testimonials} heading={heading} />;
}
