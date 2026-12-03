import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteSettings } from "@/data/types";

export function PartnerTiles({ site }: { site: SiteSettings }) {
  const tiles = [
    {
      title: "Find out what your home is worth",
      text: "A free, no-obligation valuation from agents who sell in your neighborhood.",
      href: "/sell/home-valuation",
      label: "Get your home value",
      image: "/images/stand-ins/community-manhasset.jpg",
      alt: "A residential street in Manhasset",
    },
    {
      title: "Down payment assistance",
      text: "Programs that can cover part of your down payment and closing costs.",
      href: site.dpaUrl,
      label: "See the programs",
      image: "/images/stand-ins/community-floral-park.jpg",
      alt: "A street of homes in Floral Park",
    },
    {
      title: "Mortgage pre-approval",
      text: "Know what you can afford before you look, through our mortgage partner.",
      href: site.mortgageUrl,
      label: "Start a pre-approval",
      image: "/images/stand-ins/band-kitchen.jpg",
      alt: "A renovated kitchen",
    },
  ];

  return (
    <section className="bg-white pt-20" aria-labelledby="partners-heading">
      <Container>
        <SectionHeading>Tools for buyers and sellers</SectionHeading>
        <p id="partners-heading" className="sr-only">
          Tools for buyers and sellers
        </p>
      </Container>
      <div className="mt-12 grid md:grid-cols-2">
        {tiles.slice(0, 2).map((t) => (
          <PartnerTile key={t.title} {...t} tall />
        ))}
      </div>
      <div className="flex justify-center bg-white">
        <div className="w-full md:w-2/3 lg:w-[960px]">
          <PartnerTile {...tiles[2]} />
        </div>
      </div>
    </section>
  );
}

function PartnerTile({
  title,
  text,
  href,
  label,
  image,
  alt,
  tall,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
  image: string;
  alt: string;
  tall?: boolean;
}) {
  return (
    <div className={`relative flex items-center justify-center ${tall ? "min-h-[340px] md:min-h-[690px]" : "min-h-[340px] md:min-h-[650px]"}`}>
      <Image src={image} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
      <div className="relative z-10 flex max-w-xl flex-col items-center px-6 text-center text-white">
        <h3 className="text-[30px] leading-none tracking-[0.04em] sm:text-[42px]">{title}</h3>
        <p className="display mt-4 text-[15px] tracking-[0.06em] sm:text-[16px]">{text}</p>
        <Button href={href} variant="outline" className="mt-8">
          {label}
        </Button>
      </div>
    </div>
  );
}
