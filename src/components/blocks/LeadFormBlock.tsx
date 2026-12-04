import { LeadForm } from "@/components/forms/LeadForm";
import { Container } from "@/components/ui/Container";
import { getSite } from "@/data";
import type { Block } from "@/data/types";

type LeadFormBlockData = Extract<Block, { type: "leadForm" }>;

/** A heading, intro and optional FAQ beside a lead form ("split"), or the form alone under its heading ("stacked"). */
export async function LeadFormBlock({ block, band, path }: { block: LeadFormBlockData; band: string; path: string }) {
  const site = await getSite();
  const form = (
    <LeadForm
      type={block.formType}
      submitLabel={block.submitLabel}
      fields={block.fields?.length ? block.fields : undefined}
      tone={band === "bg-paper" ? "light" : "paper"}
      hidden={{ sourcePage: path }}
    />
  );
  if (block.layout === "stacked") {
    return (
      <section className={`${band} py-16`}>
        <Container width="tight">
          {block.heading ? <h2 className="mb-6 text-center text-[30px] tracking-[0.04em] sm:text-[36px]">{block.heading}</h2> : null}
          {form}
        </Container>
      </section>
    );
  }
  return (
    <section className={`${band} py-20`}>
      <Container width="narrow">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[34px] tracking-[0.04em] sm:text-[42px]">{block.heading}</h2>
            {block.intro ? <p className="mt-4 font-body text-[17px] leading-8 text-ink/85">{block.intro}</p> : null}
            {block.showPhone ? (
              <p className="display mt-6 text-[16px] tracking-[0.06em]">
                Or call{" "}
                <a href={`tel:${site.sms}`} className="text-primary underline underline-offset-4">
                  {site.phoneDisplay}
                </a>
              </p>
            ) : null}
            {block.faq?.length ? (
              <div className="mt-8">
                {block.faqHeading ? <h3 className="text-[24px] tracking-[0.04em]">{block.faqHeading}</h3> : null}
                <dl className="mt-4 space-y-5">
                  {block.faq.map((f) => (
                    <div key={f.q}>
                      <dt className="display text-[18px] tracking-[0.04em]">{f.q}</dt>
                      <dd className="mt-1 font-body text-[15px] leading-7 text-ink/80">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>
          {form}
        </div>
      </Container>
    </section>
  );
}
