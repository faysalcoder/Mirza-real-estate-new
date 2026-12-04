import { and, asc, desc, eq, gte, inArray, like, lte, or, sql, type SQL } from "drizzle-orm";
import { db, schema } from "@/db/client";
import type { Listing, ListingStatus, PropertyType } from "@/data/types";
import { loadMedia, toImage } from "./media";

const { listings, listingImages, listingAgents, teamMembers, communities, media } = schema;

export type ListingQuery = {
  featured?: boolean;
  status?: ListingStatus | ListingStatus[];
  communitySlug?: string;
  agentSlug?: string;
  q?: string;
  beds?: number;
  baths?: number;
  minPrice?: number;
  maxPrice?: number;
  type?: PropertyType;
  limit?: number;
};

type Row = typeof listings.$inferSelect;

async function hydrate(rows: Row[]): Promise<Listing[]> {
  if (rows.length === 0) return [];
  const ids = rows.map((r) => r.id);
  const [images, agents, comms] = await Promise.all([
    db
      .select({ listingId: listingImages.listingId, m: media })
      .from(listingImages)
      .innerJoin(media, eq(media.id, listingImages.mediaId))
      .where(inArray(listingImages.listingId, ids))
      .orderBy(asc(listingImages.position)),
    db
      .select({ listingId: listingAgents.listingId, slug: teamMembers.slug })
      .from(listingAgents)
      .innerJoin(teamMembers, eq(teamMembers.id, listingAgents.teamMemberId))
      .where(inArray(listingAgents.listingId, ids))
      .orderBy(asc(listingAgents.position)),
    db.select({ id: communities.id, slug: communities.slug }).from(communities),
  ]);
  const communitySlug = new Map(comms.map((c) => [c.id, c.slug]));
  return rows.map((r) => ({
    id: String(r.id),
    slug: r.slug,
    title: r.title,
    status: r.status,
    price: r.price,
    address: { street: r.street, city: r.city, state: r.state, zip: r.zip },
    lat: r.lat ?? undefined,
    lng: r.lng ?? undefined,
    type: r.type,
    beds: r.beds,
    baths: r.baths,
    sqft: r.sqft,
    lotSize: r.lotSize ?? undefined,
    yearBuilt: r.yearBuilt ?? undefined,
    taxesYearly: r.taxesYearly ?? undefined,
    hoaMonthly: r.hoaMonthly ?? undefined,
    description: r.descriptionHtml,
    features: r.features,
    gallery: images.filter((i) => i.listingId === r.id).map((i) => toImage(i.m)),
    mlsNumber: r.mlsNumber ?? undefined,
    externalUrl: r.externalUrl ?? undefined,
    videoUrl: r.videoUrl ?? undefined,
    tourUrl: r.tourUrl ?? undefined,
    communitySlug: r.communityId ? communitySlug.get(r.communityId) : undefined,
    agentSlugs: agents.filter((a) => a.listingId === r.id).map((a) => a.slug),
    featured: r.featured,
    isStandIn: r.isSample,
    listedAt: r.listedAt,
    openHouse: r.openHouse ?? undefined,
    seoTitle: r.seoTitle ?? undefined,
    seoDescription: r.seoDescription ?? undefined,
  }));
}

export async function queryListings(query: ListingQuery = {}, opts: { includeDrafts?: boolean } = {}): Promise<Listing[]> {
  const where: SQL[] = [];
  if (!opts.includeDrafts) where.push(eq(listings.published, true));
  if (query.featured !== undefined) where.push(eq(listings.featured, query.featured));
  if (query.status) where.push(inArray(listings.status, Array.isArray(query.status) ? query.status : [query.status]));
  if (query.type) where.push(eq(listings.type, query.type));
  if (query.beds) where.push(gte(listings.beds, query.beds));
  if (query.baths) where.push(gte(listings.baths, query.baths));
  if (query.minPrice) where.push(gte(listings.price, query.minPrice));
  if (query.maxPrice) where.push(lte(listings.price, query.maxPrice));
  if (query.communitySlug) {
    where.push(
      inArray(listings.communityId, db.select({ id: communities.id }).from(communities).where(eq(communities.slug, query.communitySlug))),
    );
  }
  if (query.agentSlug) {
    where.push(
      inArray(
        listings.id,
        db
          .select({ id: listingAgents.listingId })
          .from(listingAgents)
          .innerJoin(teamMembers, eq(teamMembers.id, listingAgents.teamMemberId))
          .where(eq(teamMembers.slug, query.agentSlug)),
      ),
    );
  }
  if (query.q?.trim()) {
    const needle = `%${query.q.trim().toLowerCase()}%`;
    const fields = [listings.city, listings.zip, listings.street, listings.title];
    where.push(
      or(
        ...fields.map((f) => like(sql`lower(${f})`, needle)),
        inArray(listings.communityId, db.select({ id: communities.id }).from(communities).where(like(sql`lower(${communities.slug})`, needle))),
      )!,
    );
  }
  const base = db
    .select()
    .from(listings)
    .where(and(...where))
    .orderBy(desc(listings.listedAt), desc(listings.id));
  const rows = query.limit ? await base.limit(query.limit) : await base;
  return hydrate(rows);
}

export async function queryListing(slug: string, opts: { includeDrafts?: boolean } = {}): Promise<Listing | null> {
  const where = opts.includeDrafts ? eq(listings.slug, slug) : and(eq(listings.slug, slug), eq(listings.published, true));
  const rows = await db.select().from(listings).where(where).limit(1);
  return (await hydrate(rows))[0] ?? null;
}

export async function queryListingById(id: number): Promise<Listing | null> {
  const rows = await db.select().from(listings).where(eq(listings.id, id)).limit(1);
  return (await hydrate(rows))[0] ?? null;
}

// Re-exported so callers that only need images for a set of ids share one helper.
export { loadMedia };
