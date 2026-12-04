// What the JSON columns (settings values, page blocks) hold. Images are media ids here; the public getters
// turn them into `Image` objects, so replacing a file in the media library updates every place that uses it.
import type { NavItem } from "@/data/types";
import type { BlockBackground, BlockButton, CardItem, FaqItem, ResourceCategory, SiteSettings } from "@/data/types";
import type { LeadField, LeadType } from "@/lib/leads";

export type MediaRef = number;

export type StoredBlock =
  | { type: "richText"; heading?: string; intro?: string; html: string; layout?: "center" | "document"; background?: BlockBackground }
  | { type: "stats"; heading?: string; items: { value: string; label: string }[]; background?: BlockBackground }
  | { type: "steps"; heading: string; intro?: string; items: { title: string; text: string }[]; layout?: "cards" | "grid" | "list"; button?: BlockButton; background?: BlockBackground }
  | { type: "features"; heading: string; intro?: string; items: { title: string; text: string }[]; image?: MediaRef; tone?: "light" | "primary"; background?: BlockBackground }
  | { type: "faq"; heading: string; items: FaqItem[]; background?: BlockBackground }
  | { type: "cta"; heading: string; text?: string; label: string; href: string }
  | { type: "imageText"; heading: string; html: string; image: MediaRef; tone?: "light" | "primary" | "paper"; imageSide?: "left" | "right" }
  | { type: "downloadList"; heading: string; category: ResourceCategory; background?: BlockBackground }
  | { type: "cards"; heading: string; intro?: string; items: CardItem<MediaRef>[]; style?: "card" | "accent-top" | "accent-left"; columns?: 2 | 3; background?: BlockBackground }
  | { type: "listings"; heading: string; source: "featured" | "latest" | "community"; communitySlug?: string; limit: number; searchLinks?: boolean; background?: BlockBackground }
  | { type: "leadForm"; heading: string; intro?: string; formType: LeadType; submitLabel: string; faqHeading?: string; faq?: FaqItem[]; showPhone?: boolean; fields?: LeadField[]; layout?: "split" | "stacked"; background?: BlockBackground }
  | { type: "team"; heading: string; background?: BlockBackground }
  | { type: "testimonials"; heading: string; agentSlug?: string; background?: BlockBackground }
  | { type: "contactDetails"; heading: string; background?: BlockBackground }
  | { type: "officeMap"; heading: string; background?: BlockBackground };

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

export type HeroButton = BlockButton & { style?: "accent" | "outline" };
