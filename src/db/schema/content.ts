import {
  boolean,
  date,
  decimal,
  index,
  int,
  mediumtext,
  mysqlEnum,
  mysqlTable,
  primaryKey,
  text,
  varchar,
} from "drizzle-orm/mysql-core";
import { id, json, seo, stamps } from "./columns";

export const media = mysqlTable("media", {
  id: id(),
  path: varchar("path", { length: 255 }).notNull().unique(),
  url: varchar("url", { length: 255 }).notNull(),
  originalName: varchar("original_name", { length: 255 }).notNull(),
  mime: varchar("mime", { length: 60 }).notNull(),
  size: int("size").notNull(),
  width: int("width"),
  height: int("height"),
  alt: varchar("alt", { length: 255 }).default("").notNull(),
  credit: varchar("credit", { length: 255 }),
  licence: varchar("licence", { length: 80 }),
  sourceUrl: varchar("source_url", { length: 500 }),
  isStandIn: boolean("is_stand_in").default(false).notNull(),
  ...stamps,
});

export const listingStatuses = ["coming-soon", "active", "under-contract", "sold"] as const;
export const propertyTypes = [
  "single-family",
  "multi-family",
  "condo",
  "co-op",
  "townhouse",
  "land",
  "commercial",
  "rental",
] as const;

export const communities = mysqlTable("communities", {
  id: id(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  tagline: varchar("tagline", { length: 255 }).default("").notNull(),
  heroMediaId: int("hero_media_id").references(() => media.id, { onDelete: "restrict" }),
  introHtml: mediumtext("intro_html").notNull(),
  highlights: json<string[]>("highlights").notNull(),
  lat: decimal("lat", { precision: 9, scale: 6, mode: "number" }),
  lng: decimal("lng", { precision: 9, scale: 6, mode: "number" }),
  zoom: int("zoom").default(13).notNull(),
  featured: boolean("featured").default(false).notNull(),
  published: boolean("published").default(false).notNull(),
  position: int("position").default(0).notNull(),
  ...seo,
  ...stamps,
});

export const communityImages = mysqlTable(
  "community_images",
  {
    communityId: int("community_id")
      .notNull()
      .references(() => communities.id, { onDelete: "cascade" }),
    mediaId: int("media_id")
      .notNull()
      .references(() => media.id, { onDelete: "restrict" }),
    position: int("position").default(0).notNull(),
  },
  (t) => [primaryKey({ columns: [t.communityId, t.mediaId] })],
);

export const teamMembers = mysqlTable("team_members", {
  id: id(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  title: varchar("title", { length: 120 }).notNull(),
  license: varchar("license", { length: 60 }),
  phone: varchar("phone", { length: 40 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  photoMediaId: int("photo_media_id").references(() => media.id, { onDelete: "restrict" }),
  shortBio: text("short_bio").notNull(),
  bioHtml: mediumtext("bio_html").notNull(),
  languages: json<string[]>("languages").notNull(),
  social: json<{ instagram?: string; facebook?: string; linkedin?: string; youtube?: string }>("social").notNull(),
  reviewUrl: varchar("review_url", { length: 500 }),
  position: int("position").default(0).notNull(),
  active: boolean("active").default(true).notNull(),
  ...stamps,
});

export const listings = mysqlTable(
  "listings",
  {
    id: id(),
    slug: varchar("slug", { length: 120 }).notNull().unique(),
    title: varchar("title", { length: 200 }).notNull(),
    status: mysqlEnum("status", listingStatuses).notNull(),
    published: boolean("published").default(false).notNull(),
    isSample: boolean("is_sample").default(false).notNull(),
    featured: boolean("featured").default(false).notNull(),
    price: int("price").notNull(),
    street: varchar("street", { length: 200 }).notNull(),
    city: varchar("city", { length: 120 }).notNull(),
    state: varchar("state", { length: 2 }).default("NY").notNull(),
    zip: varchar("zip", { length: 10 }).notNull(),
    lat: decimal("lat", { precision: 9, scale: 6, mode: "number" }),
    lng: decimal("lng", { precision: 9, scale: 6, mode: "number" }),
    type: mysqlEnum("type", propertyTypes).notNull(),
    beds: int("beds").notNull(),
    baths: decimal("baths", { precision: 3, scale: 1, mode: "number" }).notNull(),
    sqft: int("sqft").notNull(),
    lotSize: varchar("lot_size", { length: 60 }),
    yearBuilt: int("year_built"),
    taxesYearly: int("taxes_yearly"),
    hoaMonthly: int("hoa_monthly"),
    descriptionHtml: mediumtext("description_html").notNull(),
    features: json<string[]>("features").notNull(),
    videoUrl: varchar("video_url", { length: 500 }),
    tourUrl: varchar("tour_url", { length: 500 }),
    mlsNumber: varchar("mls_number", { length: 40 }),
    externalUrl: varchar("external_url", { length: 500 }),
    communityId: int("community_id").references(() => communities.id, { onDelete: "restrict" }),
    openHouse: varchar("open_house", { length: 120 }),
    listedAt: date("listed_at", { mode: "string" }).notNull(),
    soldDate: date("sold_date", { mode: "string" }),
    soldPrice: int("sold_price"),
    ...seo,
    ...stamps,
  },
  (t) => [index("listings_published_idx").on(t.published, t.status)],
);

export const listingImages = mysqlTable(
  "listing_images",
  {
    listingId: int("listing_id")
      .notNull()
      .references(() => listings.id, { onDelete: "cascade" }),
    mediaId: int("media_id")
      .notNull()
      .references(() => media.id, { onDelete: "restrict" }),
    position: int("position").default(0).notNull(),
  },
  (t) => [primaryKey({ columns: [t.listingId, t.mediaId] })],
);

export const listingAgents = mysqlTable(
  "listing_agents",
  {
    listingId: int("listing_id")
      .notNull()
      .references(() => listings.id, { onDelete: "cascade" }),
    teamMemberId: int("team_member_id")
      .notNull()
      .references(() => teamMembers.id, { onDelete: "restrict" }),
    position: int("position").default(0).notNull(),
  },
  (t) => [primaryKey({ columns: [t.listingId, t.teamMemberId] })],
);

export const testimonials = mysqlTable("testimonials", {
  id: id(),
  clientName: varchar("client_name", { length: 120 }).notNull(),
  quote: text("quote").notNull(),
  rating: int("rating").notNull(),
  source: mysqlEnum("source", ["zillow", "google", "facebook", "direct"]).notNull(),
  sourceUrl: varchar("source_url", { length: 500 }),
  serviceType: mysqlEnum("service_type", ["bought", "sold", "bought-and-sold", "consulted"]).notNull(),
  agentId: int("agent_id").references(() => teamMembers.id, { onDelete: "set null" }),
  date: date("date", { mode: "string" }).notNull(),
  featured: boolean("featured").default(false).notNull(),
  approved: boolean("approved").default(false).notNull(),
  ...stamps,
});

export const postCategories = ["buyer", "seller", "homeowner", "market"] as const;

export const posts = mysqlTable("posts", {
  id: id(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  category: mysqlEnum("category", postCategories).notNull(),
  coverMediaId: int("cover_media_id").references(() => media.id, { onDelete: "restrict" }),
  excerpt: text("excerpt").notNull(),
  bodyHtml: mediumtext("body_html").notNull(),
  authorId: int("author_id").references(() => teamMembers.id, { onDelete: "restrict" }),
  publishedAt: date("published_at", { mode: "string" }).notNull(),
  tags: json<string[]>("tags").notNull(),
  published: boolean("published").default(false).notNull(),
  ...seo,
  ...stamps,
});

export const pages = mysqlTable("pages", {
  id: id(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  description: varchar("description", { length: 320 }).notNull(),
  heroMediaId: int("hero_media_id").references(() => media.id, { onDelete: "restrict" }),
  heroTitle: varchar("hero_title", { length: 200 }).notNull(),
  heroSubtitle: varchar("hero_subtitle", { length: 320 }),
  heroSearch: boolean("hero_search").default(false).notNull(),
  heroButtons: json<{ label: string; href: string; style?: "accent" | "outline" }[]>("hero_buttons"),
  // Ordered content blocks (the site's Block union); validated by zod on save, stored whole.
  blocks: json<unknown[]>("blocks").notNull(),
  published: boolean("published").default(false).notNull(),
  reviewStatus: mysqlEnum("review_status", ["pending", "approved"]).default("approved").notNull(),
  builtIn: boolean("built_in").default(false).notNull(),
  ...seo,
  ...stamps,
});

export const vendorCategories = mysqlTable("vendor_categories", {
  id: id(),
  name: varchar("name", { length: 120 }).notNull().unique(),
  position: int("position").default(0).notNull(),
  ...stamps,
});

export const vendors = mysqlTable("vendors", {
  id: id(),
  name: varchar("name", { length: 160 }).notNull(),
  categoryId: int("category_id")
    .notNull()
    .references(() => vendorCategories.id, { onDelete: "restrict" }),
  phone: varchar("phone", { length: 40 }),
  email: varchar("email", { length: 255 }),
  website: varchar("website", { length: 500 }),
  address: varchar("address", { length: 255 }),
  notes: text("notes"),
  active: boolean("active").default(true).notNull(),
  ...stamps,
});

export const resources = mysqlTable("resources", {
  id: id(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  category: mysqlEnum("category", ["seller", "buyer", "compliance", "tools"]).notNull(),
  mediaId: int("media_id").references(() => media.id, { onDelete: "restrict" }),
  url: varchar("url", { length: 500 }),
  position: int("position").default(0).notNull(),
  isPublic: boolean("is_public").default(true).notNull(),
  ...stamps,
});

/** Singletons edited as forms: "site", "homepage", "navigation". */
export const settings = mysqlTable("settings", {
  key: varchar("key", { length: 40 }).primaryKey(),
  value: json<unknown>("value").notNull(),
  ...stamps,
});
