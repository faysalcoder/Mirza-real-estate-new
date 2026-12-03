import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { ContactBand } from "@/components/home/ContactBand";
import { CtaTiles } from "@/components/home/CtaTiles";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { PartnerTiles } from "@/components/home/PartnerTiles";
import { PostCard } from "@/components/blog/PostCard";
import { CommunityTile } from "@/components/communities/CommunityTile";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { ListingTabs } from "@/components/listings/ListingTabs";
import { PartnerCard } from "@/components/team/PartnerCard";
import { ReviewsSection } from "@/components/testimonials/ReviewsSection";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCommunities, getListings, getPosts, getSite, getTeam, getTestimonials } from "@/data";
import { JsonLd, jsonLd } from "@/lib/seo";

export default async function Home() {
  const [site, featured, all, communities, team, testimonials, posts] = await Promise.all([
    getSite(),
    getListings({ featured: true, limit: 6 }),
    getListings({ limit: 6 }),
    getCommunities(),
    getTeam(),
    getTestimonials({ approved: true }),
    getPosts({ limit: 3 }),
  ]);

  return (
    <>
      <Header variant="transparent" />
      <main id="main">
        <JsonLd data={jsonLd.realEstateAgent(site)} />
        <Hero
          brandName={site.brandName}
          tagline="Buy or sell your home on Long Island and in Queens with a team that answers the phone."
        />
        <Intro brandName={site.brandName} areas="Nassau County, Suffolk County and Queens" />
        <PartnerTiles site={site} />

        <section className="bg-paper py-20" aria-labelledby="listings-heading">
          <Container width="narrow">
            <SectionHeading tone="primary">
              <span id="listings-heading">Home listings</span>
            </SectionHeading>
            <div className="mt-8">
              <ListingTabs
                label="Home listings"
                tabs={[
                  {
                    id: "featured",
                    title: "Featured listings",
                    panel: <ListingGrid listings={featured} brokerage={site.brokerage} idxUrl={site.idxSearchUrl} />,
                    cta: featured.length ? <Button href="/listings">See more properties</Button> : null,
                  },
                  {
                    id: "all",
                    title: "All listings",
                    panel: <ListingGrid listings={all} brokerage={site.brokerage} idxUrl={site.idxSearchUrl} />,
                    cta: all.length ? <Button href="/listings">See all listings</Button> : null,
                  },
                ]}
              />
            </div>
          </Container>
        </section>

        <CtaTiles />

        <section className="bg-paper py-20" aria-labelledby="communities-heading">
          <Container>
            <SectionHeading tone="primary">
              <span id="communities-heading">Explore our communities</span>
            </SectionHeading>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {communities.map((c) => (
                <CommunityTile key={c.slug} community={c} />
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Button href="/communities" variant="outline-dark">
                See all communities
              </Button>
            </div>
          </Container>
        </section>

        <section className="bg-mist py-20" aria-labelledby="team-heading">
          <Container width="narrow">
            <SectionHeading tone="primary">
              <span id="team-heading">Meet the partners</span>
            </SectionHeading>
            <div className="mx-auto mt-12 grid max-w-3xl gap-12 sm:grid-cols-2">
              {team.map((m) => (
                <PartnerCard key={m.slug} member={m} />
              ))}
            </div>
            <p className="display mt-10 text-center text-[16px] tracking-[0.08em]">
              <Link href="/about/team" className="underline underline-offset-4 hover:text-primary">
                View the whole team
              </Link>
            </p>
          </Container>
        </section>

        <ReviewsSection testimonials={testimonials} />

        <section className="bg-paper py-20" aria-labelledby="blog-heading">
          <Container width="narrow">
            <SectionHeading>
              <span id="blog-heading">From the blog</span>
            </SectionHeading>
            <div className="mt-12">
              <Carousel ariaLabel="Latest posts" items={posts.map((p) => <PostCard key={p.slug} post={p} />)} />
            </div>
            <div className="mt-10 flex justify-center">
              <Button href="/blog" variant="outline-dark">
                Read all posts
              </Button>
            </div>
          </Container>
        </section>

        <ContactBand />
      </main>
    </>
  );
}
