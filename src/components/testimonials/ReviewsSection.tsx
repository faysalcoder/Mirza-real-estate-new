import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Testimonial } from "@/data/types";
import { ReviewCard } from "./ReviewCard";

export function ReviewsSection({ testimonials, heading = "What our clients say" }: { testimonials: Testimonial[]; heading?: string }) {
  return (
    <section className="bg-white py-20" aria-labelledby="reviews-heading">
      <Container>
        <SectionHeading>
          <span id="reviews-heading">{heading}</span>
        </SectionHeading>
        {testimonials.length > 0 ? (
          <div className="mt-12">
            <Carousel
              ariaLabel="Client reviews"
              items={testimonials.map((t) => (
                <ReviewCard key={t.id} testimonial={t} />
              ))}
            />
          </div>
        ) : (
          <p className="display mx-auto mt-8 max-w-2xl text-center text-[18px] leading-8 tracking-[0.04em] text-ink/80">
            Our clients' reviews are being added. In the meantime, read them on Zillow and Google, or ask us for
            references from recent sales.
          </p>
        )}
        <div className="mt-12 flex justify-center">
          <Button href="/about/testimonials">Read our reviews</Button>
        </div>
      </Container>
    </section>
  );
}
