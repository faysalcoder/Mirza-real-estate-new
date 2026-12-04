// The public site's data. Same getter names as the mock layer it replaced; each one is a cached read of MySQL,
// tagged by what it reads, so a dashboard save (updateTag) refreshes exactly the pages that use it.
import { cacheLife, cacheTag } from "next/cache";
import type {
  Community,
  Homepage,
  Listing,
  Navigation,
  Page,
  Post,
  PostCategory,
  Resource,
  SiteSettings,
  TeamMember,
  Testimonial,
  VendorGroup,
} from "./types";
import { queryListing, queryListings, type ListingQuery } from "./queries/listings";
import { queryCommunities, queryCommunity, queryTeam, queryTeamMember, queryTestimonials } from "./queries/people-places";
import { queryPost, queryPosts } from "./queries/posts";
import { queryResources, queryVendors } from "./queries/directory";
import { queryClientPages, queryPage } from "./queries/pages";
import { queryHomepage, queryNavigation, querySite } from "./queries/settings";
import { queryCredits, type Credit } from "./queries/media";

export type * from "./types";
export type { Credit, ListingQuery };
export { postCategories, slugExists, type SlugKind } from "./queries/slugs";

export async function getSite(): Promise<SiteSettings> {
  "use cache";
  cacheTag("site");
  cacheLife("max");
  return querySite();
}

export async function getHomepage(): Promise<Homepage> {
  "use cache";
  cacheTag("homepage", "media");
  cacheLife("max");
  return queryHomepage();
}

export async function getNavigation(): Promise<Navigation> {
  "use cache";
  cacheTag("navigation");
  cacheLife("max");
  return queryNavigation();
}

export async function getListings(query: ListingQuery = {}): Promise<Listing[]> {
  "use cache";
  cacheTag("listings", "communities", "team", "media");
  cacheLife("max");
  return queryListings(query);
}

export async function getListing(slug: string): Promise<Listing | null> {
  "use cache";
  cacheTag("listings", "communities", "team", "media");
  cacheLife("max");
  return queryListing(slug);
}

export async function getCommunities(): Promise<Community[]> {
  "use cache";
  cacheTag("communities", "media");
  cacheLife("max");
  return queryCommunities();
}

export async function getCommunity(slug: string): Promise<Community | null> {
  "use cache";
  cacheTag("communities", "media");
  cacheLife("max");
  return queryCommunity(slug);
}

export async function getTeam(): Promise<TeamMember[]> {
  "use cache";
  cacheTag("team", "media");
  cacheLife("max");
  return queryTeam();
}

export async function getTeamMember(slug: string): Promise<TeamMember | null> {
  "use cache";
  cacheTag("team", "media");
  cacheLife("max");
  return queryTeamMember(slug);
}

/** Approved reviews only; `approved` stays in the signature for the callers and cannot widen the result. */
export async function getTestimonials(query: { approved?: boolean; agentSlug?: string } = {}): Promise<Testimonial[]> {
  "use cache";
  cacheTag("testimonials", "team");
  cacheLife("max");
  return queryTestimonials({ agentSlug: query.agentSlug });
}

export async function getPosts(query: { category?: PostCategory; limit?: number } = {}): Promise<Post[]> {
  "use cache";
  cacheTag("posts", "team", "media");
  cacheLife("max");
  return queryPosts(query);
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheTag("posts", "team", "media");
  cacheLife("max");
  return queryPost(slug);
}

export async function getVendors(): Promise<VendorGroup[]> {
  "use cache";
  cacheTag("vendors");
  cacheLife("max");
  return queryVendors();
}

export async function getResources(): Promise<Resource[]> {
  "use cache";
  cacheTag("resources", "media");
  cacheLife("max");
  return queryResources();
}

export async function getClientPages(): Promise<{ slug: string; title: string }[]> {
  "use cache";
  cacheTag("pages");
  cacheLife("max");
  return queryClientPages();
}

export async function getPage(slug: string): Promise<Page | null> {
  "use cache";
  cacheTag("pages", "media");
  cacheLife("max");
  return queryPage(slug);
}

export async function getCredits(): Promise<Credit[]> {
  "use cache";
  cacheTag("media");
  cacheLife("max");
  return queryCredits();
}
