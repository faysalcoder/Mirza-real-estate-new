// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { closeDb, db, schema } from "@/db/client";
import { seed } from "@/db/seed";
import {
  getCommunities,
  getCommunity,
  getHomepage,
  getListing,
  getListings,
  getNavigation,
  getPage,
  getPost,
  getPosts,
  getResources,
  getSite,
  getTeam,
  getTeamMember,
  getTestimonials,
  getVendors,
  slugExists,
} from "@/data";

// The public data layer reads the seeded test database (sample listings published, as the route tests expect).
describe("public data layer on MySQL", () => {
  beforeAll(async () => {
    await seed(db, { samples: "published" });
    const [first] = await db.select().from(schema.listings).where(eq(schema.listings.slug, "sample-colonial-manhasset"));
    await db
      .insert(schema.listings)
      .values({ ...first, id: undefined, slug: "data-test-draft", published: false, createdAt: undefined, updatedAt: undefined });
  });
  afterAll(async () => {
    await db.delete(schema.listings).where(eq(schema.listings.slug, "data-test-draft"));
    await closeDb();
  });

  it("returns the six published sample listings, flagged as samples, with photos and agents", async () => {
    const listings = await getListings();
    expect(listings).toHaveLength(6);
    expect(listings.every((l) => l.isStandIn)).toBe(true);
    expect(listings.filter((l) => l.featured).length).toBeGreaterThanOrEqual(3);
    const manhasset = listings.find((l) => l.slug === "sample-colonial-manhasset")!;
    expect(manhasset.gallery[0].src).toMatch(/^\/media\//);
    expect(manhasset.gallery[0].width).toBeGreaterThan(0);
    expect(manhasset.agentSlugs).toEqual(["nazneen-mirza"]);
    expect(manhasset.communitySlug).toBe("manhasset");
    expect(manhasset.description).toMatch(/^<p>/);
  });

  it("never returns a draft listing", async () => {
    expect((await getListings()).some((l) => l.slug === "data-test-draft")).toBe(false);
    expect(await getListing("data-test-draft")).toBeNull();
    expect(await slugExists("listing", "data-test-draft")).toBe(false);
    expect(await slugExists("listing", "sample-colonial-manhasset")).toBe(true);
  });

  it("filters listings the way the listings page asks", async () => {
    expect((await getListings({ beds: 4 })).every((l) => l.beds >= 4)).toBe(true);
    expect((await getListings({ q: "Manhasset" })).every((l) => l.address.city === "Manhasset")).toBe(true);
    expect((await getListings({ communitySlug: "bayside" })).every((l) => l.communitySlug === "bayside")).toBe(true);
    expect(await getListing("nope")).toBeNull();
  });

  it("has the six launch communities in order, with HTML intros", async () => {
    expect((await getCommunities()).map((c) => c.slug)).toEqual([
      "manhasset",
      "great-neck",
      "garden-city",
      "jamaica-estates",
      "bayside",
      "floral-park",
    ]);
    const manhasset = await getCommunity("manhasset");
    expect(manhasset?.name).toBe("Manhasset");
    expect(manhasset?.intro).toMatch(/^<p>/);
    expect(manhasset?.hero.src).toMatch(/^\/media\//);
    expect(await getCommunity("nope")).toBeNull();
  });

  it("lists the two partners in order", async () => {
    expect((await getTeam()).map((m) => m.slug)).toEqual(["nazneen-mirza", "mamun-mirza"]);
    expect((await getTeamMember("mamun-mirza"))?.name).toBe("Mamun Mirza");
  });

  it("shows approved testimonials only, whatever the caller asks", async () => {
    expect(await getTestimonials({ approved: true })).toHaveLength(0);
    expect(await getTestimonials({})).toHaveLength(0);
  });

  it("returns posts newest first, by category, by slug", async () => {
    const posts = await getPosts();
    expect(posts).toHaveLength(3);
    for (let i = 1; i < posts.length; i++) expect(posts[i - 1].publishedAt >= posts[i].publishedAt).toBe(true);
    expect((await getPosts({ category: "buyer" })).every((p) => p.category === "buyer")).toBe(true);
    expect((await getPost(posts[0].slug))?.body).toMatch(/^<p>/);
  });

  it("reads the site settings, homepage and navigation", async () => {
    const site = await getSite();
    expect(site.phone).toBe("+1 516 373 8609");
    expect(site.serviceAreas).toContain("Queens");
    const home = await getHomepage();
    expect(home.hero.image.src).toMatch(/^\/media\//);
    expect(home.ctas.tiles).toHaveLength(3);
    const nav = await getNavigation();
    expect(nav.main).toHaveLength(7);
    expect(nav.popular.map((p) => p.href)).toContain("/vendors");
  });

  it("groups vendors into 23 alphabetical categories", async () => {
    const groups = await getVendors();
    expect(groups).toHaveLength(23);
    const names = groups.map((g) => g.category);
    expect([...names].sort((a, b) => a.localeCompare(b))).toEqual(names);
  });

  it("has eight compliance files served from storage and four tools", async () => {
    const resources = await getResources();
    const compliance = resources.filter((r) => r.category === "compliance");
    expect(compliance).toHaveLength(8);
    expect(compliance.every((r) => r.file?.startsWith("/media/"))).toBe(true);
    expect(resources.filter((r) => r.category === "tools")).toHaveLength(4);
  });

  it("serves the seller guide as blocks with HTML and resolved images", async () => {
    const page = await getPage("seller-guide");
    expect(page?.blocks.length).toBeGreaterThan(2);
    const imageText = page?.blocks.find((b) => b.type === "imageText");
    expect(imageText && "image" in imageText && imageText.image.src).toMatch(/^\/media\//);
    expect(await getPage("nope")).toBeNull();
  });
});
