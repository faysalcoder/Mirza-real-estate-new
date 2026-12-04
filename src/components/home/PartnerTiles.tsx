import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Homepage } from "@/data/types";

export function PartnerTiles({ tools }: { tools: Homepage["tools"] }) {
  const tiles = tools.tiles.map((t) => ({ ...t, image: t.image.src, alt: t.image.alt }));
  return (
    <section className="bg-white pt-20" aria-labelledby="partners-heading">
      <Container>
        <SectionHeading>{tools.heading}</SectionHeading>
        <p id="partners-heading" className="sr-only">
          {tools.heading}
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
