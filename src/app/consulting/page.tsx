import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Real estate consulting",
  description: "Strategic guidance, market insight and personalized advice for buyers, sellers and investors on Long Island and in Queens.",
};

const services = [
  { title: "Buyer & seller strategy", text: "Whether you are entering the market or moving up, we lay out your options, the likely costs and the timing that fits your goals." },
  { title: "Market analysis & pricing guidance", text: "What homes like yours are selling for, how long they take, and where to price to attract offers." },
  { title: "Investment & ROI planning", text: "Rental income, expenses, taxes and resale potential for one-to-four family properties in Nassau County and Queens." },
  { title: "Negotiation & offer review", text: "A second opinion on an offer you have received or are about to make, with the terms and contingencies explained." },
];

export default function ConsultingPage() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand
          image={{ src: "/images/stand-ins/post-keys.jpg", alt: "A brick home with a driveway", width: 1800, height: 1200 }}
          title="Real estate consulting"
          subtitle="Strategic guidance, market insight and personalized advice to help you make confident decisions."
        />
        <section className="bg-white py-20">
          <Container width="narrow">
            <SectionHeading>Expert advice. Clear direction.</SectionHeading>
            <p className="mx-auto mt-4 max-w-3xl text-center font-body text-[17px] leading-8 text-ink/85">
              Whether you are buying, selling, investing or planning your next move, our consulting services are designed to protect your interests and maximize long-term value.
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {services.map((s) => (
                <div key={s.title} className="border-l-4 border-accent bg-paper p-6">
                  <h2 className="text-[24px] tracking-[0.04em] text-primary">{s.title}</h2>
                  <p className="mt-3 font-body text-[15px] leading-7 text-ink/80">{s.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
        <section className="bg-paper py-20">
          <Container width="narrow">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-[34px] tracking-[0.04em] sm:text-[42px]">Let&apos;s discuss your real estate goals</h2>
                <p className="mt-4 font-body text-[17px] leading-8 text-ink/85">
                  Request a confidential consultation and receive guidance tailored to your situation. We reply within one business day.
                </p>
              </div>
              <LeadForm
                type="consulting"
                submitLabel="Request a consultation"
                fields={[
                  { name: "name", label: "Name", required: true, autoComplete: "name" },
                  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
                  { name: "extra.topic", label: "What do you need help with?", type: "select", options: ["Buying", "Selling", "Investing", "Reviewing an offer", "Something else"] },
                  { name: "message", label: "Message", type: "textarea" },
                ]}
                hidden={{ sourcePage: "/consulting" }}
              />
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
