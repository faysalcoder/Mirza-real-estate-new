import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/LeadForm";
import { Header } from "@/components/layout/Header";
import { MapFallback } from "@/components/maps/MapFallback";
import { Container } from "@/components/ui/Container";
import { getSite } from "@/data";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Call, text, email or write to the Mirza team in Manhasset, NY.",
};

export default async function ContactPage() {
  const site = await getSite();
  const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
  return (
    <>
      <Header variant="opaque" />
      <main id="main" className="pt-[72px] lg:pt-[95px]">
        <section className="bg-white py-16">
          <Container width="tight" className="text-center">
            <h1 className="text-[34px] tracking-[0.04em] text-primary sm:text-[42px]">Contact {site.brandName}</h1>
            <dl className="display mt-8 space-y-3 text-[20px] tracking-[0.04em] text-primary">
              <div><dt className="inline text-ink">Name: </dt><dd className="inline">{site.legalName}</dd></div>
              <div><dt className="inline text-ink">Address: </dt><dd className="inline">{fullAddress}</dd></div>
              <div><dt className="inline text-ink">Phone: </dt><dd className="inline"><a href={`tel:${site.sms}`} className="hover:underline">{site.phoneDisplay}</a></dd></div>
              <div><dt className="inline text-ink">Email: </dt><dd className="inline"><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></dd></div>
            </dl>
            <dl className="display mt-6 text-[15px] tracking-[0.06em] text-ink/70">
              {site.hours.map((h) => (
                <div key={h.days}><dt className="inline">{h.days}: </dt><dd className="inline">{h.time}</dd></div>
              ))}
            </dl>
          </Container>
        </section>
        <section className="bg-paper py-16">
          <Container width="tight">
            <LeadForm
              type="contact"
              submitLabel="Send my message"
              fields={[
                { name: "name", label: "Name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
                { name: "extra.subject", label: "Subject", type: "select", options: ["Buying a home", "Selling a home", "Real estate consulting", "Investment property", "Writing a review", "General question"] },
                { name: "message", label: "Message", type: "textarea", required: false },
              ]}
              hidden={{ sourcePage: "/contact" }}
            />
          </Container>
        </section>
        <section className="bg-white py-16">
          <Container width="tight">
            <h2 className="text-center text-[26px] tracking-[0.06em]">Map</h2>
            <div className="mt-6">
              <MapFallback label={fullAddress} query={fullAddress} />
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
