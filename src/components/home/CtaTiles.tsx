import { Home, Search, Star } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const tiles = [
  {
    icon: Search,
    title: "Search homes for sale",
    text: "Our listings are updated as they hit the market, so you see new homes before the crowd.",
    href: "/listings",
    label: "Search homes now",
  },
  {
    icon: Home,
    title: "What's your home worth?",
    text: "Get a free valuation from the agents who sell in your neighborhood.",
    href: "/sell/home-valuation",
    label: "Find out how",
  },
  {
    icon: Star,
    title: "Why list with us?",
    text: "Find out what sets our marketing, service and negotiation apart.",
    href: "/sell/why-list-with-us",
    label: "Read more about us",
  },
];

export function CtaTiles() {
  return (
    <section className="relative py-20" aria-label="Next steps">
      <Image
        src="/images/stand-ins/band-kitchen.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
      <Container className="relative z-10">
        <div className="grid gap-16 md:grid-cols-3 md:gap-4 lg:grid-cols-[repeat(3,360px)] lg:justify-center lg:gap-3">
          {tiles.map(({ icon: Icon, title, text, href, label }) => (
            <div key={title} data-cta-tile className="relative mt-14 flex flex-col bg-white/90 pt-20 text-center shadow-card lg:h-[420px]">
              <span className="absolute -top-[60px] left-1/2 flex h-[120px] w-[120px] -translate-x-1/2 items-center justify-center rounded-full bg-primary text-accent">
                <Icon className="h-12 w-12" aria-hidden="true" />
              </span>
              <h3 className="px-6 text-[26px] leading-tight tracking-[0.04em] text-primary">{title}</h3>
              <p className="display mt-4 flex-1 px-6 text-[15px] leading-6 tracking-[0.05em] text-ink/80">{text}</p>
              <Button href={href} block className="mt-8">
                {label}
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
