// Mock data layer. Every getter is async so Plan 2 can back it with Payload without
// changing a caller. Keep this module free of React and Next imports.
import { communities } from "./communities";
import { listings } from "./listings";
import { pages } from "./pages";
import { posts } from "./posts";
import { resources } from "./resources";
import { site } from "./site";
import { team } from "./team";
import { testimonials } from "./testimonials";
import type {
  Community,
  Listing,
  ListingStatus,
  Page,
  Post,
  PostCategory,
  Resource,
  SiteSettings,
  TeamMember,
  Testimonial,
  VendorGroup,
} from "./types";
import { vendorCategories, vendors } from "./vendors";

export type * from "./types";

// Spec 7.8: sample listings are never published. An explicit "true"/"false" wins; unset means on in development
// and tests, off in a production build, so a deploy that forgets the variable cannot show them.
export function showStandIns(): boolean {
  const flag = process.env.NEXT_PUBLIC_SHOW_STANDINS;
  if (flag === "true") return true;
  if (flag === "false") return false;
  return process.env.NODE_ENV !== "production";
}

export async function getSite(): Promise<SiteSettings> {
  return site;
}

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
  type?: Listing["type"];
  includeStandIns?: boolean;
  limit?: number;
};

export async function getListings(query: ListingQuery = {}): Promise<Listing[]> {
  const includeStandIns = query.includeStandIns ?? showStandIns();
  let items = listings.filter((l) => includeStandIns || !l.isStandIn);
  if (query.featured !== undefined) items = items.filter((l) => l.featured === query.featured);
  if (query.status) {
    const statuses = Array.isArray(query.status) ? query.status : [query.status];
    items = items.filter((l) => statuses.includes(l.status));
  }
  if (query.communitySlug) items = items.filter((l) => l.communitySlug === query.communitySlug);
  if (query.agentSlug) items = items.filter((l) => l.agentSlugs.includes(query.agentSlug!));
  if (query.type) items = items.filter((l) => l.type === query.type);
  if (query.beds) items = items.filter((l) => l.beds >= query.beds!);
  if (query.baths) items = items.filter((l) => l.baths >= query.baths!);
  if (query.minPrice) items = items.filter((l) => l.price >= query.minPrice!);
  if (query.maxPrice) items = items.filter((l) => l.price <= query.maxPrice!);
  if (query.q) {
    const needle = query.q.trim().toLowerCase();
    items = items.filter((l) =>
      [l.address.city, l.address.zip, l.address.street, l.title, l.communitySlug ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }
  items = [...items].sort((a, b) => (a.listedAt < b.listedAt ? 1 : -1));
  if (query.limit) items = items.slice(0, query.limit);
  return items;
}

export async function getListing(slug: string): Promise<Listing | null> {
  const item = listings.find((l) => l.slug === slug);
  if (!item) return null;
  if (item.isStandIn && !showStandIns()) return null;
  return item;
}

export async function getCommunities(): Promise<Community[]> {
  return communities;
}

export async function getCommunity(slug: string): Promise<Community | null> {
  return communities.find((c) => c.slug === slug) ?? null;
}

export async function getTeam(): Promise<TeamMember[]> {
  return [...team].sort((a, b) => a.order - b.order);
}

export async function getTeamMember(slug: string): Promise<TeamMember | null> {
  return team.find((m) => m.slug === slug) ?? null;
}

export async function getTestimonials(query: {
  approved?: boolean;
  agentSlug?: string;
  featured?: boolean;
} = {}): Promise<Testimonial[]> {
  let items = testimonials;
  if (query.approved !== undefined) items = items.filter((t) => t.approved === query.approved);
  if (query.agentSlug) items = items.filter((t) => t.agentSlug === query.agentSlug);
  if (query.featured !== undefined) items = items.filter((t) => t.featured === query.featured);
  return [...items].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPosts(query: { category?: PostCategory; limit?: number } = {}): Promise<Post[]> {
  let items = posts;
  if (query.category) items = items.filter((p) => p.category === query.category);
  items = [...items].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  if (query.limit) items = items.slice(0, query.limit);
  return items;
}

export async function getPost(slug: string): Promise<Post | null> {
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getVendors(): Promise<VendorGroup[]> {
  return [...vendorCategories]
    .sort((a, b) => a.localeCompare(b))
    .map((category) => ({
      category,
      vendors: vendors.filter((v) => v.category === category),
    }));
}

export async function getResources(): Promise<Resource[]> {
  return resources;
}

export async function getPage(slug: string): Promise<Page | null> {
  return pages.find((p) => p.slug === slug) ?? null;
}

export const postCategories: PostCategory[] = ["buyer", "seller", "homeowner", "market"];

export type SlugKind = "listing" | "community" | "post" | "team" | "category";

/**
 * Cheap existence check for src/proxy.ts, which answers unknown slugs with a real 404 before the
 * Cache Components shell streams a 200. Plan 2 backs it with a slug-only Payload query (or a cached slug index).
 */
export async function slugExists(kind: SlugKind, slug: string): Promise<boolean> {
  switch (kind) {
    case "listing":
      return (await getListing(slug)) !== null;
    case "community":
      return (await getCommunity(slug)) !== null;
    case "post":
      return (await getPost(slug)) !== null;
    case "team":
      return (await getTeamMember(slug)) !== null;
    case "category":
      return (postCategories as string[]).includes(slug);
  }
}
