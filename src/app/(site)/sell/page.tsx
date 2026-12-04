import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "sell" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("sell");
}

export default async function SellPage() {
  const page = await getPage("sell");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/sell" />;
}
