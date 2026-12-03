import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { ReviewCard } from "@/components/testimonials/ReviewCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getTeam, getTestimonials } from "@/data";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Ratings and reviews from clients of the Mirza team.",
};

export default async function TestimonialsPage(props: PageProps<"/about/testimonials">) {
  const team = await getTeam();
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand
          image={{ src: "/images/stand-ins/band-living.jpg", alt: "A family living room", width: 1800, height: 1200 }}
          title="What our clients have to say"
        />
        <section className="bg-white py-16">
          <Container width="narrow">
            <SectionHeading underline>Ratings and reviews</SectionHeading>
            <Suspense fallback={null}>
              <Reviews searchParams={props.searchParams} team={team} />
            </Suspense>
          </Container>
        </section>
      </main>
    </>
  );
}

async function Reviews({
  searchParams,
  team,
}: {
  searchParams: PageProps<"/about/testimonials">["searchParams"];
  team: Awaited<ReturnType<typeof getTeam>>;
}) {
  const raw = await searchParams;
  const agent = Array.isArray(raw.agent) ? raw.agent[0] : raw.agent;
  const reviews = await getTestimonials({ approved: true, agentSlug: agent || undefined });
  const chip = "display px-4 py-2 text-[13px] tracking-[0.08em]";
  return (
    <>
      <p className="display mt-8 text-[14px] tracking-[0.1em] text-ink/60">Agent name:</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Link href="/about/testimonials" className={`${chip} ${!agent ? "bg-primary text-white" : "bg-mist hover:bg-line"}`}>
          All agents
        </Link>
        {team.map((m) => (
          <Link key={m.slug} href={`/about/testimonials?agent=${m.slug}`} className={`${chip} ${agent === m.slug ? "bg-primary text-white" : "bg-mist hover:bg-line"}`}>
            {m.name}
          </Link>
        ))}
      </div>

      {reviews.length === 0 ? (
        <div className="mt-12 bg-paper p-10 text-center">
          <p className="display text-[22px] tracking-[0.04em]">Reviews are on the way</p>
          <p className="mx-auto mt-3 max-w-xl font-body text-[16px] leading-7 text-ink/80">
            We are adding our clients&apos; reviews from Zillow and Google. If we have worked together, we would be grateful for yours.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {reviews.map((t) => (
            <ReviewCard key={t.id} testimonial={t} full />
          ))}
        </div>
      )}

      <div className="mt-12 flex flex-col items-center gap-3">
        <p className="display text-[16px] tracking-[0.06em]">Worked with us? Tell others how it went.</p>
        <div className="flex flex-wrap justify-center gap-3">
          {team.map((m) => (
            <Button key={m.slug} href={m.reviewUrl ?? `/contact?topic=review&agent=${m.slug}`} size="sm">
              Write a review for {m.name.split(" ")[0]}
            </Button>
          ))}
        </div>
      </div>
    </>
  );
}
