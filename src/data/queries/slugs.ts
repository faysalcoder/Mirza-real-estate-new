import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db/client";
import type { PostCategory } from "@/data/types";

export const postCategories: PostCategory[] = ["buyer", "seller", "homeowner", "market"];

export type SlugKind = "listing" | "community" | "post" | "team" | "category" | "page";

/**
 * Cheap, uncached existence check for src/proxy.ts, which answers unknown slugs with a real 404 before the
 * Cache Components shell streams a 200. One indexed SELECT on the published rows.
 */
export async function slugExists(kind: SlugKind, slug: string): Promise<boolean> {
  const { listings, communities, posts, teamMembers, pages } = schema;
  const found = async (q: Promise<unknown[]>) => (await q).length > 0;
  switch (kind) {
    case "category":
      return (postCategories as string[]).includes(slug);
    case "listing":
      return found(db.select({ id: listings.id }).from(listings).where(and(eq(listings.slug, slug), eq(listings.published, true))).limit(1));
    case "community":
      return found(db.select({ id: communities.id }).from(communities).where(and(eq(communities.slug, slug), eq(communities.published, true))).limit(1));
    case "post":
      return found(db.select({ id: posts.id }).from(posts).where(and(eq(posts.slug, slug), eq(posts.published, true))).limit(1));
    case "page":
      return found(db.select({ id: pages.id }).from(pages).where(and(eq(pages.slug, slug), eq(pages.published, true), eq(pages.builtIn, false))).limit(1));
    case "team":
      return found(db.select({ id: teamMembers.id }).from(teamMembers).where(and(eq(teamMembers.slug, slug), eq(teamMembers.active, true))).limit(1));
  }
}
