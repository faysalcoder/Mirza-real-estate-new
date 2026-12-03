import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { HeroSearch } from "./HeroSearch";

export function Hero({ brandName, tagline }: { brandName: string; tagline: string }) {
  return (
    <>
      <section
        id="hero"
        className="relative flex min-h-[560px] items-center justify-center md:min-h-[760px] lg:min-h-[860px]"
      >
        <Image
          src="/images/stand-ins/hero-manhasset.jpg"
          alt="A tree-lined street of brick homes in Manhasset, New York"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
        <Container className="relative z-10 flex flex-col items-center pt-24 text-center text-white">
          <h1 className="text-[38px] leading-none tracking-[0.04em] sm:text-[48px]">{brandName}</h1>
          <p className="display mt-4 max-w-4xl text-[20px] leading-snug tracking-[0.04em] sm:text-[25px]">
            {tagline}
          </p>
          <div className="mt-12 hidden w-full justify-center md:flex">
            <HeroSearch />
          </div>
        </Container>
      </section>
      <div className="bg-white px-5 py-5 md:hidden">
        <HeroSearch className="mx-auto border border-line" />
      </div>
    </>
  );
}
