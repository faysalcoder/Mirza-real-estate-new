// @vitest-environment node
import { existsSync } from "node:fs";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { eq, sql } from "drizzle-orm";
import { closeDb, db, schema } from "@/db/client";
import { seed } from "@/db/seed";
import { uploadDir } from "@/lib/storage/local";

const count = async (table: Parameters<typeof db.select>[0] extends never ? never : any) => {
  const [row] = await db.select({ n: sql<number>`count(*)` }).from(table);
  return Number(row.n);
};

describe("seed (mirza_test)", () => {
  beforeAll(async () => {
    await seed(db, { samples: "draft" });
    await seed(db, { samples: "draft" }); // idempotent: a second run adds nothing
  });
  afterAll(async () => {
    await seed(db, { samples: "published" }); // leave the test database the way the route tests expect it
    await closeDb();
  });

  it("loads today's content once", async () => {
    expect(await count(schema.listings)).toBe(6);
    expect(await count(schema.communities)).toBe(6);
    expect(await count(schema.teamMembers)).toBe(2);
    expect(await count(schema.posts)).toBe(3);
    expect(await count(schema.pages)).toBeGreaterThanOrEqual(7);
    expect(await count(schema.vendorCategories)).toBe(23);
    expect(await count(schema.resources)).toBe(15);
    expect(await count(schema.testimonials)).toBe(2);
  });

  it("keeps sample listings as drafts and testimonials unapproved", async () => {
    const listings = await db.select().from(schema.listings);
    expect(listings.every((l) => l.isSample && !l.published)).toBe(true);
    const reviews = await db.select().from(schema.testimonials);
    expect(reviews.every((t) => !t.approved)).toBe(true);
  });

  it("stores site settings, homepage and navigation", async () => {
    const rows = await db.select().from(schema.settings);
    expect(rows.map((r) => r.key).sort()).toEqual(["homepage", "navigation", "site"]);
    const site = rows.find((r) => r.key === "site")!.value as { phone: string };
    expect(site.phone).toBe("+1 516 373 8609");
  });

  it("copies every media file into storage and marks Wikimedia stand-ins with their credit", async () => {
    const media = await db.select().from(schema.media);
    expect(media.length).toBeGreaterThan(20);
    for (const m of media) expect(existsSync(path.join(uploadDir(), m.path)), m.path).toBe(true);
    const hero = media.find((m) => m.originalName === "hero-manhasset.jpg")!;
    expect(hero.isStandIn).toBe(true);
    expect(hero.credit).toBeTruthy();
    expect(hero.licence).toMatch(/CC/);
    expect(hero.width).toBeGreaterThan(0);
  });

  it("publishes the sample listings when asked (test databases only)", async () => {
    await seed(db, { samples: "published" });
    const [row] = await db.select().from(schema.listings).where(eq(schema.listings.slug, "sample-colonial-manhasset"));
    expect(row.published).toBe(true);
  });
});
