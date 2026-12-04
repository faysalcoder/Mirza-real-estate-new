import type { Metadata } from "next";
import { getPage } from "@/data";

/** Title and description for a database page: its SEO fields when set, otherwise its title and summary. */
export async function pageMetadata(slug: string): Promise<Metadata> {
  const page = await getPage(slug);
  if (!page) return { title: "Page not found" };
  return { title: page.seoTitle || page.title, description: page.seoDescription || page.description };
}
