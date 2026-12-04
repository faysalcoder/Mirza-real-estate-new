import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";
import { pageMetadata } from "@/lib/page-metadata";

// Content comes from the "consulting" page in the dashboard (Pages).
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("consulting");
}

export default async function ConsultingPage() {
  const page = await getPage("consulting");
  if (!page) notFound();
  return <PageFromBlocks page={page} path="/consulting" />;
}
