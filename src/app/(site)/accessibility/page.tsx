import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "accessibility" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("accessibility");
}

export default async function AccessibilityPage() {
  const page = await getPage("accessibility");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/accessibility" />;
}
