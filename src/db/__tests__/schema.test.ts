// @vitest-environment node
import { afterAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { db, closeDb, schema } from "@/db/client";

const tables = [
  "user",
  "session",
  "account",
  "verification",
  "media",
  "listings",
  "listing_images",
  "listing_agents",
  "communities",
  "community_images",
  "team_members",
  "testimonials",
  "posts",
  "pages",
  "vendor_categories",
  "vendors",
  "resources",
  "settings",
  "leads",
  "lead_events",
];

describe("database schema (mirza_test)", () => {
  afterAll(async () => {
    await db.delete(schema.pages).where(sql`${schema.pages.slug} like 'schema-test-%'`);
    await db.delete(schema.listings).where(sql`${schema.listings.slug} like 'schema-test-%'`);
    await closeDb();
  });

  it("has every table the admin design needs", async () => {
    const [rows] = (await db.execute(sql`SHOW TABLES`)) as unknown as [Record<string, string>[]];
    const names = rows.map((r) => Object.values(r)[0]);
    for (const t of tables) expect(names, t).toContain(t);
  });

  it("stores and reads back JSON list columns whole", async () => {
    await db.insert(schema.listings).values({
      slug: "schema-test-json",
      title: "Schema test",
      status: "active",
      price: 1,
      street: "1 Test St",
      city: "Testville",
      state: "NY",
      zip: "11000",
      type: "single-family",
      beds: 1,
      baths: 1,
      sqft: 1,
      descriptionHtml: "",
      features: ["a"],
      listedAt: "2026-12-01",
    });
    const [row] = await db.select().from(schema.listings).where(sql`${schema.listings.slug} = 'schema-test-json'`);
    expect(row.features).toEqual(["a"]);
    expect(row.published).toBe(false);
  });

  it("refuses a duplicate page web address", async () => {
    const page = { slug: "schema-test-dup", title: "One", description: "", heroTitle: "One", blocks: [] };
    await db.insert(schema.pages).values(page);
    await expect(db.insert(schema.pages).values({ ...page, title: "Two" })).rejects.toThrow();
  });
});
