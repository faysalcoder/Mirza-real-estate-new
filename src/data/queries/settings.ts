import { eq } from "drizzle-orm";
import { db, schema } from "@/db/client";
import type { HomepageValue, NavigationValue, SiteValue } from "@/db/shapes";
import type { Homepage, Navigation, SiteSettings } from "@/data/types";
import { imageOf, loadMedia } from "./media";

async function setting<T>(key: "site" | "homepage" | "navigation"): Promise<T> {
  const [row] = await db.select().from(schema.settings).where(eq(schema.settings.key, key)).limit(1);
  if (!row) throw new Error(`Setting "${key}" is missing: run npm run db:seed`);
  return row.value as T;
}

/** Public site settings. Lead notification recipients stay private (dashboard only). */
export async function querySite(): Promise<SiteSettings> {
  const value = await setting<SiteValue>("site");
  const { leadRecipients, ...site } = value;
  void leadRecipients;
  return site;
}

export async function queryHomepage(): Promise<Homepage> {
  const h = await setting<HomepageValue>("homepage");
  const media = await loadMedia([h.hero.image, h.ctas.image, h.contactBand.image, ...h.tools.tiles.map((t) => t.image)]);
  return {
    ...h,
    hero: { ...h.hero, image: imageOf(media, h.hero.image) },
    tools: { ...h.tools, tiles: h.tools.tiles.map((t) => ({ ...t, image: imageOf(media, t.image) })) },
    ctas: { ...h.ctas, image: imageOf(media, h.ctas.image) },
    contactBand: { ...h.contactBand, image: imageOf(media, h.contactBand.image) },
  };
}

export async function queryNavigation(): Promise<Navigation> {
  return setting<NavigationValue>("navigation");
}
