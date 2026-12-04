import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/LeadForm";
import { Header } from "@/components/layout/Header";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { HeroSearch } from "@/components/home/HeroSearch";
import { AgentHeroCard } from "@/components/team/AgentHeroCard";
import { ReviewCard } from "@/components/testimonials/ReviewCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getListings, getSite, getTeam, getTeamMember, getTestimonials } from "@/data";
import { RichText } from "@/components/ui/RichText";
import { atLeastOne } from "@/lib/static-params";

export async function generateStaticParams() {
  return atLeastOne((await getTeam()).map((m) => ({ slug: m.slug })), { slug: "none" });
}

export async function generateMetadata(props: PageProps<"/about/team/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const m = await getTeamMember(slug);
  if (!m) return { title: "Agent not found" };
  return { title: `${m.name}, ${m.title}`, description: m.shortBio };
}

export default async function AgentPage(props: PageProps<"/about/team/[slug]">) {
  const { slug } = await props.params;
  const member = await getTeamMember(slug);
  if (!member) notFound();
  const [site, listings, reviews] = await Promise.all([
    getSite(),
    getListings({ agentSlug: member.slug }),
    getTestimonials({ approved: true, agentSlug: member.slug }),
  ]);
  const first = member.name.split(" ")[0];

  return (
    <>
      <Header />
      <main id="main">
        <AgentHeroCard member={member} />

        <section className="bg-paper py-12">
          <Container width="narrow">
            <div data-agent-search className="bg-white p-6 text-center shadow-card sm:p-10">
              <h2 className="text-[28px] tracking-[0.04em] text-primary sm:text-[34px]">Begin your search below</h2>
              <div className="mt-6 flex justify-center">
                <HeroSearch className="border border-line" />
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-white py-16">
          <Container width="tight">
            <h2 className="text-[28px] tracking-[0.04em]">About {first}</h2>
            <RichText html={member.bio} className="mt-5 space-y-5 font-body text-[17px] leading-8 text-ink/85" />
          </Container>
        </section>

        {reviews.length > 0 ? (
          <section className="bg-paper py-16" aria-labelledby="agent-reviews">
            <Container width="narrow">
              <h2 id="agent-reviews" className="text-center text-[34px] tracking-[0.04em] text-primary">
                What {first}&apos;s clients say
              </h2>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {reviews.slice(0, 4).map((t) => (
                  <ReviewCard key={t.id} testimonial={t} />
                ))}
              </div>
              <div className="mt-8 flex justify-center">
                <Button href={`/about/testimonials?agent=${member.slug}`} variant="outline-dark">
                  Read all of {first}&apos;s reviews
                </Button>
              </div>
            </Container>
          </section>
        ) : null}

        <section className="bg-paper py-16" aria-labelledby="agent-listings">
          <Container width="narrow">
            <h2 id="agent-listings" className="text-center text-[34px] tracking-[0.04em] text-primary">
              {first}&apos;s listings
            </h2>
            <div className="mt-10">
              <ListingGrid listings={listings} brokerage={site.brokerage} idxUrl={site.idxSearchUrl} />
            </div>
          </Container>
        </section>

        <section className="bg-white py-16" id="contact">
          <Container width="narrow">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-[30px] tracking-[0.04em] sm:text-[36px]">Contact {first}</h2>
                <p className="mt-4 font-body text-[16px] leading-7 text-ink/85">{member.shortBio}</p>
                <p className="display mt-6 text-[16px] tracking-[0.06em]">
                  <a href={`tel:${member.phone.replace(/\s/g, "")}`} className="text-primary underline underline-offset-4">{member.phone}</a>
                  <br />
                  <a href={`mailto:${member.email}`} className="text-primary underline underline-offset-4">{member.email}</a>
                </p>
              </div>
              <LeadForm type="contact" submitLabel={`Send a message to ${first}`} hidden={{ agentSlug: member.slug, sourcePage: `/about/team/${member.slug}` }} />
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
