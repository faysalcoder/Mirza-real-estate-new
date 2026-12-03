import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { PartnerCard } from "@/components/team/PartnerCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPage, getTeam } from "@/data";

export const metadata: Metadata = {
  title: "About the Mirza team",
  description: "A family real estate team based in Manhasset, serving Nassau, Suffolk and Queens.",
};

export default async function AboutPage() {
  const [page, team] = await Promise.all([getPage("about"), getTeam()]);
  if (!page) notFound();
  return (
    <PageFromBlocks page={page}>
      <section className="bg-mist py-20">
        <Container width="narrow">
          <SectionHeading tone="primary">The partners</SectionHeading>
          <div className="mx-auto mt-12 grid max-w-3xl gap-12 sm:grid-cols-2">
            {team.map((m) => (
              <PartnerCard key={m.slug} member={m} />
            ))}
          </div>
        </Container>
      </section>
    </PageFromBlocks>
  );
}
