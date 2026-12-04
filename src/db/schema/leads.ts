import { sql } from "drizzle-orm";
import { index, int, mysqlEnum, mysqlTable, text, datetime, varchar } from "drizzle-orm/mysql-core";
import { id, json } from "./columns";
import { communities, listings, teamMembers } from "./content";

export const leadStatuses = [
  "new",
  "contacted",
  "qualified",
  "appointment-set",
  "closed-won",
  "closed-lost",
  "archived",
] as const;

export const leads = mysqlTable(
  "leads",
  {
    id: id(),
    type: varchar("type", { length: 30 }).notNull(),
    name: varchar("name", { length: 160 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 40 }),
    message: text("message"),
    preferredContact: varchar("preferred_contact", { length: 20 }),
    // Everything else the form sent (valuation details, subject, …), stored whole.
    fields: json<Record<string, string>>("fields").notNull(),
    listingId: int("listing_id").references(() => listings.id, { onDelete: "set null" }),
    communityId: int("community_id").references(() => communities.id, { onDelete: "set null" }),
    agentId: int("agent_id").references(() => teamMembers.id, { onDelete: "set null" }),
    sourcePage: varchar("source_page", { length: 255 }),
    utmSource: varchar("utm_source", { length: 120 }),
    utmMedium: varchar("utm_medium", { length: 120 }),
    utmCampaign: varchar("utm_campaign", { length: 120 }),
    utmTerm: varchar("utm_term", { length: 120 }),
    utmContent: varchar("utm_content", { length: 120 }),
    status: mysqlEnum("status", leadStatuses).default("new").notNull(),
    assignedTo: int("assigned_to").references(() => teamMembers.id, { onDelete: "set null" }),
    notesHtml: text("notes_html"),
    readAt: datetime("read_at", { mode: "date" }),
    createdAt: datetime("created_at", { mode: "date" }).default(sql`CURRENT_TIMESTAMP`).notNull(),
    updatedAt: datetime("updated_at", { mode: "date" }).default(sql`CURRENT_TIMESTAMP`).$onUpdate(() => new Date()).notNull(),
  },
  (t) => [index("leads_status_idx").on(t.status, t.createdAt)],
);

/** Append-only history: who changed what on a lead, and when. */
export const leadEvents = mysqlTable(
  "lead_events",
  {
    id: id(),
    leadId: int("lead_id")
      .notNull()
      .references(() => leads.id, { onDelete: "cascade" }),
    userId: varchar("user_id", { length: 36 }),
    kind: varchar("kind", { length: 30 }).notNull(),
    detail: text("detail").notNull(),
    at: datetime("at", { mode: "date" }).default(sql`CURRENT_TIMESTAMP`).notNull(),
  },
  (t) => [index("lead_events_lead_idx").on(t.leadId)],
);
