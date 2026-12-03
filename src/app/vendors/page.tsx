import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { getVendors } from "@/data";

export const metadata: Metadata = {
  title: "Vendors",
  description: "Inspectors, attorneys, lenders, contractors and other professionals the Mirza team's clients have worked with.",
};

export default async function VendorsPage() {
  const groups = await getVendors();
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand image={{ src: "/images/stand-ins/band-kitchen.jpg", alt: "A kitchen", width: 1800, height: 1200 }} title="Vendors" subtitle="Professionals our clients have worked with. Always get your own quotes." />
        <section className="bg-white py-10">
          <Container width="narrow">
            <ul className="divide-y divide-line">
              {groups.map((g) => (
                <li key={g.category} data-vendor-category className="grid gap-4 py-8 md:grid-cols-[320px_1fr]">
                  <h2 className="text-[30px] tracking-[0.04em] text-primary sm:text-[36px]">{g.category}</h2>
                  {g.vendors.length === 0 ? (
                    <p className="display text-[14px] tracking-[0.06em] text-ink/50">Recommendations coming soon.</p>
                  ) : (
                    <ul className="space-y-4">
                      {g.vendors.map((v) => (
                        <li key={v.id} className="display text-[14px] leading-6 tracking-[0.06em]">
                          {v.website ? (
                            <a href={v.website} className="text-primary underline-offset-4 hover:underline" target="_blank" rel="noopener noreferrer">{v.name}</a>
                          ) : (
                            <span className="text-primary">{v.name}</span>
                          )}
                          {v.phone ? <><br /><a href={`tel:${v.phone.replace(/\D/g, "")}`}>{v.phone}</a></> : null}
                          {v.email ? <><br /><a href={`mailto:${v.email}`}>{v.email}</a></> : null}
                          {v.notes ? <><br /><span className="font-body text-[13px] normal-case tracking-normal text-ink/70">{v.notes}</span></> : null}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      </main>
    </>
  );
}
