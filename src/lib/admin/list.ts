import { and, count, like, or, type SQL } from "drizzle-orm";
import type { AnyMySqlColumn, MySqlTable } from "drizzle-orm/mysql-core";
import { db } from "@/db/client";

export const PAGE_SIZE = 25;

/** One page of a dashboard list: optional search across columns, extra filters, order, 25 per page. */
export async function listQuery<T extends MySqlTable>(opts: {
  table: T;
  search?: { term?: string; columns: AnyMySqlColumn[] };
  where?: SQL;
  orderBy: (AnyMySqlColumn | SQL)[];
  page?: number;
  pageSize?: number;
}): Promise<{ rows: T["$inferSelect"][]; total: number; page: number; pages: number }> {
  const pageSize = opts.pageSize ?? PAGE_SIZE;
  const term = opts.search?.term?.trim();
  const search = term && opts.search ? or(...opts.search.columns.map((c) => like(c, `%${term}%`))) : undefined;
  const where = and(opts.where, search);
  const [{ n }] = await db.select({ n: count() }).from(opts.table as MySqlTable).where(where);
  const total = Number(n);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, Math.floor(opts.page ?? 1)), pages);
  const rows = await db
    .select()
    .from(opts.table as MySqlTable)
    .where(where)
    .orderBy(...opts.orderBy)
    .limit(pageSize)
    .offset((page - 1) * pageSize);
  return { rows: rows as T["$inferSelect"][], total, page, pages };
}
