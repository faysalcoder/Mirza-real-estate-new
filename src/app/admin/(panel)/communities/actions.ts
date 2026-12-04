"use server";

import { count, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db/client";
import { adminAction } from "@/lib/admin/actions";
import { requireUser } from "@/lib/admin/guard";
import { refresh } from "@/lib/admin/revalidate";
import { communitySchema } from "@/lib/admin/schemas/people-places";
import { slugify, uniqueSlug } from "@/lib/admin/slug";
import type { ActionResult } from "@/lib/admin/types";
import { sanitizeHtml } from "@/lib/sanitize";

const { communities, communityImages, listings } = schema;
const messages = { save: "Saved.", publish: "Published.", unpublish: "Unpublished. It no longer shows on the site." } as const;
type Intent = keyof typeof messages;

export async function saveCommunity(id: number | null, prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  return adminAction(communitySchema, async (data, user) => {
    const raw = String(formData.get("intent") ?? "save");
    const intent: Intent = raw in messages ? (raw as Intent) : "save";
    const [existing] = id ? await db.select().from(communities).where(eq(communities.id, id)).limit(1) : [];
    if (id && !existing) return { ok: false, error: "This community no longer exists." };
    const published = intent === "publish" ? true : intent === "unpublish" ? false : (existing?.published ?? false);
    if (published && !data.heroMediaId) return { ok: false, error: "Choose a main photo before publishing.", fieldErrors: { heroMediaId: "Choose a main photo." } };
    const values = {
      slug: await uniqueSlug("communities", slugify(data.slug ?? data.name), id ?? undefined),
      name: data.name,
      tagline: data.tagline ?? "",
      heroMediaId: data.heroMediaId ?? null,
      introHtml: sanitizeHtml(data.introHtml),
      highlights: data.highlights,
      lat: data.lat ?? null,
      lng: data.lng ?? null,
      featured: data.featured,
      published,
      seoTitle: data.seoTitle ?? null,
      seoDescription: data.seoDescription ?? null,
      updatedBy: user.id,
    };
    let communityId = id;
    await db.transaction(async (tx) => {
      if (communityId) await tx.update(communities).set(values).where(eq(communities.id, communityId));
      else communityId = (await tx.insert(communities).values({ ...values, position: 99 }).$returningId())[0].id;
      await tx.delete(communityImages).where(eq(communityImages.communityId, communityId!));
      if (data.gallery.length) await tx.insert(communityImages).values([...new Set(data.gallery)].map((mediaId, position) => ({ communityId: communityId!, mediaId, position })));
    });
    refresh("communities");
    revalidatePath("/admin/communities");
    if (!id) redirect(`/admin/communities/${communityId}?created=1`);
    return { ok: true, data: undefined, message: messages[intent] };
  })(prev, formData);
}

export async function deleteCommunity(id: number, _prev: ActionResult | null): Promise<ActionResult> {
  await requireUser();
  const [{ n }] = await db.select({ n: count() }).from(listings).where(eq(listings.communityId, id));
  if (Number(n) > 0) return { ok: false, error: `Move or delete its ${n} listing${Number(n) === 1 ? "" : "s"} first (Listings, filter by this community).` };
  await db.delete(communities).where(eq(communities.id, id));
  refresh("communities");
  revalidatePath("/admin/communities");
  redirect("/admin/communities?deleted=1");
}
