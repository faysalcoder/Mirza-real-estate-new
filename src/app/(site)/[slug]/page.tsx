import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getClientPages, getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";
import { atLeastOne } from "@/lib/static-params";

// Pages the client creates in the dashboard, at /<web address>. Built-in routes (/buy, /contact…) are matched
// before this one, and their pages are never served here.
export async function generateStaticParams() {
  return atLeastOne((await getClientPages()).map((p) => ({ slug: p.slug })), { slug: "none" });
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return pageMetadata((await props.params).slug);
}

export default async function ClientPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const page = await getPage(slug);
  if (!page || page.builtIn) notFound();
  return <PageFromBlocks page={page} path={`/${slug}`} />;
}
