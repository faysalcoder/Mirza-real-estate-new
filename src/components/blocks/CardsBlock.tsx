import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Block } from "@/data/types";

type CardsBlockData = Extract<Block, { type: "cards" }>;

const cardClass = {
  card: "flex flex-col bg-white p-6 text-center shadow-card",
  "accent-top": "flex flex-col border-t-4 border-accent bg-paper p-6",
  "accent-left": "flex flex-col border-l-4 border-accent bg-paper p-6",
} as const;

/** A row of cards: a title, a line of text, and an optional photo and button (external links open in a new tab). */
export function CardsBlock({ block, band }: { block: CardsBlockData; band: string }) {
  const style = block.style ?? "card";
  const cols = block.columns === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <section className={`${band} py-20`}>
      <Container width="narrow">
        <SectionHeading tone={style === "card" ? "primary" : "ink"}>{block.heading}</SectionHeading>
        {block.intro ? <p className="mx-auto mt-4 max-w-3xl text-center font-body text-[17px] leading-8 text-ink/85">{block.intro}</p> : null}
        <div className={`mt-12 grid gap-6 ${cols}`}>
          {block.items.map((c) => (
            <div key={c.title} className={cardClass[style]}>
              {c.image ? (
                <div className="relative -mx-6 -mt-6 mb-5 aspect-[3/2]">
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
              ) : null}
              <h3 className={`tracking-[0.04em] text-primary ${style === "card" ? "text-[22px]" : "text-[24px]"}`}>{c.title}</h3>
              <p className="mt-3 flex-1 font-body text-[15px] leading-7 text-ink/80">{c.text}</p>
              {c.href && c.label ? (
                <Button href={c.href} external={/^https?:/.test(c.href)} className="mt-6" size="sm">
                  {c.label}
                </Button>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
