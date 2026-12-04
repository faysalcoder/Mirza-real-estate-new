import { inArray, isNotNull } from "drizzle-orm";
import { db, schema } from "@/db/client";
import type { Image } from "@/data/types";

type MediaRow = typeof schema.media.$inferSelect;

export function toImage(m: MediaRow, alt?: string): Image {
  return { src: m.url, alt: alt ?? m.alt, width: m.width ?? 1600, height: m.height ?? 1067 };
}

/** Media rows by id, for turning stored ids into `Image`s in one query. */
export async function loadMedia(ids: (number | null | undefined)[]): Promise<Map<number, MediaRow>> {
  const wanted = [...new Set(ids.filter((id): id is number => typeof id === "number"))];
  if (wanted.length === 0) return new Map();
  const rows = await db.select().from(schema.media).where(inArray(schema.media.id, wanted));
  return new Map(rows.map((r) => [r.id, r]));
}

/** An `Image` for a stored id; a transparent placeholder if the file was removed, so pages never crash. */
export function imageOf(map: Map<number, MediaRow>, id: number | null | undefined): Image {
  const m = id ? map.get(id) : undefined;
  return m ? toImage(m) : { src: "/images/logo.png", alt: "", width: 315, height: 345 };
}

export type Credit = { file: string; credit: string; licence: string | null; sourceUrl: string | null };

/** Library files that carry a credit (stand-ins from Wikimedia and any credited upload), for /credits. */
export async function queryCredits(): Promise<Credit[]> {
  const rows = await db
    .select({ file: schema.media.originalName, credit: schema.media.credit, licence: schema.media.licence, sourceUrl: schema.media.sourceUrl })
    .from(schema.media)
    .where(isNotNull(schema.media.credit))
    .orderBy(schema.media.originalName);
  return rows.map((r) => ({ ...r, credit: r.credit ?? "" }));
}
