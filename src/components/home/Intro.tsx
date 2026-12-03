import { Container } from "@/components/ui/Container";

export function Intro({ brandName, areas }: { brandName: string; areas: string }) {
  return (
    <section className="bg-paper py-16" aria-label="Introduction">
      <Container width="narrow">
        <p className="display text-center text-[20px] leading-[1.6] tracking-[0.03em] text-[#2C2C2C] sm:text-[25px] sm:leading-[45px]">
          <strong className="font-normal text-ink">{brandName}</strong> is your resource for buying and selling homes in{" "}
          <strong className="font-normal text-ink">{areas}</strong>, with on-site listings, a direct line to the team and
          everything you need to know about the market before you make your move.
        </p>
      </Container>
    </section>
  );
}
