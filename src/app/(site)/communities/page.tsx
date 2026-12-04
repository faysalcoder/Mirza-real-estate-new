import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { CommunityTile } from "@/components/communities/CommunityTile";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCommunities } from "@/data";

export const metadata: Metadata = {
  title: "Communities",
  description: "Guides to the Long Island and Queens communities the Mirza team serves, with homes for sale in each.",
};

export default async function CommunitiesPage() {
  const communities = await getCommunities();
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand
          image={{ src: "/images/stand-ins/community-garden-city.jpg", alt: "A main street in Garden City", width: 1800, height: 1200 }}
          title="Our communities"
          subtitle="Popular search areas on Long Island and in Queens"
        />
        <section className="bg-paper py-20">
          <Container width="narrow">
            <SectionHeading tone="primary">Explore the communities</SectionHeading>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {communities.map((c) => (
                <CommunityTile key={c.slug} community={c} overlay />
              ))}
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
