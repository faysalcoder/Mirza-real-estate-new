import { z } from "zod";
import { postCategories } from "@/db/schema/content";
import { mediaId, optionalSlug, optionalText, requiredText, stringList } from "./fields";

export const postSchema = z.object({
  title: requiredText("Enter a title", 200),
  category: z.enum(postCategories, { error: "Choose a category" }),
  coverMediaId: mediaId(),
  excerpt: requiredText("Write a sentence or two for the post cards", 600),
  bodyHtml: z.preprocess((v) => (typeof v === "string" ? v : ""), z.string().max(200_000, "The article is too long.")),
  authorId: z.preprocess((v) => (v === "" || v == null ? undefined : Number(v)), z.number().int().positive().optional()),
  publishedAt: z.preprocess((v) => (typeof v === "string" && v.trim() ? v.trim() : undefined), z.string({ error: "Enter the publish date" }).regex(/^\d{4}-\d{2}-\d{2}$/, "Use a date like 2026-12-31.")),
  tags: stringList(60),
  seoTitle: optionalText(160),
  seoDescription: optionalText(320),
  slug: optionalSlug(),
});
