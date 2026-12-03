import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import type { Page } from "@/data/types";
import { RenderBlocks } from "./RenderBlocks";

// The model ends every page on its contact band, so trailing CTA blocks render after any page-specific children.
export function PageFromBlocks({ page, titleBand, children }: { page: Page; titleBand?: string; children?: React.ReactNode }) {
  let split = page.blocks.length;
  while (split > 0 && page.blocks[split - 1].type === "cta") split--;
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand image={page.hero.image} title={page.hero.title} subtitle={page.hero.subtitle} />
        {titleBand ? (
          <section className="bg-primary py-8">
            <Container>
              <h2 className="text-center text-[30px] leading-tight tracking-[0.04em] text-white sm:text-[42px]">{titleBand}</h2>
            </Container>
          </section>
        ) : null}
        <RenderBlocks blocks={page.blocks.slice(0, split)} />
        {children}
        <RenderBlocks blocks={page.blocks.slice(split)} />
      </main>
    </>
  );
}
