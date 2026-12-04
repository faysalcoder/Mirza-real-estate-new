import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "why-list-with-us" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("why-list-with-us");
}

export default async function WhyListPage() {
  const page = await getPage("why-list-with-us");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/sell/why-list-with-us" titleBand="Why list with the Mirza team" />;
}
