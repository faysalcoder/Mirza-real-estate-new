import { asc } from "drizzle-orm";
import { db, schema } from "@/db/client";

export async function authorOptions() {
  const team = await db.select({ id: schema.teamMembers.id, name: schema.teamMembers.name }).from(schema.teamMembers).orderBy(asc(schema.teamMembers.position));
  return team.map((t) => ({ value: String(t.id), label: t.name }));
}

/** Today in New York, for a new post's publish date. */
export function todayInNewYork(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}
