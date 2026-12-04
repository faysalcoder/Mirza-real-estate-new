// Extra rows only the browser tests need (never run against the development database).
// Usage (Playwright web server): node --import tsx scripts/db-test-fixtures.ts
import { sql } from "drizzle-orm";
import { closeDb, db, schema } from "@/db/client";
import { createPasswordUser } from "@/lib/auth-users";
import { assertMirzaDatabase } from "./db-setup";

const url = process.env.DATABASE_URL ?? "";
if (!assertMirzaDatabase(url).startsWith("mirza_test")) {
  console.error("Test fixtures go into mirza_test* databases only");
  process.exit(1);
}

const page = (slug: string, published: boolean) => ({
  slug,
  title: "Test landing page",
  description: "A page created in the dashboard for the browser tests.",
  heroTitle: "Test landing page",
  heroSubtitle: "Made in the dashboard",
  blocks: [
    { type: "richText", heading: "About this page", html: "<p>A paragraph written in the dashboard.</p><p>And a second one.</p>" },
    { type: "cta", heading: "Questions?", label: "Talk to us", href: "/contact" },
  ],
  published,
});

async function main() {
  for (const p of [page("test-landing", true), page("test-landing-draft", false)]) {
    await db.insert(schema.pages).values(p).onDuplicateKeyUpdate({ set: { slug: sql`slug` } });
  }
  // Dashboard accounts used by e2e/helpers/admin.ts (the database is fresh on every run).
  await createPasswordUser({ name: "Test Admin", email: "admin@test.local", password: "admin-password-1", role: "admin" });
  await createPasswordUser({ name: "Test Editor", email: "editor@test.local", password: "editor-password-1", role: "editor" });
  console.log("Test fixtures ready.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => closeDb());
