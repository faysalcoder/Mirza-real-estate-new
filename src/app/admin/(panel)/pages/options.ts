import { asc } from "drizzle-orm";
import type { MediaItem } from "../media/actions";
import { db, schema } from "@/db/client";
import type { StoredBlock } from "@/db/shapes";
import { mediaItems } from "@/lib/admin/media-items";

/** Where each built-in page lives (their records keep a short slug). */
export const BUILT_IN_PATHS: Record<string, string> = { "seller-guide": "/sell/seller-guide", "why-list-with-us": "/sell/why-list-with-us" };
export const pagePath = (slug: string) => BUILT_IN_PATHS[slug] ?? `/${slug}`;

export async function pageOptions(blocks: StoredBlock[] = []) {
  const ids = blocks.flatMap((b) => (b.type === "cards" ? b.items.flatMap((i) => (i.image ? [i.image] : [])) : "image" in b && typeof b.image === "number" && b.image ? [b.image] : []));
  const [communities, team, items] = await Promise.all([
    db.select({ slug: schema.communities.slug, name: schema.communities.name }).from(schema.communities).orderBy(asc(schema.communities.name)),
    db.select({ slug: schema.teamMembers.slug, name: schema.teamMembers.name }).from(schema.teamMembers).orderBy(asc(schema.teamMembers.position)),
    mediaItems(ids),
  ]);
  return {
    communityOptions: communities.map((c) => ({ value: c.slug, label: c.name })),
    agentOptions: team.map((t) => ({ value: t.slug, label: t.name })),
    media: Object.fromEntries(items.map((m) => [m.id, m])) as Record<number, MediaItem>,
  };
}
