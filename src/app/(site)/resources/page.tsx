import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { HeroBand } from "@/components/ui/HeroBand";
import { getResources } from "@/data";
import type { Resource, ResourceCategory } from "@/data/types";

export const metadata: Metadata = {
  title: "Resources",
  description: "Seller and buyer guides, New York real estate forms and disclosures, and tools from the Mirza team.",
};

const sections: { category: ResourceCategory; title: string; intro: string }[] = [
  { category: "seller", title: "Seller resources", intro: "How we price, prepare and market your home, and what we ask of every buyer." },
  { category: "buyer", title: "Buyer resources", intro: "From pre-approval to closing day." },
  { category: "compliance", title: "Forms and disclosures", intro: "The New York State forms you will see in a sale. Read them before we meet, or ask us to walk through them with you." },
  { category: "tools", title: "Tools", intro: "Search, estimate and finance, through our partners." },
];

function ResourceRow({ r }: { r: Resource }) {
  const href = r.file ?? r.url ?? "#";
  const external = Boolean(r.file) || /^https?:/.test(href);
  const Icon = r.file ? Download : ExternalLink;
  const inner = (
    <>
      <Icon className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
      <span>
        <span className="display block text-[18px] tracking-[0.04em] text-primary group-hover:underline">{r.title}</span>
        <span className="mt-1 block font-body text-[14px] leading-6 text-ink/75">{r.description}</span>
      </span>
    </>
  );
  return (
    <li className="flex p-5">
      {external ? (
        <a href={href} className="group flex gap-4" target="_blank" rel="noopener noreferrer">
          {inner}
        </a>
      ) : (
        <Link href={href} className="group flex gap-4">
          {inner}
        </Link>
      )}
    </li>
  );
}

export default async function ResourcesPage() {
  const resources = await getResources();
  return (
    <>
      <Header />
      <main id="main">
        <HeroBand image={{ src: "/images/stand-ins/post-keys.jpg", alt: "A brick home", width: 1800, height: 1200 }} title="Resources" subtitle="Guides, forms and tools for buyers and sellers in New York." />
        <section className="bg-paper py-16">
          <Container width="narrow">
            <div className="grid gap-10 md:grid-cols-2">
              {sections.map((s) => (
                <div key={s.category}>
                  <h2 className="text-[28px] tracking-[0.04em]">{s.title}</h2>
                  <p className="mt-2 font-body text-[15px] leading-7 text-ink/75">{s.intro}</p>
                  <ul className="mt-4 divide-y divide-line bg-white shadow-card">
                    {resources.filter((r) => r.category === s.category).map((r) => (
                      <ResourceRow key={r.id} r={r} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
