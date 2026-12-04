import { ListingGrid } from "@/components/listings/ListingGrid";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getListings, getSite } from "@/data";
import type { Block } from "@/data/types";

type ListingsBlockData = Extract<Block, { type: "listings" }>;

/** Published listings (featured, latest or one community's) with the designed empty state when there are none. */
export async function ListingsBlock({ block, band }: { block: ListingsBlockData; band: string }) {
  const query =
    block.source === "featured"
      ? { featured: true, limit: block.limit }
      : block.source === "community"
        ? { communitySlug: block.communitySlug, limit: block.limit }
        : { limit: block.limit };
  const [site, listings] = await Promise.all([getSite(), getListings(query)]);
  return (
    <section className={`${band} py-20`}>
      <Container width="narrow">
        <SectionHeading tone="primary">{block.heading}</SectionHeading>
        <div className="mt-10">
          <ListingGrid listings={listings} brokerage={site.brokerage} idxUrl={site.idxSearchUrl} />
        </div>
        {block.searchLinks ? (
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/listings">See all our listings</Button>
            <Button href={site.idxSearchUrl} external variant="outline-dark">
              Search every MLS listing
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
