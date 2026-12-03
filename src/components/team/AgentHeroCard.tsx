import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { TeamMember } from "@/data/types";

export function AgentHeroCard({ member }: { member: TeamMember }) {
  const tel = member.phone.replace(/\s/g, "");
  return (
    <section className="relative pt-[72px] lg:pt-[95px]">
      <Image src="/images/stand-ins/band-kitchen.jpg" alt="" fill sizes="100vw" className="object-cover" aria-hidden="true" />
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      <Container width="narrow" className="relative z-10 py-14">
        <div className="grid gap-8 bg-ink/85 p-6 text-white shadow-card sm:p-10 md:grid-cols-[240px_1fr]">
          <Image src={member.photo.src} alt={member.photo.alt} width={member.photo.width} height={member.photo.height} sizes="240px" className="aspect-square w-full max-w-[240px] object-cover object-top" />
          <div>
            <h1 className="text-[30px] tracking-[0.04em] sm:text-[36px]">{member.name}</h1>
            <p className="display mt-1 text-[16px] tracking-[0.1em] text-accent">{member.title}</p>
            <dl className="display mt-5 space-y-1 text-[15px] tracking-[0.06em]">
              <div className="flex gap-2"><dt className="sr-only">Phone</dt><dd><a href={`tel:${tel}`} className="hover:text-accent">{member.phone}</a></dd></div>
              <div className="flex gap-2"><dt className="sr-only">Email</dt><dd><a href={`mailto:${member.email}`} className="hover:text-accent">{member.email}</a></dd></div>
              {member.license ? <div className="flex gap-2"><dt>Licensing:</dt><dd>{member.license}</dd></div> : null}
              {member.languages ? <div className="flex gap-2"><dt>Languages:</dt><dd>{member.languages.join(", ")}</dd></div> : null}
            </dl>
            <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <Button href={member.reviewUrl ?? `/contact?topic=review&agent=${member.slug}`} size="sm">Write me a review</Button>
              <Button href={`tel:${tel}`} size="sm" external={false}>Call me</Button>
              <Button href={`mailto:${member.email}`} size="sm">Email me</Button>
              <Button href="/sell/home-valuation" size="sm">Home valuation</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
