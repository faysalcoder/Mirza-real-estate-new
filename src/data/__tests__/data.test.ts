import { describe, it, expect } from "vitest";
import {
  getSite,
  getListings,
  getListing,
  getCommunities,
  getCommunity,
  getTeam,
  getTeamMember,
  getTestimonials,
  getPosts,
  getPost,
  getVendors,
  getResources,
  getPage,
} from "@/data";

describe("mock data layer", () => {
  it("hides stand-in listings when asked", async () => {
    expect(await getListings({ includeStandIns: false })).toEqual([]);
  });

  it("ships six stand-in listings, all flagged", async () => {
    const listings = await getListings();
    expect(listings).toHaveLength(6);
    expect(listings.every((l) => l.isStandIn)).toBe(true);
    expect(listings.filter((l) => l.featured).length).toBeGreaterThanOrEqual(3);
  });

  it("finds a listing by slug and returns null for unknown", async () => {
    const [first] = await getListings();
    expect((await getListing(first.slug))?.slug).toBe(first.slug);
    expect(await getListing("nope")).toBeNull();
  });

  it("has the six launch communities", async () => {
    const slugs = (await getCommunities()).map((c) => c.slug);
    expect(slugs).toEqual([
      "manhasset",
      "great-neck",
      "garden-city",
      "jamaica-estates",
      "bayside",
      "floral-park",
    ]);
    expect((await getCommunity("manhasset"))?.name).toBe("Manhasset");
    expect(await getCommunity("nope")).toBeNull();
  });

  it("lists the two partners in order", async () => {
    const team = await getTeam();
    expect(team.map((m) => m.slug)).toEqual(["nazneen-mirza", "mamun-mirza"]);
    expect((await getTeamMember("mamun-mirza"))?.name).toBe("Mamun Mirza");
  });

  it("has no approved testimonials by default", async () => {
    expect(await getTestimonials({ approved: true })).toHaveLength(0);
    expect((await getTestimonials({})).length).toBeGreaterThan(0);
  });

  it("returns posts newest first", async () => {
    const posts = await getPosts();
    expect(posts).toHaveLength(3);
    for (let i = 1; i < posts.length; i++) {
      expect(posts[i - 1].publishedAt >= posts[i].publishedAt).toBe(true);
    }
    expect((await getPosts({ category: "buyer" })).every((p) => p.category === "buyer")).toBe(true);
    expect((await getPost(posts[0].slug))?.slug).toBe(posts[0].slug);
  });

  it("has the office phone and service areas", async () => {
    const site = await getSite();
    expect(site.phone).toBe("+1 516 373 8609");
    expect(site.serviceAreas).toContain("Queens");
  });

  it("groups vendors into 23 alphabetical categories", async () => {
    const groups = await getVendors();
    expect(groups).toHaveLength(23);
    const names = groups.map((g) => g.category);
    expect([...names].sort((a, b) => a.localeCompare(b))).toEqual(names);
  });

  it("has eight compliance files and four tools", async () => {
    const resources = await getResources();
    expect(resources.filter((r) => r.category === "compliance")).toHaveLength(8);
    expect(resources.filter((r) => r.category === "tools")).toHaveLength(4);
  });

  it("serves the seller guide as blocks", async () => {
    const page = await getPage("seller-guide");
    expect(page?.blocks.length).toBeGreaterThan(2);
    expect(await getPage("nope")).toBeNull();
  });
});
