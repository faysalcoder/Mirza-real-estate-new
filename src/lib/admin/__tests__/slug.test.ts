// @vitest-environment node
import { afterAll, describe, expect, it } from "vitest";
import { like } from "drizzle-orm";
import { closeDb, db, schema } from "@/db/client";
import { slugify, uniqueSlug } from "@/lib/admin/slug";

describe("slugify", () => {
  it("makes a readable web address from a title or address", () => {
    expect(slugify("123 Main St, Great Neck!")).toBe("123-main-st-great-neck");
    expect(slugify("Café Été")).toBe("cafe-ete");
    expect(slugify("  --Open   House -- Tips--  ")).toBe("open-house-tips");
    expect(slugify("")).toBe("item");
  });
});

describe("uniqueSlug", () => {
  afterAll(async () => {
    await db.delete(schema.posts).where(like(schema.posts.slug, "slug-test%"));
    await closeDb();
  });
  it("adds -2, -3 when the address is taken, and ignores the item being edited", async () => {
    const post = { title: "x", category: "buyer" as const, excerpt: "", bodyHtml: "", publishedAt: "2026-12-01", tags: [] };
    expect(await uniqueSlug("posts", "slug-test")).toBe("slug-test");
    const [a] = await db.insert(schema.posts).values({ ...post, slug: "slug-test" }).$returningId();
    expect(await uniqueSlug("posts", "slug-test")).toBe("slug-test-2");
    await db.insert(schema.posts).values({ ...post, slug: "slug-test-2" });
    expect(await uniqueSlug("posts", "slug-test")).toBe("slug-test-3");
    expect(await uniqueSlug("posts", "slug-test", a.id)).toBe("slug-test");
  });
});
