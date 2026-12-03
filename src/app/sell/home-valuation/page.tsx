import type { Metadata } from "next";
import { ValuationSteps } from "@/components/forms/ValuationSteps";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { getSite } from "@/data";

export const metadata: Metadata = {
  title: "Free home valuation",
  description: "Get a free, written valuation of your Long Island or Queens home from the Mirza team within 24 hours.",
};

const promises = [
  { title: "Up-to-date custom valuation", text: "Based on homes that sold near you in the last months, not an algorithm's guess." },
  { title: "Pricing analysis and staging advice", text: "What to fix, what to leave, and where to price to attract the most buyers in the first 30 days." },
  { title: "A free marketing plan", text: "How we would present your home, from photography to the launch." },
];

export default async function HomeValuationPage() {
  const site = await getSite();
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand
          image={{ src: "/images/stand-ins/listing-2.jpg", alt: "A white colonial home", width: 1800, height: 1200 }}
          title="What is your home worth?"
          subtitle="Three short steps. A written report within 24 hours, from agents who sell in your neighborhood."
        />
        <section className="bg-paper py-16">
          <Container width="narrow">
            <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
              <ValuationSteps instantValuationUrl={site.instantValuationUrl} />
              <aside className="space-y-6">
                <div className="bg-white p-6 shadow-card">
                  <h2 className="text-[22px] tracking-[0.04em]">What you get</h2>
                  <ul className="mt-4 space-y-4">
                    {promises.map((p) => (
                      <li key={p.title}>
                        <h3 className="text-[18px] tracking-[0.04em] text-primary">{p.title}</h3>
                        <p className="mt-1 font-body text-[14px] leading-6 text-ink/80">{p.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-6 shadow-card">
                  <h2 className="text-[22px] tracking-[0.04em]">Want a number now?</h2>
                  <p className="mt-2 font-body text-[14px] leading-6 text-ink/80">
                    An automated estimate is a starting point. Our written report accounts for condition, upgrades and the block you are on.
                  </p>
                  <a href={site.instantValuationUrl} target="_blank" rel="noopener noreferrer" className="display mt-4 inline-block text-[15px] tracking-[0.08em] text-primary underline underline-offset-4">
                    Get an automated estimate
                  </a>
                </div>
              </aside>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
