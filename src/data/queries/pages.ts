import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db/client";
import type { StoredBlock } from "@/db/shapes";
import type { Block, Page } from "@/data/types";
import { imageOf, loadMedia } from "./media";

const { pages } = schema;

function blockMediaIds(blocks: StoredBlock[]): number[] {
  return blocks.flatMap((b) => ("image" in b && typeof b.image === "number" ? [b.image] : []));
}

/** Stored blocks (media ids) as the site's blocks (images). */
export function resolveBlocks(blocks: StoredBlock[], media: Awaited<ReturnType<typeof loadMedia>>): Block[] {
  return blocks.map((b): Block => {
    if (b.type === "imageText") return { ...b, image: imageOf(media, b.image) };
    if (b.type === "features") return { ...b, image: b.image ? imageOf(media, b.image) : undefined };
    return b;
  });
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
    hero: { image: imageOf(media, row.heroMediaId), title: row.heroTitle, subtitle: row.heroSubtitle ?? undefined, search: row.heroSearch },
    blocks: resolveBlocks(blocks, media),
    reviewStatus: row.reviewStatus,
    builtIn: row.builtIn,
    seoTitle: row.seoTitle ?? undefined,
    seoDescription: row.seoDescription ?? undefined,
  };
}
