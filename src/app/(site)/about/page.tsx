import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "about" page in the dashboard (Pages), including its team section.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("about");
}

export default async function AboutPage() {
  const page = await getPage("about");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/about" />;
}
