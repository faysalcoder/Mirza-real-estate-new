import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "seller-guide" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("seller-guide");
}

export default async function SellerGuidePage() {
  const page = await getPage("seller-guide");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/sell/seller-guide" />;
}
