import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";

// Every inner page on the model opens on a photo hero band; legal pages follow it, with the copy in a readable column.
export function LegalPage({
  title,
  intro,
  children,
  reviewPending,
}: {
  title: string;
  intro?: string;
  children: ReactNode;
  reviewPending?: boolean;
}) {
  return (
    <>
      <Header />
      <main id="main" data-review={reviewPending ? "pending" : undefined}>
        <HeroBand image={{ src: "/images/stand-ins/band-living.jpg", alt: "", width: 1800, height: 1200 }} title={title} />
        <section className="bg-white py-16">
          <Container width="tight">
            {intro ? <p className="font-body text-[17px] leading-8 text-ink/85">{intro}</p> : null}
            <div className="prose-mirza mt-6 space-y-5 font-body text-[16px] leading-7 text-ink/85 [&_h2]:mt-8 [&_h2]:text-[26px] [&_h2]:tracking-[0.04em] [&_h2]:text-ink [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1">
              {children}
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
