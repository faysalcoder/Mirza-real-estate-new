import { eq } from "drizzle-orm";
import { db, schema } from "@/db/client";

/** "Last saved by Nazneen Mirza on Dec 4, 2026, 4:30 PM" (or just the date when the user is gone). */
export async function savedByLine(updatedBy: string | null, updatedAt: Date): Promise<string> {
  const when = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/New_York" }).format(updatedAt);
  if (!updatedBy) return `Last saved ${when}`;
  const [u] = await db.select({ name: schema.user.name }).from(schema.user).where(eq(schema.user.id, updatedBy)).limit(1);
  return u ? `Last saved by ${u.name} on ${when}` : `Last saved ${when}`;
}
