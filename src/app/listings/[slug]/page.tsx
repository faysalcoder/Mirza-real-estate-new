import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/LeadForm";
import { Header } from "@/components/layout/Header";
import { FactsRow } from "@/components/listings/FactsRow";
import { Gallery } from "@/components/listings/Gallery";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { MortgageCalculator } from "@/components/listings/MortgageCalculator";
import { MapFallback } from "@/components/maps/MapFallback";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getListing, getListings, getSite, getTeamMember } from "@/data";
import { formatPrice, statusLabel } from "@/lib/format";
import { JsonLd, jsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const listings = await getListings({ includeStandIns: true });
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata(props: PageProps<"/listings/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const listing = await getListing(slug);
  if (!listing) return { title: "Listing not found" };
  return {
    title: `${listing.address.street}, ${listing.address.city} ${listing.address.state}`,
    description: listing.description[0],
    openGraph: { images: listing.gallery[0] ? [{ url: listing.gallery[0].src }] : [] },
  };
}

export default async function ListingPage(props: PageProps<"/listings/[slug]">) {
  const { slug } = await props.params;
  const listing = await getListing(slug);
  if (!listing) notFound();
  const site = await getSite();
  const agent = listing.agentSlugs[0] ? await getTeamMember(listing.agentSlugs[0]) : null;
  const similar = (await getListings({ limit: 4 })).filter((l) => l.slug !== listing.slug).slice(0, 3);
  const fullAddress = `${listing.address.street}, ${listing.address.city}, ${listing.address.state} ${listing.address.zip}`;

  return (
    <>
      <Header variant="opaque" />
      <main id="main" className="pt-[72px] lg:pt-[95px]">
        <JsonLd data={jsonLd.listing(listing, "https://www.mirzarealestate.com")} />
        <Container width="narrow" className="py-10">
          <nav aria-label="Breadcrumb" className="display mb-6 text-[13px] tracking-[0.08em] text-ink/60">
            <Link href="/listings" className="hover:text-primary">
              Homes for sale
            </Link>
            <span className="mx-2">/</span>
            <span>{listing.address.city}</span>
          </nav>

          <Gallery images={listing.gallery} title={listing.title} />

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="display text-[14px] tracking-[0.1em] text-primary">
                {statusLabel[listing.status]}
                {listing.openHouse ? ` · ${listing.openHouse}` : ""}
                {listing.isStandIn ? " · Sample listing" : ""}
              </p>
              <h1 className="mt-2 text-[30px] leading-tight tracking-[0.03em] sm:text-[40px]">{fullAddress}</h1>
              <p className="mt-2 font-body text-[17px] text-ink/80">{listing.title}</p>
            </div>
            <p className="display bg-primary px-6 py-3 text-[32px] tracking-[0.02em] text-white">{formatPrice(listing.price)}</p>
          </div>

          <div className="mt-8">
            <FactsRow listing={listing} />
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_360px]">
            <div>
              <h2 className="text-[26px] tracking-[0.04em]">About this home</h2>
              <div className="mt-4 space-y-4 font-body text-[17px] leading-8 text-ink/85">
                {listing.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <h2 className="mt-10 text-[26px] tracking-[0.04em]">Features</h2>
              <ul className="mt-4 grid gap-2 font-body text-[16px] sm:grid-cols-2">
                {listing.features.map((f) => (
                  <li key={f} className="flex gap-2 before:mt-2 before:h-2 before:w-2 before:shrink-0 before:bg-accent before:content-['']">
                    {f}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 text-[26px] tracking-[0.04em]">Location</h2>
              <div className="mt-4">
                <MapFallback label={fullAddress} lat={listing.lat} lng={listing.lng} />
              </div>

              <div className="mt-10">
                <MortgageCalculator price={listing.price} taxesYearly={listing.taxesYearly} />
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              {agent ? (
                <div className="flex items-center gap-4 bg-paper p-5">
                  <Image src={agent.photo.src} alt={agent.photo.alt} width={80} height={80} className="h-20 w-20 object-cover object-top" />
                  <div>
                    <p className="display text-[20px] tracking-[0.04em]">{agent.name}</p>
                    <p className="display text-[13px] tracking-[0.08em] text-ink/60">{agent.title}</p>
                    <a href={`tel:${agent.phone.replace(/\s/g, "")}`} className="display mt-1 block text-[15px] tracking-[0.06em] text-primary">
                      {agent.phone}
                    </a>
                  </div>
                </div>
              ) : null}
              <div id="inquire">
                <h2 className="mb-4 text-[24px] tracking-[0.04em]">Ask about this home</h2>
                <LeadForm
                  type="listing-inquiry"
                  submitLabel="Send my inquiry"
                  compact
                  hidden={{ listingSlug: listing.slug, agentSlug: agent?.slug, sourcePage: `/listings/${listing.slug}` }}
                />
              </div>
              <Button href={site.idxSearchUrl} external variant="outline-dark" block>
                Search every MLS listing
              </Button>
            </aside>
          </div>

          {similar.length > 0 ? (
            <section className="mt-16" aria-labelledby="similar-heading">
              <h2 id="similar-heading" className="text-[26px] tracking-[0.04em]">
                Similar homes
              </h2>
              <div className="mt-6">
                <ListingGrid listings={similar} brokerage={site.brokerage} idxUrl={site.idxSearchUrl} />
              </div>
            </section>
          ) : null}

          <p className="display mt-12 text-[12px] leading-5 tracking-[0.04em] text-ink/60">{site.mlsDisclaimer}</p>
        </Container>
      </main>
    </>
  );
}
