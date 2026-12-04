import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { Homepage } from "@/data/types";
import { HeroSearch } from "./HeroSearch";

export function Hero({ hero }: { hero: Homepage["hero"] }) {
  return (
    <>
      <section
        id="hero"
        className="relative flex min-h-svh items-center justify-center md:min-h-[760px] lg:min-h-[860px]"
      >
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
        <Container className="relative z-10 flex flex-col items-center pt-24 text-center text-white">
          <h1 className="text-[32px] leading-none tracking-[0.04em] sm:text-[48px]">{hero.title}</h1>
          <p className="display mt-4 max-w-4xl text-[22px] leading-snug tracking-[0.04em] sm:text-[25px]">
            {hero.subtitle}
          </p>
          <div className="mt-12 hidden w-full justify-center md:flex">
            <HeroSearch placeholder={hero.searchPlaceholder} />
          </div>
        </Container>
      </section>
      <div className="bg-white px-5 py-5 md:hidden">
        <HeroSearch className="mx-auto border border-line" placeholder={hero.searchPlaceholder} />
      </div>
    </>
  );
}
