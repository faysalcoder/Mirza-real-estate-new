import { Header } from "@/components/layout/Header";
import { HeroBand } from "@/components/ui/HeroBand";
import type { Page } from "@/data/types";
import { RenderBlocks } from "./RenderBlocks";

export function PageFromBlocks({ page, children }: { page: Page; children?: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand image={page.hero.image} title={page.hero.title} subtitle={page.hero.subtitle} />
        <RenderBlocks blocks={page.blocks} />
        {children}
      </main>
    </>
  );
}
