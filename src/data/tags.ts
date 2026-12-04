// Cache tags for the public getters. Every dashboard save refreshes the tags of what it changed (Task 8).
export const TAGS = [
  "site",
  "homepage",
  "navigation",
  "listings",
  "communities",
  "team",
  "testimonials",
  "posts",
  "pages",
  "vendors",
  "resources",
  "media",
] as const;

export type Tag = (typeof TAGS)[number];
