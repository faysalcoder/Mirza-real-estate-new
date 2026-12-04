// The intro band. Its text is limited HTML from the Homepage settings (bold for the brand and areas only).
import { Container } from "@/components/ui/Container";

export function Intro({ html }: { html: string }) {
  return (
    <section className="bg-paper py-16" aria-label="Introduction">
      <Container width="narrow">
        <p
          className="display text-center text-[20px] leading-[1.6] tracking-[0.03em] text-[#2C2C2C] sm:text-[25px] sm:leading-[45px] [&_strong]:font-normal [&_strong]:text-ink"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </Container>
    </section>
  );
}
