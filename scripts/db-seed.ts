// Loads today's site content into the database. Safe to re-run: existing rows are left as they are.
// Usage: npm run db:seed [-- --samples=draft|published|none]   (default draft: sample listings stay unpublished)
import { closeDb, db } from "@/db/client";
import { seed, type SeedOptions } from "@/db/seed";
import { assertMirzaDatabase } from "./db-setup";

const arg = process.argv.find((a) => a.startsWith("--samples="));
const samples = (arg?.slice(10) ?? "draft") as SeedOptions["samples"];
if (!["draft", "published", "none"].includes(samples)) {
  console.error("--samples must be draft, published or none");
  process.exit(1);
}
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Set DATABASE_URL (see .env.example)");
  process.exit(1);
}
assertMirzaDatabase(url);
seed(db, { samples })
  .then(() => console.log(`Seeded (${samples} sample listings).`))
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => closeDb());
