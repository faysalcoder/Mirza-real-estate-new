import { asc, eq } from "drizzle-orm";
import { db, schema } from "@/db/client";
import type { Resource, VendorGroup } from "@/data/types";
import { loadMedia } from "./media";

const { vendors, vendorCategories, resources } = schema;

/** Every category (empty ones too: the directory shows "coming soon"), in the order set in the dashboard. */
export async function queryVendors(): Promise<VendorGroup[]> {
  const [cats, rows] = await Promise.all([
    db.select().from(vendorCategories).orderBy(asc(vendorCategories.position), asc(vendorCategories.name)),
    db.select().from(vendors).where(eq(vendors.active, true)).orderBy(asc(vendors.name)),
  ]);
  return cats.map((c) => ({
    category: c.name,
    vendors: rows
      .filter((v) => v.categoryId === c.id)
      .map((v) => ({
        id: String(v.id),
        name: v.name,
        category: c.name,
        phone: v.phone ?? undefined,
        email: v.email ?? undefined,
        website: v.website ?? undefined,
        address: v.address ?? undefined,
        notes: v.notes ?? undefined,
      })),
  }));
}

export async function queryResources(): Promise<Resource[]> {
  const rows = await db.select().from(resources).where(eq(resources.isPublic, true)).orderBy(asc(resources.position), asc(resources.id));
  const files = await loadMedia(rows.map((r) => r.mediaId));
  return rows.map((r) => ({
    id: String(r.id),
    title: r.title,
    description: r.description,
    category: r.category,
    file: r.mediaId ? files.get(r.mediaId)?.url : undefined,
    url: r.url ?? undefined,
  }));
}
