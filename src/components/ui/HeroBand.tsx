import Image from "next/image";
import type { ReactNode } from "react";
import type { Image as Img } from "@/data/types";
import { Container } from "./Container";

export function HeroBand({
  image,
  title,
  subtitle,
  children,
  boxed,
  height = "md",
}: {
  image: Img;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  boxed?: boolean;
  height?: "md" | "lg";
}) {
  return (
    <section
      className={
        height === "lg"
          ? "relative flex min-h-[520px] items-center justify-center pt-24"
          : "relative flex min-h-[420px] items-center justify-center pt-24"
      }
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
      <Container className="relative z-10 py-12 text-center text-white">
        {boxed ? (
          <div className="mx-auto max-w-3xl bg-ink/70 px-8 py-6">
            <h1 className="text-[32px] leading-tight sm:text-[42px]">{title}</h1>
            {subtitle ? <p className="display mt-3 text-[18px] sm:text-[22px]">{subtitle}</p> : null}
          </div>
        ) : (
          <>
            <h1 className="text-[32px] leading-tight sm:text-[42px]">{title}</h1>
            {subtitle ? (
              <p className="display mx-auto mt-3 max-w-3xl text-[18px] leading-snug sm:text-[22px]">
                {subtitle}
              </p>
            ) : null}
          </>
        )}
        {children}
      </Container>
    </section>
  );
}
