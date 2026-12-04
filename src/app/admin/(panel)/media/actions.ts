"use server";

import { desc, eq, like, or, sql } from "drizzle-orm";
import type { AnyMySqlColumn } from "drizzle-orm/mysql-core";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db/client";
import type { StoredBlock } from "@/db/shapes";
import { TAGS } from "@/data/tags";
import { requireUser } from "@/lib/admin/guard";
import { checkUpload, mediaUsage, PDF_TYPE } from "@/lib/admin/media";
import type { ActionResult } from "@/lib/admin/types";
import { storage } from "@/lib/storage";

const { media } = schema;

export type MediaItem = { id: number; url: string; alt: string; width: number | null; height: number | null; mime: string; originalName: string };

/** A file change can show anywhere on the site, so every public cache tag is refreshed. */
function refreshSite() {
  for (const tag of TAGS) updateTag(tag);
}

async function readFile(formData: FormData) {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return null;
  return { name: file.name, type: file.type, size: file.size, bytes: new Uint8Array(await file.arrayBuffer()) };
}

export async function uploadMedia(_prev: ActionResult<{ id: number }> | null, formData: FormData): Promise<ActionResult<{ id: number }>> {
  const user = await requireUser();
  const file = await readFile(formData);
  if (!file) return { ok: false, error: "Choose a file to upload." };
  const alt = String(formData.get("alt") ?? "").trim();
  const checked = checkUpload(file, alt);
  if (!checked.ok) return { ok: false, error: checked.error };
  const stored = await storage.put(file);
  const [res] = await db.insert(media).values({
    path: stored.path,
    url: stored.url,
    originalName: file.name.slice(0, 255),
    mime: checked.mime,
    size: file.size,
    width: checked.width,
    height: checked.height,
    alt: checked.mime === PDF_TYPE ? alt : alt.slice(0, 255),
    updatedBy: user.id,
  });
  revalidatePath("/admin/media");
  return { ok: true, data: { id: res.insertId }, message: "Uploaded." };
}

export async function updateMedia(id: number, _prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const [row] = await db.select().from(media).where(eq(media.id, id)).limit(1);
  if (!row) return { ok: false, error: "This file no longer exists." };
  const alt = String(formData.get("alt") ?? "").trim();
  if (row.mime.startsWith("image/") && !alt) return { ok: false, error: "Check the fields marked below.", fieldErrors: { alt: "Describe the image for people who cannot see it." } };
  const text = (name: string, max: number) => String(formData.get(name) ?? "").trim().slice(0, max) || null;
  const sourceUrl = text("sourceUrl", 500);
  if (sourceUrl && !/^https?:\/\//.test(sourceUrl)) return { ok: false, error: "Check the fields marked below.", fieldErrors: { sourceUrl: "Start the link with https://" } };
  await db
    .update(media)
    .set({ alt: alt.slice(0, 255), credit: text("credit", 255), licence: text("licence", 80), sourceUrl, isStandIn: formData.get("isStandIn") === "on", updatedBy: user.id })
    .where(eq(media.id, id));
  refreshSite();
  revalidatePath("/admin/media");
  return { ok: true, data: undefined, message: "Saved." };
}

/** A new file for the same library item: every place that uses it shows the new file. */
export async function replaceMedia(id: number, _prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const [row] = await db.select().from(media).where(eq(media.id, id)).limit(1);
  if (!row) return { ok: false, error: "This file no longer exists." };
  const file = await readFile(formData);
  if (!file) return { ok: false, error: "Choose a file to upload." };
  const checked = checkUpload(file, row.alt || "replacement");
  if (!checked.ok) return { ok: false, error: checked.error };
  if (row.mime.startsWith("image/") !== checked.mime.startsWith("image/")) return { ok: false, error: "Replace an image with an image, and a PDF with a PDF." };
  const stored = await storage.put(file);
  await db
    .update(media)
    .set({ path: stored.path, url: stored.url, originalName: file.name.slice(0, 255), mime: checked.mime, size: file.size, width: checked.width, height: checked.height, updatedBy: user.id })
    .where(eq(media.id, id));
  // Rich text points at files by address: move those references to the new one.
  const swap = (column: AnyMySqlColumn) => sql<string>`REPLACE(${column}, ${row.url}, ${stored.url})`;
  await db.update(schema.listings).set({ descriptionHtml: swap(schema.listings.descriptionHtml) }).where(like(schema.listings.descriptionHtml, `%${row.url}%`));
  await db.update(schema.communities).set({ introHtml: swap(schema.communities.introHtml) }).where(like(schema.communities.introHtml, `%${row.url}%`));
  await db.update(schema.teamMembers).set({ bioHtml: swap(schema.teamMembers.bioHtml) }).where(like(schema.teamMembers.bioHtml, `%${row.url}%`));
  await db.update(schema.posts).set({ bodyHtml: swap(schema.posts.bodyHtml) }).where(like(schema.posts.bodyHtml, `%${row.url}%`));
  for (const page of await db.select({ id: schema.pages.id, blocks: schema.pages.blocks }).from(schema.pages)) {
    const json = JSON.stringify(page.blocks);
    if (json.includes(row.url)) await db.update(schema.pages).set({ blocks: JSON.parse(json.split(row.url).join(stored.url)) as StoredBlock[] }).where(eq(schema.pages.id, page.id));
  }
  if (!row.path.startsWith("seed/")) await storage.remove(row.path);
  refreshSite();
  revalidatePath("/admin/media");
  return { ok: true, data: undefined, message: "File replaced." };
}

export async function deleteMedia(id: number, _prev: ActionResult | null): Promise<ActionResult> {
  await requireUser();
  const [row] = await db.select().from(media).where(eq(media.id, id)).limit(1);
  if (!row) return { ok: false, error: "This file no longer exists." };
  const uses = await mediaUsage(id);
  if (uses.length) return { ok: false, error: `This file is used in: ${uses.join("; ")}. Remove it from there first.` };
  await db.delete(media).where(eq(media.id, id));
  await storage.remove(row.path);
  refreshSite();
  revalidatePath("/admin/media");
  redirect("/admin/media");
}

/** Items for the media picker: newest first, images or PDFs, optionally filtered by name or description. */
export async function listMedia(accept: "image" | "pdf", q = ""): Promise<MediaItem[]> {
  await requireUser();
  const kind = accept === "pdf" ? eq(media.mime, PDF_TYPE) : like(media.mime, "image/%");
  const search = q.trim() ? or(like(media.originalName, `%${q.trim()}%`), like(media.alt, `%${q.trim()}%`)) : undefined;
  return db
    .select({ id: media.id, url: media.url, alt: media.alt, width: media.width, height: media.height, mime: media.mime, originalName: media.originalName })
    .from(media)
    .where(search ? sql`${kind} and ${search}` : kind)
    .orderBy(desc(media.id))
    .limit(120);
}
