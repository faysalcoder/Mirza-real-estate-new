import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFromBlocks } from "@/components/blocks/PageFromBlocks";
import { getPage } from "@/data";

export const metadata: Metadata = {
  title: "Seller guide",
  description: "A guide to selling your home with the Mirza team: the five factors that set your price, preparing the house, and the questions we ask before we list.",
};

export default async function SellerGuidePage() {
  const page = await getPage("seller-guide");
  if (!page) notFound();
  return <PageFromBlocks page={page} />;
}
