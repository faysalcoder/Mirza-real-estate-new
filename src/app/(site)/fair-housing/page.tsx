import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "fair-housing" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("fair-housing");
}

export default async function FairHousingPage() {
  const page = await getPage("fair-housing");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/fair-housing" />;
}
