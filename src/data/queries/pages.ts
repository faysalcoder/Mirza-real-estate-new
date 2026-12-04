import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db/client";
import type { StoredBlock } from "@/db/shapes";
import type { Block, Page } from "@/data/types";
import { imageOf, loadMedia } from "./media";

const { pages } = schema;

function blockMediaIds(blocks: StoredBlock[]): number[] {
  return blocks.flatMap((b) => {
    if (b.type === "cards") return b.items.flatMap((i) => (i.image ? [i.image] : []));
    return "image" in b && typeof b.image === "number" ? [b.image] : [];
  });
}

/** Stored blocks (media ids) as the site's blocks (images). */
export function resolveBlocks(blocks: StoredBlock[], media: Awaited<ReturnType<typeof loadMedia>>): Block[] {
  return blocks.map((b): Block => {
    if (b.type === "imageText") return { ...b, image: imageOf(media, b.image) };
    if (b.type === "features") return { ...b, image: b.image ? imageOf(media, b.image) : undefined };
    if (b.type === "cards") return { ...b, items: b.items.map((i) => ({ ...i, image: i.image ? imageOf(media, i.image) : undefined })) };
    return b;
  });
}

/** Published pages the client created (not the built-in ones), for their routes and the sitemap. */
export async function queryClientPages(): Promise<{ slug: string; title: string }[]> {
  return db
    .select({ slug: pages.slug, title: pages.title })
    .from(pages)
    .where(and(eq(pages.published, true), eq(pages.builtIn, false)))
    .orderBy(pages.slug);
}

export async function queryPage(slug: string, opts: { includeDrafts?: boolean } = {}): Promise<Page | null> {
  const where = opts.includeDrafts ? eq(pages.slug, slug) : and(eq(pages.slug, slug), eq(pages.published, true));
  const [row] = await db.select().from(pages).where(where).limit(1);
  if (!row) return null;
  const blocks = row.blocks as StoredBlock[];
  const media = await loadMedia([row.heroMediaId, ...blockMediaIds(blocks)]);
  return {
    slug: row.slug,
    title: row.title,
    description: row.description,
    hero: {
      image: row.heroMediaId ? imageOf(media, row.heroMediaId) : undefined,
      title: row.heroTitle,
      subtitle: row.heroSubtitle ?? undefined,
      search: row.heroSearch,
      buttons: row.heroButtons ?? undefined,
    },
    blocks: resolveBlocks(blocks, media),
    reviewStatus: row.reviewStatus,
    builtIn: row.builtIn,
    seoTitle: row.seoTitle ?? undefined,
    seoDescription: row.seoDescription ?? undefined,
  };
}
