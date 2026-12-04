/** Every top-level address the site itself uses; a client page can never take one of these. */
export const RESERVED_PATHS: string[] = [
  "buy",
  "sell",
  "listings",
  "communities",
  "about",
  "consulting",
  "resources",
  "vendors",
  "blog",
  "contact",
  "privacy",
  "fair-housing",
  "standard-operating-procedures",
  "accessibility",
  "credits",
  "admin",
  "media",
  "api",
  "preview",
  "sitemap.xml",
  "robots.txt",
  "favicon.ico",
  "images",
  "resources-files",
  "_next",
];

export type SlugCheck = { ok: true } | { ok: false; message: string };

/** Checks the web address of a page the client creates: /<slug>, one level. Messages are for the client. */
export function validatePageSlug(slug: string, existing: string[]): SlugCheck {
  if (slug.length < 2 || slug.length > 60) return { ok: false, message: "Use between 2 and 60 characters for the web address." };
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    return { ok: false, message: "Use lowercase letters, numbers and single dashes only, for example open-house-tips." };
  }
  if (RESERVED_PATHS.includes(slug)) return { ok: false, message: "This web address is already used by the site. Choose another." };
  if (existing.includes(slug)) return { ok: false, message: "Another page already uses this web address. Choose another." };
  return { ok: true };
}
