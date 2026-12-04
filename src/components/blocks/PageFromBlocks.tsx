import { HeroSearch } from "@/components/home/HeroSearch";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import type { Page } from "@/data/types";
import { RenderBlocks } from "./RenderBlocks";

/**
 * Renders a database page: hero (photo band, or none for pages like contact), its blocks, then any page-specific
 * children. The model ends every page on its contact band, so trailing CTA blocks render after the children.
 * `path` is the page's public address (forms record it as the lead's source page).
 */
export function PageFromBlocks({
  page,
  path,
  titleBand,
  children,
}: {
  page: Page;
  path: string;
  titleBand?: string;
  children?: React.ReactNode;
}) {
  let split = page.blocks.length;
  while (split > 0 && page.blocks[split - 1].type === "cta") split--;
  const { hero } = page;
  return (
    <>
      <Header variant={hero.image ? "solid" : "opaque"} />
      <main
        id="main"
        className={hero.image ? undefined : "pt-[72px] lg:pt-[95px]"}
        data-review={page.reviewStatus === "pending" ? "pending" : undefined}
      >
        {hero.image ? (
          <HeroBand image={hero.image} title={hero.title} subtitle={hero.subtitle}>
            {hero.search ? (
              <div className="mt-8 flex justify-center">
                <HeroSearch />
              </div>
            ) : null}
            {hero.buttons?.length ? (
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                {hero.buttons.map((b) => (
                  <Button key={b.href + b.label} href={b.href} variant={b.style === "outline" ? "outline" : "accent"} size="lg">
                    {b.label}
                  </Button>
                ))}
              </div>
            ) : null}
          </HeroBand>
        ) : page.blocks[0]?.type === "contactDetails" ? null : (
          // No photo: a plain title band, so a page made without an image still opens on its title.
          <section className="bg-paper py-16">
            <Container width="narrow" className="text-center">
              <h1 className="text-[34px] tracking-[0.04em] text-primary sm:text-[42px]">{hero.title}</h1>
              {hero.subtitle ? <p className="display mt-3 text-[18px] tracking-[0.05em] text-ink/80 sm:text-[20px]">{hero.subtitle}</p> : null}
            </Container>
          </section>
        )}
        {titleBand ? (
          <section className="bg-primary py-8">
            <Container>
              <h2 className="text-center text-[30px] leading-tight tracking-[0.04em] text-white sm:text-[42px]">{titleBand}</h2>
            </Container>
          </section>
        ) : null}
        <RenderBlocks blocks={page.blocks.slice(0, split)} path={path} />
        {children}
        <RenderBlocks blocks={page.blocks.slice(split)} path={path} />
      </main>
    </>
  );
}
