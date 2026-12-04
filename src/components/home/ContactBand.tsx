import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Image as Img } from "@/data/types";

export function ContactBand({
  heading = "Get in touch with us",
  text = "Call us today for a consultation to sell or a private showing.",
  label = "Contact us",
  href = "/contact",
  image = { src: "/images/stand-ins/band-living.jpg", alt: "", width: 1800, height: 1200 },
}: {
  heading?: string;
  text?: string;
  label?: string;
  href?: string;
  image?: Img;
}) {
  return (
    <section className="relative py-24" aria-labelledby="contact-band-heading">
      <Image src={image.src} alt="" fill sizes="100vw" className="object-cover" aria-hidden="true" />
      <div className="absolute inset-0 bg-primary/80" aria-hidden="true" />
      <Container className="relative z-10 text-center text-white">
        <h2 id="contact-band-heading" className="text-[34px] tracking-[0.04em] sm:text-[42px]">
          {heading}
        </h2>
        <p className="display mt-3 text-[18px] tracking-[0.05em] sm:text-[20px]">{text}</p>
        <div className="mt-8 flex justify-center">
          <Button href={href} variant="accent" size="lg">
            {label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
