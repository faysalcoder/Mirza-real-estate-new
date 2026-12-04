import { asc } from "drizzle-orm";
import { db, schema } from "@/db/client";

/** Choices for the listing form: communities and team members. */
export async function listingOptions() {
  const [communities, team] = await Promise.all([
    db.select({ id: schema.communities.id, name: schema.communities.name }).from(schema.communities).orderBy(asc(schema.communities.name)),
    db.select({ id: schema.teamMembers.id, name: schema.teamMembers.name }).from(schema.teamMembers).orderBy(asc(schema.teamMembers.position)),
  ]);
  return { communityOptions: communities.map((c) => ({ value: String(c.id), label: c.name })), agentOptions: team };
}
