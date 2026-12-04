import { asc, eq, inArray } from "drizzle-orm";
import type { MediaItem } from "@/app/admin/(panel)/media/actions";
import { db, schema } from "@/db/client";

const cols = { id: schema.media.id, url: schema.media.url, alt: schema.media.alt, width: schema.media.width, height: schema.media.height, mime: schema.media.mime, originalName: schema.media.originalName };

/** One library item for a picker's current value (null when none). */
export async function mediaItem(id: number | null | undefined): Promise<MediaItem | null> {
  if (!id) return null;
  const [m] = await db.select(cols).from(schema.media).where(eq(schema.media.id, id)).limit(1);
  return m ?? null;
}

/** Library items for a list of ids, in that order. */
export async function mediaItems(ids: number[]): Promise<MediaItem[]> {
  if (!ids.length) return [];
  const rows = await db.select(cols).from(schema.media).where(inArray(schema.media.id, ids)).orderBy(asc(schema.media.id));
  return ids.map((id) => rows.find((r) => r.id === id)).filter((r): r is MediaItem => Boolean(r));
}
