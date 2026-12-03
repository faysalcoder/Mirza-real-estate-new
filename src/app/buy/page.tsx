import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { Header } from "@/components/layout/Header";
import { HeroSearch } from "@/components/home/HeroSearch";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getListings, getSite } from "@/data";

export const metadata: Metadata = {
  title: "Buy a home",
  description: "Buy a home on Long Island or in Queens with the Mirza team: featured listings, MLS search, mortgage pre-approval and down payment assistance.",
};

const steps = [
  { title: "Get pre-approved", text: "Know your budget before you look. Our mortgage partner verifies what you can borrow, which also makes your offer stronger." },
  { title: "Tour the right homes", text: "We set up showings around your schedule and tell you what a comparable house actually sold for, not what it was listed at." },
  { title: "Write an offer that wins", text: "Price, closing date, inspection terms and how the offer is presented all matter. We structure it to stand out without overpaying." },
  { title: "Close with a steady hand", text: "Inspections, appraisal, attorney review and the mortgage commitment each have deadlines. We keep every party on schedule." },
];

const faq = [
  { q: "Does it cost me anything to use a buyer's agent?", a: "In most transactions the buyer's agent is paid from the sale. We explain how compensation works in writing before you start." },
  { q: "How fast do I need to move on a home I like?", a: "In Nassau County and Queens, well-priced homes often receive offers within the first weekend. A pre-approval in hand lets you act the same day." },
  { q: "Can you help me with a down payment?", a: "Yes. We walk you through the down payment assistance programs you may qualify for, and lower-down-payment loan options through our mortgage partner." },
  { q: "Which areas do you cover?", a: "Nassau County, Suffolk County and Queens. Our office is in Manhasset." },
];

export default async function BuyPage() {
  const [site, featured] = await Promise.all([getSite(), getListings({ featured: true, limit: 3 })]);
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand
          image={{ src: "/images/stand-ins/community-great-neck.jpg", alt: "A tree-lined street on Long Island", width: 1800, height: 1200 }}
          title="Buy a home on Long Island or in Queens"
          subtitle="Search our listings, every MLS listing, and the homes that are not online yet."
          height="lg"
        >
          <div className="mt-8 flex justify-center">
            <HeroSearch />
          </div>
        </HeroBand>

        <section className="bg-paper py-20" aria-labelledby="featured-heading">
          <Container width="narrow">
            <SectionHeading tone="primary">
              <span id="featured-heading">Featured listings</span>
            </SectionHeading>
            <div className="mt-10">
              <ListingGrid listings={featured} brokerage={site.brokerage} idxUrl={site.idxSearchUrl} />
            </div>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/listings">See all our listings</Button>
              <Button href={site.idxSearchUrl} external variant="outline-dark">
                Search every MLS listing
              </Button>
            </div>
          </Container>
        </section>

        <section className="bg-white py-20" id="process" aria-labelledby="process-heading">
          <Container width="narrow">
            <SectionHeading>
              <span id="process-heading">How buying with us works</span>
            </SectionHeading>
            <ol className="mt-12 grid gap-8 md:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="display flex h-12 w-12 shrink-0 items-center justify-center bg-primary text-[22px] text-white">{i + 1}</span>
                  <div>
                    <h3 className="text-[22px] tracking-[0.04em]">{s.title}</h3>
                    <p className="mt-2 font-body text-[16px] leading-7 text-ink/80">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="bg-paper py-20" aria-labelledby="tools-heading">
          <Container width="narrow">
            <SectionHeading tone="primary">
              <span id="tools-heading">Money for your purchase</span>
            </SectionHeading>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                { title: "Mortgage pre-approval", text: "Through Cross Country Mortgage, verified before you make an offer.", href: site.mortgageUrl, label: "Start a pre-approval" },
                { title: "Down payment assistance", text: "Programs for first-time and moderate-income buyers across New York.", href: site.dpaUrl, label: "See the programs" },
                { title: "American Heroes", text: "Benefits for teachers, first responders, medical workers and veterans.", href: site.heroesUrl, label: "Check your eligibility" },
              ].map((t) => (
                <div key={t.title} className="flex flex-col bg-white p-6 text-center shadow-card">
                  <h3 className="text-[22px] tracking-[0.04em] text-primary">{t.title}</h3>
                  <p className="mt-3 flex-1 font-body text-[15px] leading-7 text-ink/80">{t.text}</p>
                  <Button href={t.href} external className="mt-6" size="sm">
                    {t.label}
                  </Button>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-20" aria-labelledby="consult-heading">
          <Container width="narrow">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 id="consult-heading" className="text-[34px] tracking-[0.04em] sm:text-[42px]">
                  Book a buyer consultation
                </h2>
                <p className="mt-4 font-body text-[17px] leading-8 text-ink/85">
                  Thirty minutes, by phone or at our Manhasset office. We go over your budget, the neighborhoods that fit it and what to expect
                  from the first showing to the closing table.
                </p>
                <div className="mt-8">
                  <h3 className="text-[24px] tracking-[0.04em]">Buyer questions</h3>
                  <dl className="mt-4 space-y-5">
                    {faq.map((f) => (
                      <div key={f.q}>
                        <dt className="display text-[18px] tracking-[0.04em]">{f.q}</dt>
                        <dd className="mt-1 font-body text-[15px] leading-7 text-ink/80">{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <LeadForm type="buyer-consult" submitLabel="Request a consultation" tone="paper" hidden={{ sourcePage: "/buy" }} />
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
