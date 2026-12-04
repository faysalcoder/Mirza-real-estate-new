import { Container } from "@/components/ui/Container";
import { MapFallback } from "@/components/maps/MapFallback";
import { getSite } from "@/data";
import type { SiteSettings } from "@/data/types";
import { fillTokens } from "@/lib/tokens";

const addressOf = (s: SiteSettings) => `${s.address.street}, ${s.address.city}, ${s.address.state} ${s.address.zip}`;

/** The office details from Site settings (name, address, phone, email, hours), headed by the page title. */
export async function ContactDetailsBlock({ heading, band }: { heading: string; band: string }) {
  const site = await getSite();
  return (
    <section className={`${band} py-16`}>
      <Container width="tight" className="text-center">
        <h1 className="text-[34px] tracking-[0.04em] text-primary sm:text-[42px]">{fillTokens(heading, site)}</h1>
        <dl className="display mt-8 space-y-3 text-[20px] tracking-[0.04em] text-primary">
          <div><dt className="inline text-ink">Name: </dt><dd className="inline">{site.legalName}</dd></div>
          <div><dt className="inline text-ink">Address: </dt><dd className="inline">{addressOf(site)}</dd></div>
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
  );
}

/** The office location: a map link today (spec 7.9 fallback), a live map once Plan 3 adds the Maps key. */
export async function OfficeMapBlock({ heading, band }: { heading: string; band: string }) {
  const site = await getSite();
  return (
    <section className={`${band} py-16`}>
      <Container width="tight">
        <h2 className="text-center text-[26px] tracking-[0.06em]">{heading}</h2>
        <div className="mt-6">
          <MapFallback label={addressOf(site)} query={addressOf(site)} />
        </div>
      </Container>
    </section>
  );
}
