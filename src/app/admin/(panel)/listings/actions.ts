"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db/client";
import { adminAction } from "@/lib/admin/actions";
import { requireUser } from "@/lib/admin/guard";
import { refresh } from "@/lib/admin/revalidate";
import { listingSchema } from "@/lib/admin/schemas/listing";
import { slugify, uniqueSlug } from "@/lib/admin/slug";
import type { ActionResult } from "@/lib/admin/types";
import { sanitizeHtml } from "@/lib/sanitize";

const { listings, listingImages, listingAgents } = schema;

const messages = { save: "Saved.", publish: "Published.", unpublish: "Unpublished. It no longer shows on the site." } as const;

/**
 * Create (id null) or update a listing. Save keeps its visibility; Publish / Unpublish also change it. A listing
 * needs at least one photo to be published.
 */
export async function saveListing(id: number | null, prev: ActionResult | null, formData: FormData): Promise<ActionResult> {
  return adminAction(listingSchema, async (data, user) => {
    const intent = (String(formData.get("intent") ?? "save") as keyof typeof messages) in messages ? (String(formData.get("intent")) as keyof typeof messages) : "save";
    const [existing] = id ? await db.select().from(listings).where(eq(listings.id, id)).limit(1) : [];
    if (id && !existing) return { ok: false, error: "This listing no longer exists." };
    const published = intent === "publish" ? true : intent === "unpublish" ? false : (existing?.published ?? false);
    if (published && data.gallery.length === 0) {
      return { ok: false, error: "Add at least one photo before publishing.", fieldErrors: { gallery: "Add at least one photo." } };
    }
    const slug = await uniqueSlug("listings", slugify(data.slug ?? `${data.street} ${data.city}`), id ?? undefined);
    const values = {
      slug,
      title: data.title,
      status: data.status,
      published,
      featured: data.featured,
      price: data.price,
      street: data.street,
      city: data.city,
      state: data.state,
      zip: data.zip,
      lat: data.lat ?? null,
      lng: data.lng ?? null,
      type: data.type,
      beds: data.beds,
      baths: data.baths,
      sqft: data.sqft,
      lotSize: data.lotSize ?? null,
      yearBuilt: data.yearBuilt ?? null,
      taxesYearly: data.taxesYearly ?? null,
      hoaMonthly: data.hoaMonthly ?? null,
      descriptionHtml: sanitizeHtml(data.descriptionHtml),
      features: data.features,
      videoUrl: data.videoUrl ?? null,
      tourUrl: data.tourUrl ?? null,
      mlsNumber: data.mlsNumber ?? null,
      externalUrl: data.externalUrl ?? null,
      communityId: data.communityId ?? null,
      openHouse: data.openHouse ?? null,
      soldDate: data.soldDate ?? null,
      soldPrice: data.soldPrice ?? null,
      seoTitle: data.seoTitle ?? null,
      seoDescription: data.seoDescription ?? null,
      updatedBy: user.id,
    };
    let listingId = id;
    await db.transaction(async (tx) => {
      if (listingId) {
        await tx.update(listings).set(values).where(eq(listings.id, listingId));
      } else {
        const [res] = await tx.insert(listings).values({ ...values, listedAt: new Date().toISOString().slice(0, 10) }).$returningId();
        listingId = res.id;
      }
      await tx.delete(listingImages).where(eq(listingImages.listingId, listingId!));
      if (data.gallery.length) await tx.insert(listingImages).values([...new Set(data.gallery)].map((mediaId, position) => ({ listingId: listingId!, mediaId, position })));
      await tx.delete(listingAgents).where(eq(listingAgents.listingId, listingId!));
      if (data.agents.length) await tx.insert(listingAgents).values([...new Set(data.agents)].map((teamMemberId, position) => ({ listingId: listingId!, teamMemberId, position })));
    });
    refresh("listings");
    revalidatePath("/admin/listings");
    if (!id) redirect(`/admin/listings/${listingId}?created=1`);
    return { ok: true, data: undefined, message: messages[intent] };
  })(prev, formData);
}

export async function deleteListing(id: number): Promise<void> {
  await requireUser();
  await db.delete(listings).where(eq(listings.id, id));
  refresh("listings");
  revalidatePath("/admin/listings");
  redirect("/admin/listings?deleted=1");
}
