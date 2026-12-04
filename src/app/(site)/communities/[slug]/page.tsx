import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/LeadForm";
import { Header } from "@/components/layout/Header";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { MapFallback } from "@/components/maps/MapFallback";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { getCommunities, getCommunity, getListings, getSite } from "@/data";
import { RichText } from "@/components/ui/RichText";
import { atLeastOne } from "@/lib/static-params";

export async function generateStaticParams() {
  return atLeastOne((await getCommunities()).map((c) => ({ slug: c.slug })), { slug: "none" });
}

export async function generateMetadata(props: PageProps<"/communities/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const c = await getCommunity(slug);
  if (!c) return { title: "Community not found" };
  return { title: `${c.name} real estate`, description: c.tagline };
}

export default async function CommunityPage(props: PageProps<"/communities/[slug]">) {
  const { slug } = await props.params;
  const community = await getCommunity(slug);
  if (!community) notFound();
  const [site, listings] = await Promise.all([getSite(), getListings({ communitySlug: community.slug })]);

  return (
    <>
      <Header />
      <main id="main">
        <HeroBand image={community.hero} title={`${community.name} real estate`} subtitle={community.tagline} />

        <section className="bg-white py-16">
          <Container width="tight">
            <h2 className="text-center text-[34px] tracking-[0.04em] text-primary sm:text-[42px]">{community.name}</h2>
            <RichText html={community.intro} data-community-intro className="display mt-6 space-y-5 text-center text-[20px] leading-9 tracking-[0.04em] text-primary" />
          </Container>
        </section>

        {community.gallery.length ? (
          <section className="bg-white pb-16" aria-label={`Photos of ${community.name}`}>
            <Container width="narrow">
              <ul data-community-gallery className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {community.gallery.map((img) => (
                  <li key={img.src} className="relative aspect-[4/3] overflow-hidden">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 240px, 50vw" className="object-cover" />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ) : null}

        <section className="bg-paper py-16">
          <Container width="narrow">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-[28px] tracking-[0.04em]">Highlights</h2>
                <ul className="mt-4 space-y-3 font-body text-[16px] leading-7">
                  {community.highlights.map((h) => (
                    <li key={h} className="flex gap-3 before:mt-2.5 before:h-2 before:w-2 before:shrink-0 before:bg-accent before:content-['']">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-[28px] tracking-[0.04em]">Where it is</h2>
                <div className="mt-4">
                  <MapFallback label={`${community.name}, NY`} lat={community.lat} lng={community.lng} />
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-white py-16" aria-labelledby="community-listings">
          <Container width="narrow">
            <h2 id="community-listings" className="text-center text-[34px] tracking-[0.04em] text-primary sm:text-[42px]">
              Homes for sale in {community.name}
            </h2>
            <div className="mt-10">
              <ListingGrid listings={listings} brokerage={site.brokerage} idxUrl={site.idxSearchUrl} />
            </div>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={`/listings?q=${encodeURIComponent(community.name)}`}>All our listings in {community.name}</Button>
              <Button href={site.idxSearchUrl} external variant="outline-dark">
                Search every MLS listing
              </Button>
            </div>
          </Container>
        </section>

        <section className="bg-paper py-16">
          <Container width="narrow">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-[30px] tracking-[0.04em] sm:text-[36px]">Ask us about {community.name}</h2>
                <p className="mt-4 font-body text-[16px] leading-7 text-ink/85">
                  Thinking of buying or selling here? We can share recent sales, what is coming on the market, and what homes like yours have closed for.
                </p>
                <div className="mt-6">
                  <Button href="/communities">
                    Back to communities
                  </Button>
                </div>
              </div>
              <LeadForm type="contact" submitLabel="Send my question" hidden={{ communitySlug: community.slug, sourcePage: `/communities/${community.slug}` }} />
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
