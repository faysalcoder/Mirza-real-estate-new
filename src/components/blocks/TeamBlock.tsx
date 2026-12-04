import { PartnerCard } from "@/components/team/PartnerCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getTeam } from "@/data";

/** The active team members as partner cards. */
export async function TeamBlock({ heading, band }: { heading: string; band: string }) {
  const team = await getTeam();
  return (
    <section className={`${band} py-20`}>
      <Container width="narrow">
        <SectionHeading tone="primary">{heading}</SectionHeading>
        <div className="mx-auto mt-12 grid max-w-3xl gap-12 sm:grid-cols-2">
          {team.map((m) => (
            <PartnerCard key={m.slug} member={m} />
          ))}
        </div>
      </Container>
    </section>
  );
}
