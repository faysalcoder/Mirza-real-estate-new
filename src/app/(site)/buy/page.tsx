import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "buy" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("buy");
}

export default async function BuyPage() {
  const page = await getPage("buy");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/buy" />;
}
