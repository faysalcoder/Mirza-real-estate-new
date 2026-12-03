import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";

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
      <main id="main" className="pt-[72px] lg:pt-[95px]" data-review={reviewPending ? "pending" : undefined}>
        <section className="bg-white py-16">
          <Container width="tight">
            <h1 className="text-[34px] tracking-[0.04em] sm:text-[42px]">{title}</h1>
            {intro ? <p className="mt-4 font-body text-[17px] leading-8 text-ink/85">{intro}</p> : null}
            <div className="prose-mirza mt-8 space-y-5 font-body text-[16px] leading-7 text-ink/85 [&_h2]:mt-8 [&_h2]:text-[24px] [&_h2]:tracking-[0.04em] [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1">
              {children}
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
