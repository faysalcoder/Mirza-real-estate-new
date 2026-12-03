import { cacheLife } from "next/cache";

/**
 * The current time, cached for an hour so prerendered pages can show
 * "listed N days ago" and the copyright year without reading the clock
 * during prerendering (Cache Components forbids raw `new Date()` there).
 */
export async function getNow(): Promise<number> {
  "use cache";
  cacheLife("hours");
  return Date.now();
}
