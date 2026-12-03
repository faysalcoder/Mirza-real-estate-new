import { Star } from "lucide-react";
import type { Testimonial } from "@/data/types";

const serviceLabel: Record<string, string> = {
  bought: "Helped me buy a home",
  sold: "Listed and sold a home",
  "bought-and-sold": "Helped me buy and sell",
  consulted: "Consulted me on buying or selling",
};

const sourceLabel: Record<string, string> = {
  zillow: "Zillow",
  google: "Google",
  facebook: "Facebook",
  direct: "the Mirza team",
};

export function Stars({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-accent" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${size} ${i < rating ? "fill-current" : "opacity-30"}`} aria-hidden="true" />
      ))}
    </span>
  );
}

export function ReviewCard({ testimonial, full }: { testimonial: Testimonial; full?: boolean }) {
  const quote = full || testimonial.quote.length <= 260 ? testimonial.quote : `${testimonial.quote.slice(0, 257).trimEnd()}...`;
  return (
    <article className="flex h-full flex-col bg-white p-6 text-center shadow-card">
      <h3 className="text-[20px] tracking-[0.04em] text-primary">{serviceLabel[testimonial.serviceType]}</h3>
      <div className="mt-2">
        <Stars rating={testimonial.rating} />
      </div>
      <p className="display mt-1 text-[14px] tracking-[0.06em]">Rating: {testimonial.rating}/5</p>
      <dl className="display mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-left text-[11px] tracking-[0.06em] text-ink/70">
        {["Local knowledge", "Process expertise", "Responsiveness", "Negotiating skills"].map((k) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>
              <Stars rating={testimonial.rating} size="h-3 w-3" />
            </dd>
          </div>
        ))}
      </dl>
      <blockquote className="mt-4 flex-1 font-body text-[15px] leading-7 text-ink/85">{quote}</blockquote>
      <p className="display mt-4 text-[14px] tracking-[0.06em]">- {testimonial.clientName}</p>
      {testimonial.sourceUrl ? (
        <a href={testimonial.sourceUrl} className="display mt-2 text-[12px] tracking-[0.06em] text-primary underline underline-offset-4" target="_blank" rel="noopener noreferrer">
          Read full review on {sourceLabel[testimonial.source]}
        </a>
      ) : (
        <p className="display mt-2 text-[12px] tracking-[0.06em] text-ink/60">Shared with {sourceLabel[testimonial.source]}</p>
      )}
    </article>
  );
}
