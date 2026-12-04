import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { TeamGrid } from "@/components/team/TeamGrid";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { getTeam } from "@/data";

export const metadata: Metadata = {
  title: "Meet the team",
  description: "The licensed agents of the Mirza team, serving Long Island and Queens.",
};

export default async function TeamPage() {
  const team = await getTeam();
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand
          image={{ src: "/images/stand-ins/hero-manhasset.jpg", alt: "A street in Manhasset", width: 1800, height: 1200 }}
          title="Meet the team"
          subtitle="Licensed agents serving Nassau County, Suffolk County and Queens, with a direct line to each of us."
        />
        <section className="bg-white py-20">
          <Container width="narrow">
            <TeamGrid team={team} />
          </Container>
        </section>
      </main>
    </>
  );
}
