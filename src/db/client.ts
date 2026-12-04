import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

export { schema };
export type Db = MySql2Database<typeof schema>;

// One pool per process. Next's dev server reloads modules, so the pool lives on globalThis there.
const globalForDb = globalThis as unknown as { mirzaPool?: mysql.Pool; mirzaDb?: Db };

function createDb(): Db {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set (see .env.example)");
  const pool = mysql.createPool({ uri: url, connectionLimit: 10, dateStrings: ["DATE"] });
  globalForDb.mirzaPool = pool;
  return drizzle({ client: pool, schema, mode: "default" });
}

/** The app's database. Created on first use so importing this module never needs a connection. */
export const db: Db = new Proxy({} as Db, {
  get(_target, prop) {
    globalForDb.mirzaDb ??= createDb();
    return Reflect.get(globalForDb.mirzaDb, prop);
  },
});

/** Ends the pool (scripts and tests). */
export async function closeDb() {
  await globalForDb.mirzaPool?.end();
  globalForDb.mirzaPool = undefined;
  globalForDb.mirzaDb = undefined;
}
