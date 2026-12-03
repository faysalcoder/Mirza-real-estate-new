import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";

export const metadata: Metadata = {
  title: "Why list with us",
  description: "A complete marketing solution, outstanding service and transparency from listing to closing.",
};

export default async function WhyListPage() {
  const page = await getPage("why-list-with-us");
  if (!page) notFound();
  return <PageFromBlocks page={page} titleBand="Why list with the Mirza team" />;
}
