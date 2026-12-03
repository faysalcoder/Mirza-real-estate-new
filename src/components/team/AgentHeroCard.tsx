import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { TeamMember } from "@/data/types";

// Model recipe: a dark card about 980 x 310 over the hero photo, portrait 240 x 240, name 26px, four buttons.
export function AgentHeroCard({ member }: { member: TeamMember }) {
  const tel = member.phone.replace(/\s/g, "");
  return (
    <section className="relative pt-[72px] lg:pt-[95px]">
      <Image src="/images/stand-ins/band-kitchen.jpg" alt="" fill sizes="100vw" className="object-cover" aria-hidden="true" />
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      <Container className="relative z-10 py-14">
        <div className="mx-auto grid max-w-[980px] gap-8 bg-ink/85 p-6 text-white shadow-card sm:p-8 md:grid-cols-[240px_1fr]">
          <Image src={member.photo.src} alt={member.photo.alt} width={member.photo.width} height={member.photo.height} sizes="240px" className="mx-auto aspect-square w-full max-w-[240px] object-cover object-top md:mx-0" />
          <div className="text-center md:text-left">
            <h1 className="text-[26px] tracking-[0.06em]">{member.name}</h1>
            <p className="display mt-1 text-[16px] tracking-[0.1em] text-accent">{member.title}</p>
            <dl className="display mt-5 space-y-1 text-[15px] tracking-[0.06em]">
              <div className="flex justify-center gap-2 md:justify-start"><dt className="sr-only">Phone</dt><dd><a href={`tel:${tel}`} className="hover:text-accent">{member.phone}</a></dd></div>
              <div className="flex justify-center gap-2 md:justify-start"><dt className="sr-only">Email</dt><dd><a href={`mailto:${member.email}`} className="hover:text-accent">{member.email}</a></dd></div>
              {member.license ? <div className="flex justify-center gap-2 md:justify-start"><dt>Licensing:</dt><dd>{member.license}</dd></div> : null}
              {member.languages ? <div className="flex justify-center gap-2 md:justify-start"><dt>Languages:</dt><dd>{member.languages.join(", ")}</dd></div> : null}
            </dl>
            <div data-agent-actions className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start [&>a]:whitespace-nowrap">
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
