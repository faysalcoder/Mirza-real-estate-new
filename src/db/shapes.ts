// What the JSON columns (settings values, page blocks) hold. Images are media ids here; the public getters
// turn them into `Image` objects, so replacing a file in the media library updates every place that uses it.
import type { NavItem } from "@/data/navigation";
import type { ResourceCategory, SiteSettings } from "@/data/types";

export type MediaRef = number;

export type StoredBlock =
  | { type: "richText"; heading?: string; intro?: string; html: string }
  | { type: "stats"; heading?: string; items: { value: string; label: string }[] }
  | { type: "steps"; heading: string; intro?: string; items: { title: string; text: string }[] }
  | { type: "features"; heading: string; intro?: string; items: { title: string; text: string }[]; image?: MediaRef; tone?: "light" | "primary" }
  | { type: "faq"; heading: string; items: { q: string; a: string }[] }
  | { type: "cta"; heading: string; text?: string; label: string; href: string }
  | { type: "imageText"; heading: string; html: string; image: MediaRef; tone?: "light" | "primary" | "paper"; imageSide?: "left" | "right" }
  | { type: "downloadList"; heading: string; category: ResourceCategory };

export type SiteValue = SiteSettings & { leadRecipients: string[] };

export type HomepageValue = {
  hero: { title: string; subtitle: string; image: MediaRef; searchPlaceholder: string };
  /** Limited HTML (<strong> only) for the centred intro band. */
  introHtml: string;
  tools: { heading: string; tiles: { title: string; text: string; href: string; label: string; image: MediaRef }[] };
  ctas: { image: MediaRef; tiles: { icon: "search" | "home" | "star"; title: string; text: string; href: string; label: string }[] };
  sections: { listings: string; communities: string; team: string; reviews: string; posts: string };
  contactBand: { heading: string; text: string; label: string; href: string; image: MediaRef };
  /** Empty = every published community / every active team member. */
  featuredCommunitySlugs: string[];
  featuredTeamSlugs: string[];
};

export type NavigationValue = {
  main: NavItem[];
  popular: { label: string; href: string }[];
  legal: { label: string; href: string }[];
};
