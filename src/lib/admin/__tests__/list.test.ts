// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { eq, like } from "drizzle-orm";
import { closeDb, db, schema } from "@/db/client";
import { listQuery } from "@/lib/admin/list";

describe("listQuery", () => {
  let categoryId: number;
  beforeAll(async () => {
    const [c] = await db.insert(schema.vendorCategories).values({ name: "List test category" }).$returningId();
    categoryId = c.id;
    await db.insert(schema.vendors).values(Array.from({ length: 30 }, (_, i) => ({ name: `List test vendor ${String(i + 1).padStart(2, "0")}`, categoryId })));
  });
  afterAll(async () => {
    await db.delete(schema.vendors).where(eq(schema.vendors.categoryId, categoryId));
    await db.delete(schema.vendorCategories).where(eq(schema.vendorCategories.id, categoryId));
    await closeDb();
  });

  it("pages a searched list 25 at a time with a total", async () => {
    const page2 = await listQuery({
      table: schema.vendors,
      search: { term: "List test vendor", columns: [schema.vendors.name] },
      orderBy: [schema.vendors.name],
      page: 2,
    });
    expect(page2.total).toBe(30);
    expect(page2.pages).toBe(2);
    expect(page2.rows).toHaveLength(5);
    expect(page2.rows[0].name).toBe("List test vendor 26");
  });

  it("applies filters and clamps the page", async () => {
    const r = await listQuery({ table: schema.vendors, where: like(schema.vendors.name, "List test vendor 0%"), orderBy: [schema.vendors.name], page: 99 });
    expect(r.total).toBe(9);
    expect(r.page).toBe(1);
  });
});
