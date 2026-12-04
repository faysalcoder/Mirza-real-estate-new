import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "standard-operating-procedures" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("standard-operating-procedures");
}

export default async function SopPage() {
  const page = await getPage("standard-operating-procedures");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/standard-operating-procedures" />;
}
