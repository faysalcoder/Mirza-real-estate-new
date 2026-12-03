import type { Metadata } from "next";
import Image from "next/image";
import { LeadForm } from "@/components/forms/LeadForm";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSite } from "@/data";

export const metadata: Metadata = {
  title: "Sell your home",
  description: "Sell your home on Long Island or in Queens with the Mirza team: a free valuation, pricing from the market, full marketing and skilled negotiation.",
};

const pillars = [
  { title: "Priced from the market", text: "We evaluate your home against recent sales nearby, not against hope. You make the final call with a clear recommendation in hand." },
  { title: "Marketed everywhere buyers look", text: "Professional photography, the MLS and every major portal, social campaigns and our own buyer database." },
  { title: "Negotiated for the best result", text: "Every offer presented with its terms explained, and verified pre-approvals before an offer reaches you." },
];

const process = [
  { title: "Free valuation", text: "Tell us about your home. We look at recent sales and call to confirm the details before we send a written report." },
  { title: "Prepare and price", text: "Staging advice, repairs that pay back, and a launch plan for the first 30 days on the market." },
  { title: "Launch", text: "Photography, listing copy, the MLS, portals, social media and our buyer list, all on the same day." },
  { title: "Offers and negotiation", text: "Every offer with a verified pre-approval or proof of funds. We negotiate price, terms and timing." },
  { title: "Contract to closing", text: "Inspections, the buyer's mortgage, attorney review and closing documents, all kept on schedule." },
];

export default async function SellPage() {
  const site = await getSite();
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand
          image={{ src: "/images/stand-ins/band-living.jpg", alt: "A living room prepared for sale", width: 1800, height: 1200 }}
          title="Sell your home with the Mirza team"
          subtitle="Start with a free valuation. We reply within one business day."
          height="lg"
        >
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/sell/home-valuation" variant="accent" size="lg">
              Get your home value
            </Button>
            <Button href="/sell/why-list-with-us" variant="outline" size="lg">
              Why list with us
            </Button>
          </div>
        </HeroBand>

        <section className="bg-white py-20" aria-labelledby="pillars-heading">
          <Container width="narrow">
            <SectionHeading>
              <span id="pillars-heading">What listing with us means</span>
            </SectionHeading>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {pillars.map((p) => (
                <div key={p.title} className="border-t-4 border-accent bg-paper p-6">
                  <h3 className="text-[24px] tracking-[0.04em] text-primary">{p.title}</h3>
                  <p className="mt-3 font-body text-[15px] leading-7 text-ink/80">{p.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-paper py-20" aria-labelledby="process-heading">
          <Container width="narrow">
            <SectionHeading tone="primary">
              <span id="process-heading">How a sale with us goes</span>
            </SectionHeading>
            <ol className="mt-12 space-y-6">
              {process.map((s, i) => (
                <li key={s.title} className="flex gap-5 bg-white p-6 shadow-card">
                  <span className="display flex h-12 w-12 shrink-0 items-center justify-center bg-primary text-[22px] text-white">{i + 1}</span>
                  <div>
                    <h3 className="text-[22px] tracking-[0.04em]">{s.title}</h3>
                    <p className="mt-2 font-body text-[16px] leading-7 text-ink/80">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex justify-center">
              <Button href="/sell/seller-guide" variant="outline-dark">
                Read the seller guide
              </Button>
            </div>
          </Container>
        </section>

        <section className="bg-white" id="offers" aria-labelledby="offers-heading">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-[320px] md:min-h-[520px]">
              <Image src="/images/stand-ins/listing-4.jpg" alt="A restored Victorian home" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex items-center px-6 py-14 sm:px-12 lg:px-16">
              <div className="max-w-xl">
                <h2 id="offers-heading" className="text-[30px] tracking-[0.04em] sm:text-[36px]">
                  How offers are presented
                </h2>
                <div className="mt-5 space-y-4 font-body text-[16px] leading-7 text-ink/85">
                  <p>Every buyer who makes an offer on your home submits a valid pre-approval from a bank, which our mortgage partner verifies, or proof of funds if they are paying cash.</p>
                  <p>In place of a pre-approval, we ask for two months of bank statements, two years of tax returns with W-2s, two pay stubs and a credit report, together with the buyer's preferred lender.</p>
                  <p>We present every offer to you ourselves, with the price, the contingencies, the closing timeline and the strength of the financing laid out plainly, and we negotiate on your behalf with your written authorization.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-paper py-20" aria-labelledby="consult-heading">
          <Container width="narrow">
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <h2 id="consult-heading" className="text-[34px] tracking-[0.04em] sm:text-[42px]">
                  Book a seller consultation
                </h2>
                <p className="mt-4 font-body text-[17px] leading-8 text-ink/85">
                  We come to you, walk the house, and leave you with a pricing opinion, a preparation list and a marketing plan. No obligation, no pressure.
                </p>
                <p className="display mt-6 text-[16px] tracking-[0.06em]">
                  Or call <a href={`tel:${site.sms}`} className="text-primary underline underline-offset-4">{site.phoneDisplay}</a>
                </p>
              </div>
              <LeadForm type="seller-consult" submitLabel="Request a consultation" hidden={{ sourcePage: "/sell" }} />
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
