import { updateTag } from "next/cache";
import type { Tag } from "@/data/tags";
import { TAGS } from "@/data/tags";

/** For each kind of content, every public cache tag whose pages show it (a listing also shows on its community). */
export const TAGS_FOR: Record<Tag, Tag[]> = {
  site: ["site"],
  homepage: ["homepage"],
  navigation: ["navigation"],
  listings: ["listings", "communities", "team"],
  communities: ["communities", "listings"],
  team: ["team", "listings", "posts", "testimonials"],
  testimonials: ["testimonials"],
  posts: ["posts"],
  pages: ["pages"],
  vendors: ["vendors"],
  resources: ["resources"],
  media: [...TAGS],
};

/** After a dashboard save: the public pages that show this content read it again on their next request. */
export function refresh(...kinds: Tag[]) {
  for (const tag of new Set(kinds.flatMap((k) => TAGS_FOR[k]))) updateTag(tag);
}
