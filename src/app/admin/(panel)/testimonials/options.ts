import { asc } from "drizzle-orm";
import { db, schema } from "@/db/client";

export async function agentOptions() {
  const team = await db.select({ id: schema.teamMembers.id, name: schema.teamMembers.name }).from(schema.teamMembers).orderBy(asc(schema.teamMembers.position));
  return team.map((t) => ({ value: String(t.id), label: t.name }));
}
