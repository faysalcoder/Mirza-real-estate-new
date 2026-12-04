import { sql } from "drizzle-orm";
import { customType, int, datetime, varchar } from "drizzle-orm/mysql-core";

// MariaDB stores JSON as LONGTEXT, so mysql2 hands back a string there while MySQL 8 hands back parsed JSON.
// This column parses either way, and is written whole (no JSON-path SQL anywhere, per the plan's constraints).
export const json = <T>(name: string) =>
  customType<{ data: T; driverData: string }>({
    dataType: () => "json",
    toDriver: (value) => JSON.stringify(value),
    fromDriver: (value) => (typeof value === "string" ? (JSON.parse(value) as T) : (value as T)),
  })(name);

export const id = () => int("id").autoincrement().primaryKey();

/** Created/updated stamps and the admin user (Better Auth id) who last saved the row. */
export const stamps = {
  createdAt: datetime("created_at", { mode: "date" }).default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime("updated_at", { mode: "date" }).default(sql`CURRENT_TIMESTAMP`).$onUpdate(() => new Date()).notNull(),
  updatedBy: varchar("updated_by", { length: 36 }),
};

export const seo = {
  seoTitle: varchar("seo_title", { length: 160 }),
  seoDescription: varchar("seo_description", { length: 320 }),
};
