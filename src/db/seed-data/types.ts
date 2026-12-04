// Shapes of the original hand-written content (paragraph arrays), used only by the seed to fill the database.
import type { Community, Image, Listing, Page, Post, ResourceCategory, TeamMember } from "@/data/types";

export type SeedListing = Omit<Listing, "description"> & { description: string[] };
export type SeedCommunity = Omit<Community, "intro" | "gallery"> & { intro: string[] };
export type SeedTeamMember = Omit<TeamMember, "bio" | "social"> & { bio: string[] };
export type SeedPost = Omit<Post, "body"> & { body: string[] };
export type SeedBlock =
  | { type: "richText"; heading?: string; paragraphs: string[] }
  | { type: "stats"; heading?: string; items: { value: string; label: string }[] }
  | { type: "steps"; heading: string; intro?: string; items: { title: string; text: string }[] }
  | { type: "features"; heading: string; intro?: string; items: { title: string; text: string }[]; image?: Image; tone?: "light" | "primary" }
  | { type: "faq"; heading: string; items: { q: string; a: string }[] }
  | { type: "cta"; heading: string; text?: string; label: string; href: string }
  | { type: "imageText"; heading: string; paragraphs: string[]; image: Image; tone?: "light" | "primary" | "paper"; imageSide?: "left" | "right" }
  | { type: "downloadList"; heading: string; category: ResourceCategory };
export type SeedPage = Omit<Page, "blocks" | "reviewStatus" | "builtIn"> & { blocks: SeedBlock[] };
