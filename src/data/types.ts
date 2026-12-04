import type { LeadField, LeadType } from "@/lib/leads";

export type Image = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ListingStatus = "coming-soon" | "active" | "under-contract" | "sold";

export type PropertyType =
  | "single-family"
  | "multi-family"
  | "condo"
  | "co-op"
  | "townhouse"
  | "land"
  | "commercial"
  | "rental";

export type Listing = {
  id: string;
  slug: string;
  title: string;
  status: ListingStatus;
  price: number;
  address: { street: string; city: string; state: string; zip: string };
  lat?: number;
  lng?: number;
  type: PropertyType;
  beds: number;
  baths: number;
  sqft: number;
  lotSize?: string;
  yearBuilt?: number;
  taxesYearly?: number;
  hoaMonthly?: number;
  /** Rich-text HTML. */
  description: string;
  features: string[];
  gallery: Image[];
  mlsNumber?: string;
  externalUrl?: string;
  videoUrl?: string;
  tourUrl?: string;
  communitySlug?: string;
  agentSlugs: string[];
  featured: boolean;
  isStandIn: boolean;
  listedAt: string;
  openHouse?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export type Community = {
  slug: string;
  name: string;
  tagline: string;
  hero: Image;
  /** Rich-text HTML. */
  intro: string;
  gallery: Image[];
  highlights: string[];
  lat: number;
  lng: number;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

export type TeamMember = {
  slug: string;
  name: string;
  title: string;
  license?: string;
  phone: string;
  email: string;
  photo: Image;
  shortBio: string;
  /** Rich-text HTML. */
  bio: string;
  languages?: string[];
  social: { instagram?: string; facebook?: string; linkedin?: string; youtube?: string };
  reviewUrl?: string;
  order: number;
};

export type TestimonialSource = "zillow" | "google" | "facebook" | "direct";
export type ServiceType = "bought" | "sold" | "bought-and-sold" | "consulted";

export type Testimonial = {
  id: string;
  clientName: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  source: TestimonialSource;
  sourceUrl?: string;
  serviceType: ServiceType;
  agentSlug?: string;
  date: string;
  featured: boolean;
  approved: boolean;
};

export type PostCategory = "buyer" | "seller" | "homeowner" | "market";

export type Post = {
  slug: string;
  title: string;
  category: PostCategory;
  cover: Image;
  excerpt: string;
  /** Rich-text HTML. */
  body: string;
  authorSlug: string;
  publishedAt: string;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
};

export type Vendor = {
  id: string;
  name: string;
  category: string;
  phone?: string;
  email?: string;
  website?: string;
  address?: string;
  notes?: string;
};

export type VendorGroup = { category: string; vendors: Vendor[] };

export type ResourceCategory = "seller" | "buyer" | "compliance" | "tools";

export type Resource = {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  file?: string;
  url?: string;
};

export type SiteSettings = {
  brandName: string;
  legalName: string;
  brokerage: string;
  licenseLine: string;
  address: { street: string; city: string; state: string; zip: string };
  phone: string;
  phoneDisplay: string;
  sms: string;
  email: string;
  hours: { days: string; time: string }[];
  social: { instagram?: string; facebook?: string; youtube?: string; linkedin?: string };
  idxSearchUrl: string;
  instantValuationUrl: string;
  mortgageUrl: string;
  dpaUrl: string;
  heroesUrl: string;
  fairHousingUrl: string;
  mlsDisclaimer: string;
  serviceAreas: string[];
  established?: string;
};

/** Optional section background; without one, sections alternate white and paper. */
export type BlockBackground = "white" | "paper";
export type BlockButton = { label: string; href: string };
export type FaqItem = { q: string; a: string };
export type CardItem<Img> = { title: string; text: string; href?: string; label?: string; image?: Img };

export type Block =
  | { type: "richText"; heading?: string; intro?: string; html: string; layout?: "center" | "document"; background?: BlockBackground }
  | { type: "stats"; heading?: string; items: { value: string; label: string }[]; background?: BlockBackground }
  | { type: "steps"; heading: string; intro?: string; items: { title: string; text: string }[]; layout?: "cards" | "grid" | "list"; button?: BlockButton; background?: BlockBackground }
  | { type: "features"; heading: string; intro?: string; items: { title: string; text: string }[]; image?: Image; tone?: "light" | "primary"; background?: BlockBackground }
  | { type: "faq"; heading: string; items: FaqItem[]; background?: BlockBackground }
  | { type: "cta"; heading: string; text?: string; label: string; href: string }
  | { type: "imageText"; heading: string; html: string; image: Image; tone?: "light" | "primary" | "paper"; imageSide?: "left" | "right" }
  | { type: "downloadList"; heading: string; category: ResourceCategory; background?: BlockBackground }
  | { type: "cards"; heading: string; intro?: string; items: CardItem<Image>[]; style?: "card" | "accent-top" | "accent-left"; columns?: 2 | 3; background?: BlockBackground }
  | { type: "listings"; heading: string; source: "featured" | "latest" | "community"; communitySlug?: string; limit: number; searchLinks?: boolean; background?: BlockBackground }
  | { type: "leadForm"; heading: string; intro?: string; formType: LeadType; submitLabel: string; faqHeading?: string; faq?: FaqItem[]; showPhone?: boolean; fields?: LeadField[]; layout?: "split" | "stacked"; background?: BlockBackground }
  | { type: "team"; heading: string; background?: BlockBackground }
  | { type: "testimonials"; heading: string; agentSlug?: string; background?: BlockBackground }
  | { type: "contactDetails"; heading: string; background?: BlockBackground }
  | { type: "officeMap"; heading: string; background?: BlockBackground };

export type Page = {
  slug: string;
  title: string;
  description: string;
  /** No image: the page opens without a photo band (the contact page). */
  hero: { image?: Image; title: string; subtitle?: string; search?: boolean; buttons?: (BlockButton & { style?: "accent" | "outline" })[] };
  blocks: Block[];
  reviewStatus: "pending" | "approved";
  builtIn: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

export type Homepage = {
  hero: { title: string; subtitle: string; image: Image; searchPlaceholder: string };
  /** Limited HTML (<strong> only). */
  introHtml: string;
  tools: { heading: string; tiles: { title: string; text: string; href: string; label: string; image: Image }[] };
  ctas: { image: Image; tiles: { icon: "search" | "home" | "star"; title: string; text: string; href: string; label: string }[] };
  sections: { listings: string; communities: string; team: string; reviews: string; posts: string };
  contactBand: { heading: string; text: string; label: string; href: string; image: Image };
  featuredCommunitySlugs: string[];
  featuredTeamSlugs: string[];
};

export type NavLink = { label: string; href: string; external?: boolean };
export type NavItem = NavLink & { children?: NavLink[] };
export type Navigation = { main: NavItem[]; popular: NavLink[]; legal: NavLink[] };
