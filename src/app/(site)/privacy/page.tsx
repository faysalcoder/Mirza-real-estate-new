import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "privacy" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("privacy");
}

export default async function PrivacyPage() {
  const page = await getPage("privacy");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/privacy" />;
}
