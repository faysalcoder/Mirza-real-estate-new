import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { ListingFilters, type ListingSearchParams } from "@/components/listings/ListingFilters";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { getListings, getSite } from "@/data";
import type { ListingStatus, PropertyType } from "@/data/types";

export const metadata: Metadata = {
  title: "Homes for sale",
  description: "Homes for sale from the Mirza team on Long Island and in Queens, with filters for beds, baths, price and type.",
};

export default async function ListingsPage(props: PageProps<"/listings">) {
  const site = await getSite();
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand
          image={{ src: "/images/stand-ins/community-manhasset.jpg", alt: "A street of homes in Manhasset", width: 1800, height: 1200 }}
          title="Homes for sale"
          subtitle="Our listings on Long Island and in Queens. For every MLS listing, use the full search."
        />
        <section className="bg-paper py-14">
          <Container width="narrow">
            <Suspense fallback={<p className="display text-center text-[18px] tracking-[0.06em]">Loading listings</p>}>
              <Results searchParams={props.searchParams} idxUrl={site.idxSearchUrl} brokerage={site.brokerage} />
            </Suspense>
            <div className="mt-12 flex flex-col items-center gap-3 text-center">
              <p className="display text-[18px] tracking-[0.05em]">Looking for more? Search every MLS listing with map search and email alerts.</p>
              <Button href={site.idxSearchUrl} external>
                Search every MLS listing
              </Button>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}

async function Results({
  searchParams,
  idxUrl,
  brokerage,
}: {
  searchParams: PageProps<"/listings">["searchParams"];
  idxUrl: string;
  brokerage: string;
}) {
  const raw = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const params: ListingSearchParams = {
    q: one(raw.q),
    beds: one(raw.beds),
    baths: one(raw.baths),
    minPrice: one(raw.minPrice),
    maxPrice: one(raw.maxPrice),
    type: one(raw.type),
    status: one(raw.status),
  };
  const listings = await getListings({
    q: params.q,
    beds: params.beds ? Number(params.beds) : undefined,
    baths: params.baths ? Number(params.baths) : undefined,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    type: (params.type as PropertyType) || undefined,
    status: (params.status as ListingStatus) || undefined,
  });
  return (
    <>
      <ListingFilters params={params} />
      <p className="display mt-8 text-[16px] tracking-[0.06em] text-ink/70">
        {listings.length} {listings.length === 1 ? "home" : "homes"}
        {params.q ? ` matching "${params.q}"` : ""}
      </p>
      <div className="mt-4">
        <ListingGrid listings={listings} brokerage={brokerage} idxUrl={idxUrl} columns={3} />
      </div>
    </>
  );
}
