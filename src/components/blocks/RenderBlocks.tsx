import { CheckCircle2, Download } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { isSingleParagraph, RichText } from "@/components/ui/RichText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getResources } from "@/data";
import type { Block } from "@/data/types";
import { CardsBlock } from "./CardsBlock";
import { ContactDetailsBlock, OfficeMapBlock } from "./ContactDetailsBlock";
import { LeadFormBlock } from "./LeadFormBlock";
import { ListingsBlock } from "./ListingsBlock";
import { TeamBlock } from "./TeamBlock";
import { TestimonialsBlock } from "./TestimonialsBlock";

/** `path` is the page's public address, recorded by form blocks as the lead's source page. */
export async function RenderBlocks({ blocks, path }: { blocks: Block[]; path: string }) {
  return (
    <>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} index={i} path={path} />
      ))}
    </>
  );
}

async function BlockView({ block, index, path }: { block: Block; index: number; path: string }) {
  // A section's own background wins; otherwise sections alternate white and paper.
  const chosen = "background" in block ? block.background : undefined;
  const band = chosen ? (chosen === "paper" ? "bg-paper" : "bg-white") : index % 2 === 0 ? "bg-white" : "bg-paper";
  switch (block.type) {
    case "richText":
      if (block.layout === "document") {
        return (
          <section className={`${band} py-16`}>
            <Container width="tight">
              {block.heading ? <h2 className="text-[30px] tracking-[0.04em]">{block.heading}</h2> : null}
              {block.intro ? <RichText html={`<p>${block.intro}</p>`} className="font-body text-[17px] leading-8 text-ink/85" /> : null}
              <RichText html={block.html} className="mt-6 space-y-5 font-body text-[16px] leading-7 text-ink/85" />
            </Container>
          </section>
        );
      }
      return (
        <section className={`${band} py-16`}>
          <Container width="tight">
            {block.heading ? <SectionHeading>{block.heading}</SectionHeading> : null}
            <RichText
              html={block.html}
              className={
                isSingleParagraph(block.html)
                  ? "display mt-6 text-center text-[20px] leading-9 tracking-[0.04em] text-ink/85 sm:text-[22px] sm:leading-10"
                  : "mt-6 space-y-5 text-center font-body text-[17px] leading-8 text-ink/85"
              }
            />
          </Container>
        </section>
      );
    case "stats":
      return (
        <section className={`${band} py-16`}>
          <Container width="narrow">
            {block.heading ? <SectionHeading>{block.heading}</SectionHeading> : null}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {block.items.map((s) => (
                <div key={s.label} className="bg-white p-6 text-center shadow-card">
                  <p className="display text-[34px] text-primary">{s.value}</p>
                  <p className="display mt-1 text-[13px] tracking-[0.08em] text-ink/70">{s.label}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      );
    case "steps": {
      const layout = block.layout ?? "cards";
      return (
        <section className={`${band} py-16`}>
          <Container width="narrow">
            <SectionHeading tone={layout === "list" ? "primary" : "ink"}>{block.heading}</SectionHeading>
            {block.intro ? <p className="display mx-auto mt-4 max-w-3xl text-center text-[20px] leading-9 tracking-[0.04em] text-ink/80">{block.intro}</p> : null}
            {layout === "cards" ? (
              <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {block.items.map((s, i) => (
                  <li key={s.title} className="bg-white p-6 shadow-card">
                    <span className="display flex h-10 w-10 items-center justify-center bg-primary text-[20px] text-white">{i + 1}</span>
                    <h3 className="mt-4 text-[22px] tracking-[0.04em]">{s.title}</h3>
                    <p className="mt-2 font-body text-[15px] leading-7 text-ink/80">{s.text}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <ol className={layout === "grid" ? "mt-12 grid gap-8 md:grid-cols-2" : "mt-12 space-y-6"}>
                {block.items.map((s, i) => (
                  <li key={s.title} className={layout === "list" ? "flex gap-5 bg-white p-6 shadow-card" : "flex gap-5"}>
                    <span className="display flex h-12 w-12 shrink-0 items-center justify-center bg-primary text-[22px] text-white">{i + 1}</span>
                    <div>
                      <h3 className="text-[22px] tracking-[0.04em]">{s.title}</h3>
                      <p className="mt-2 font-body text-[16px] leading-7 text-ink/80">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            {block.button ? (
              <div className="mt-10 flex justify-center">
                <Button href={block.button.href} variant="outline-dark">
                  {block.button.label}
                </Button>
              </div>
            ) : null}
          </Container>
        </section>
      );
    }
    case "features":
      return (
        <section className={`${block.tone === "primary" ? "bg-primary text-white" : band} py-16`}>
          <Container width="narrow">
            <SectionHeading tone={block.tone === "primary" ? "white" : "ink"}>{block.heading}</SectionHeading>
            {block.intro ? <p className="display mx-auto mt-4 max-w-3xl text-center text-[20px] leading-9 tracking-[0.04em] opacity-85">{block.intro}</p> : null}
            <ul className="mt-10 flex flex-wrap justify-center gap-6 [&>li]:w-full sm:[&>li]:w-[calc(50%-12px)] lg:[&>li]:w-[calc((100%-48px)/3)]">
              {block.items.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <h3 className="text-[20px] tracking-[0.04em]">{f.title}</h3>
                    <p className="mt-1 font-body text-[15px] leading-7 opacity-85">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      );
    case "faq":
      return (
        <section className={`${band} py-16`}>
          <Container width="tight">
            <SectionHeading>{block.heading}</SectionHeading>
            <dl className="mt-8 divide-y divide-line">
              {block.items.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="text-[20px] tracking-[0.04em]">{f.q}</dt>
                  <dd className="mt-2 font-body text-[16px] leading-7 text-ink/80">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      );
    case "cta":
      return (
        <section className="bg-primary py-16 text-center text-white">
          <Container width="narrow">
            <h2 className="text-[34px] tracking-[0.04em] sm:text-[42px]">{block.heading}</h2>
            {block.text ? <p className="display mt-3 text-[18px] tracking-[0.05em] opacity-90">{block.text}</p> : null}
            <div className="mt-8 flex justify-center">
              <Button href={block.href} variant="accent" size="lg">
                {block.label}
              </Button>
            </div>
          </Container>
        </section>
      );
    case "imageText": {
      const tone = block.tone === "primary" ? "bg-primary text-white" : block.tone === "paper" ? "bg-paper" : "bg-white";
      const imageLeft = block.imageSide === "left";
      return (
        <section className={`${tone}`}>
          <div className={`grid md:grid-cols-2 ${imageLeft ? "" : "md:[&>*:first-child]:order-2"}`}>
            <div className="relative min-h-[320px] md:min-h-[520px]">
              <Image src={block.image.src} alt={block.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex items-center px-6 py-14 sm:px-12 lg:px-16">
              <div className="max-w-xl">
                <h2 className="text-[30px] tracking-[0.04em] sm:text-[36px]">{block.heading}</h2>
                <RichText html={block.html} className="mt-5 space-y-4 font-body text-[16px] leading-7 opacity-90" />
              </div>
            </div>
          </div>
        </section>
      );
    }
    case "downloadList": {
      const resources = (await getResources()).filter((r) => r.category === block.category);
      return (
        <section className={`${band} py-16`}>
          <Container width="narrow">
            <SectionHeading>{block.heading}</SectionHeading>
            <ul className="mt-8 divide-y divide-line bg-white shadow-card">
              {resources.map((r) => (
                <li key={r.id} className="flex items-start gap-4 p-5">
                  <Download className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <a href={r.file ?? r.url} className="display text-[18px] tracking-[0.04em] text-primary underline-offset-4 hover:underline" target={r.file ? "_blank" : undefined} rel={r.file ? "noopener noreferrer" : undefined}>
                      {r.title}
                    </a>
                    <p className="mt-1 font-body text-[14px] leading-6 text-ink/75">{r.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      );
    }
    case "cards":
      return <CardsBlock block={block} band={band} />;
    case "listings":
      return <ListingsBlock block={block} band={band} />;
    case "leadForm":
      return <LeadFormBlock block={block} band={band} path={path} />;
    case "team":
      return <TeamBlock heading={block.heading} band={band} />;
    case "testimonials":
      return <TestimonialsBlock heading={block.heading} agentSlug={block.agentSlug} />;
    case "contactDetails":
      return <ContactDetailsBlock heading={block.heading} band={band} />;
    case "officeMap":
      return <OfficeMapBlock heading={block.heading} band={band} />;
    default:
      return null;
  }
}
