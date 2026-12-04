import { eq, like, or } from "drizzle-orm";
import { imageSize } from "image-size";
import { db, schema } from "@/db/client";
import type { HomepageValue, StoredBlock } from "@/db/shapes";

export const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};
export const PDF_TYPE = "application/pdf";
const MB = 1024 * 1024;

export type CheckedUpload =
  | { ok: true; mime: string; width: number | null; height: number | null }
  | { ok: false; error: string };

/** The upload rules from the plan's Global Constraints, with messages for the client. */
export function checkUpload(file: { name: string; type: string; size: number; bytes: Uint8Array }, alt: string): CheckedUpload {
  const ext = file.name.toLowerCase().match(/\.[a-z0-9]+$/)?.[0] ?? "";
  const isImage = Boolean(IMAGE_TYPES[file.type]) && [".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(ext);
  const isPdf = file.type === PDF_TYPE && ext === ".pdf";
  if (!isImage && !isPdf) return { ok: false, error: "Use a JPEG, PNG, WebP or AVIF image, or a PDF." };
  if (isImage && file.size > 10 * MB) return { ok: false, error: "This image is larger than 10 MB. Use a smaller one." };
  if (isPdf && file.size > 20 * MB) return { ok: false, error: "This PDF is larger than 20 MB. Use a smaller one." };
  if (isImage && !alt.trim()) return { ok: false, error: "Describe the image for people who cannot see it." };
  if (!isImage) return { ok: true, mime: PDF_TYPE, width: null, height: null };
  try {
    const dims = imageSize(file.bytes);
    return { ok: true, mime: file.type, width: dims.width ?? null, height: dims.height ?? null };
  } catch {
    return { ok: false, error: "This file is not a readable image." };
  }
}

function idsInBlocks(blocks: StoredBlock[]): number[] {
  return blocks.flatMap((b) => {
    if (b.type === "cards") return b.items.flatMap((i) => (i.image ? [i.image] : []));
    return "image" in b && typeof b.image === "number" ? [b.image] : [];
  });
}

/** Everywhere a file is used, in words the client understands ("Community: Manhasset"). Empty when unused. */
export async function mediaUsage(id: number): Promise<string[]> {
  const s = schema;
  const [file] = await db.select().from(s.media).where(eq(s.media.id, id)).limit(1);
  if (!file) return [];
  const inText = `%${file.url}%`;
  const [listingRows, communityRows, galleryRows, teamRows, postRows, pageRows, resourceRows, homeRow] = await Promise.all([
    db
      .select({ title: s.listings.title })
      .from(s.listings)
      .leftJoin(s.listingImages, eq(s.listingImages.listingId, s.listings.id))
      .where(or(eq(s.listingImages.mediaId, id), like(s.listings.descriptionHtml, inText))),
    db
      .select({ name: s.communities.name })
      .from(s.communities)
      .where(or(eq(s.communities.heroMediaId, id), like(s.communities.introHtml, inText))),
    db
      .select({ name: s.communities.name })
      .from(s.communityImages)
      .innerJoin(s.communities, eq(s.communities.id, s.communityImages.communityId))
      .where(eq(s.communityImages.mediaId, id)),
    db.select({ name: s.teamMembers.name }).from(s.teamMembers).where(or(eq(s.teamMembers.photoMediaId, id), like(s.teamMembers.bioHtml, inText))),
    db.select({ title: s.posts.title }).from(s.posts).where(or(eq(s.posts.coverMediaId, id), like(s.posts.bodyHtml, inText))),
    db.select({ title: s.pages.title, heroMediaId: s.pages.heroMediaId, blocks: s.pages.blocks }).from(s.pages),
    db.select({ title: s.resources.title }).from(s.resources).where(eq(s.resources.mediaId, id)),
    db.select({ value: s.settings.value }).from(s.settings).where(eq(s.settings.key, "homepage")),
  ]);
  const uses = new Set<string>();
  for (const r of listingRows) uses.add(`Listing: ${r.title}`);
  for (const r of [...communityRows, ...galleryRows]) uses.add(`Community: ${r.name}`);
  for (const r of teamRows) uses.add(`Team member: ${r.name}`);
  for (const r of postRows) uses.add(`Blog post: ${r.title}`);
  for (const p of pageRows) {
    const blocks = p.blocks as StoredBlock[];
    if (p.heroMediaId === id || idsInBlocks(blocks).includes(id) || JSON.stringify(blocks).includes(file.url)) uses.add(`Page: ${p.title}`);
  }
  for (const r of resourceRows) uses.add(`Form or resource: ${r.title}`);
  const home = homeRow[0]?.value as HomepageValue | undefined;
  if (home && [home.hero.image, home.ctas.image, home.contactBand.image, ...home.tools.tiles.map((t) => t.image)].includes(id)) uses.add("Homepage");
  return [...uses];
}
