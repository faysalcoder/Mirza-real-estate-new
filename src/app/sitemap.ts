import type { MetadataRoute } from "next";
import { getClientPages, getCommunities, getListings, getPosts, getTeam } from "@/data";

const origin = "https://www.mirzarealestate.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [listings, communities, posts, team, clientPages] = await Promise.all([
    getListings(),
    getCommunities(),
    getPosts(),
    getTeam(),
    getClientPages(),
  ]);
  const staticRoutes = [
    "/",
    "/buy",
    "/listings",
    "/sell",
    "/sell/home-valuation",
    "/sell/why-list-with-us",
    "/sell/seller-guide",
    "/communities",
    "/about",
    "/about/team",
    "/about/testimonials",
    "/consulting",
    "/resources",
    "/vendors",
    "/blog",
    "/blog/category/buyer",
    "/blog/category/seller",
    "/blog/category/homeowner",
    "/blog/category/market",
    "/contact",
    "/privacy",
    "/fair-housing",
    "/standard-operating-procedures",
    "/accessibility",
  ];
  return [
    ...staticRoutes.map((p) => ({ url: `${origin}${p}`, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...listings.map((l) => ({ url: `${origin}/listings/${l.slug}`, lastModified: l.listedAt, changeFrequency: "daily" as const, priority: 0.8 })),
    ...communities.map((c) => ({ url: `${origin}/communities/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${origin}/blog/${p.slug}`, lastModified: p.publishedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...team.map((m) => ({ url: `${origin}/about/team/${m.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...clientPages.map((p) => ({ url: `${origin}/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
