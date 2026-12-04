// Creates the database named in the URL (only mirza or mirza_*) if it is missing, then applies drizzle/ migrations.
// Usage: npm run db:setup [-- --url=mysql://root:@localhost:3306/mirza_test] [--fresh]
// --fresh drops and recreates the database first; it is refused for anything but a mirza_test* database.
import { drizzle } from "drizzle-orm/mysql2";
import { migrate } from "drizzle-orm/mysql2/migrator";
import mysql from "mysql2/promise";

/** The database name from a mysql:// URL; refuses anything but mirza or mirza_* (never another project's). */
export function assertMirzaDatabase(url: string): string {
  const name = new URL(url).pathname.replace(/^\//, "");
  if (!/^mirza(_[a-z0-9_]+)?$/.test(name)) throw new Error(`Refusing to use "${name}": only mirza or mirza_* databases`);
  return name;
}

/** Only throwaway test databases may be dropped. */
export function assertFreshAllowed(name: string): void {
  if (!/^mirza_test(_[a-z0-9_]+)?$/.test(name)) throw new Error(`Refusing to drop "${name}": --fresh is for mirza_test* databases only`);
}

export async function setupDatabase(url: string, opts: { fresh?: boolean } = {}) {
  const name = assertMirzaDatabase(url);
  if (opts.fresh) assertFreshAllowed(name);
  const serverUrl = new URL(url);
  serverUrl.pathname = "/";
  const server = await mysql.createConnection(serverUrl.toString());
  if (opts.fresh) await server.query(`DROP DATABASE IF EXISTS \`${name}\``);
  await server.query(`CREATE DATABASE IF NOT EXISTS \`${name}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await server.end();
  const conn = await mysql.createConnection(url);
  await migrate(drizzle({ client: conn }), { migrationsFolder: "drizzle" });
  await conn.end();
  return name;
}

const isMain = process.argv[1] && /db-setup\.ts$/.test(process.argv[1]);
if (isMain) {
  const arg = process.argv.find((a) => a.startsWith("--url="));
  const url = arg ? arg.slice(6) : process.env.DATABASE_URL;
  if (!url) {
    console.error("Set DATABASE_URL or pass --url=");
    process.exit(1);
  }
  setupDatabase(url, { fresh: process.argv.includes("--fresh") })
    .then((name) => console.log(`Database ${name} is ready.`))
    .catch((e) => {
      console.error(e instanceof Error ? e.message : e);
      process.exit(1);
    });
}
