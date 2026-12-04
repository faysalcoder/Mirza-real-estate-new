import { and, eq, like, ne, or } from "drizzle-orm";
import { db, schema } from "@/db/client";

/** A web address from a title or street address: lowercase letters, numbers and single dashes. */
export function slugify(text: string): string {
  const s = text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return s || "item";
}

const tables = {
  listings: schema.listings,
  communities: schema.communities,
  posts: schema.posts,
  pages: schema.pages,
  team_members: schema.teamMembers,
} as const;

export type SluggedTable = keyof typeof tables;

/** `base`, or `base-2`, `base-3`… if another item already uses it. `exceptId` is the item being edited. */
export async function uniqueSlug(table: SluggedTable, base: string, exceptId?: number): Promise<string> {
  const t = tables[table];
  const rows = await db
    .select({ slug: t.slug })
    .from(t)
    .where(and(or(eq(t.slug, base), like(t.slug, `${base}-%`)), exceptId ? ne(t.id, exceptId) : undefined));
  const taken = new Set(rows.map((r) => r.slug));
  if (!taken.has(base)) return base;
  for (let n = 2; ; n++) if (!taken.has(`${base}-${n}`)) return `${base}-${n}`;
}
