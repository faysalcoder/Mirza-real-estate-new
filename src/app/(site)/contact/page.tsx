import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "contact" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("contact");
}

export default async function ContactPage() {
  const page = await getPage("contact");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/contact" />;
}
