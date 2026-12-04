// Loads today's site content (src/data, public/images, public/resources) into the database.
// Idempotent: rows that already exist (by web address, file path, name or key) are left as they are, so
// re-running never duplicates anything and never overwrites what the client has edited. The one exception
// is the sample listings' published flag, which follows `samples` (spec 7.8: drafts unless a test asks).
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { and, eq, sql } from "drizzle-orm";
import { imageSize } from "image-size";
import type { Db } from "./client";
import * as s from "./schema";
import type { HomepageValue, MediaRef, NavigationValue, SiteValue, StoredBlock } from "./shapes";
import { communities } from "./seed-data/communities";
import { listings } from "./seed-data/listings";
import { mainNav, popularPages } from "./seed-data/navigation";
import { pages } from "./seed-data/pages";
import { posts } from "./seed-data/posts";
import { resources } from "./seed-data/resources";
import { site } from "./seed-data/site";
import { team } from "./seed-data/team";
import { testimonials } from "./seed-data/testimonials";
import type { Image } from "@/data/types";
import type { SeedBlock as Block } from "./seed-data/types";
import { vendorCategories, vendors } from "./seed-data/vendors";
import { builtInPages } from "./seed-data/built-in-pages";
import { paragraphsToHtml } from "@/lib/html";
import { mediaUrl, writeAt } from "@/lib/storage/local";

export type SeedOptions = { samples: "draft" | "published" | "none" };

type Credit = { file: string; title: string; author: string; licence: string; source: string };

const mimeByExt: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

export async function seed(db: Db, options: SeedOptions): Promise<void> {
  const publicDir = path.resolve("public");
  const credits = JSON.parse(await readFile(path.join(publicDir, "images/stand-ins/credits.json"), "utf8")) as Credit[];
  const mediaIds = new Map<string, number>();

  /** Copies a file from public/ into storage once and returns its media id. */
  async function media(publicPath: string, alt = ""): Promise<MediaRef> {
    const known = mediaIds.get(publicPath);
    if (known) return known;
    const file = path.basename(publicPath);
    const rel = `seed/${file}`;
    const [existing] = await db.select().from(s.media).where(eq(s.media.path, rel));
    if (existing) {
      mediaIds.set(publicPath, existing.id);
      return existing.id;
    }
    const bytes = await readFile(path.join(publicDir, publicPath));
    await writeAt(rel, bytes);
    const mime = mimeByExt[path.extname(file).toLowerCase()] ?? "application/octet-stream";
    const dims = mime.startsWith("image/") ? imageSize(bytes) : undefined;
    const credit = credits.find((c) => c.file === file);
    const [res] = await db.insert(s.media).values({
      path: rel,
      url: mediaUrl(rel),
      originalName: file,
      mime,
      size: (await stat(path.join(publicDir, publicPath))).size,
      width: dims?.width ?? null,
      height: dims?.height ?? null,
      alt,
      credit: credit ? `${credit.title.replace(/^File:/, "")} by ${credit.author || "unknown"}` : null,
      licence: credit?.licence ?? null,
      sourceUrl: credit?.source ?? null,
      isStandIn: Boolean(credit),
    });
    mediaIds.set(publicPath, res.insertId);
    return res.insertId;
  }
  const img = (image: Image) => media(image.src, image.alt);

  // Settings first: the brand values everything else mentions.
  const siteValue: SiteValue = { ...site, leadRecipients: [site.email] };
  const homepage: HomepageValue = {
    hero: {
      title: site.brandName,
      subtitle: "Buy or sell your home on Long Island and in Queens with a team that answers the phone.",
      image: await media("/images/stand-ins/hero-manhasset.jpg", "A tree-lined street of brick homes in Manhasset, New York"),
      searchPlaceholder: "Search by city, neighborhood or zip code",
    },
    introHtml: `<strong>${site.brandName}</strong> is your resource for buying and selling homes in <strong>Nassau County, Suffolk County and Queens</strong>, with on-site listings, a direct line to the team and everything you need to know about the market before you make your move.`,
    tools: {
      heading: "Tools for buyers and sellers",
      tiles: [
        { title: "Find out what your home is worth", text: "A free, no-obligation valuation from agents who sell in your neighborhood.", href: "/sell/home-valuation", label: "Get your home value", image: await media("/images/stand-ins/community-manhasset.jpg", "A residential street in Manhasset") },
        { title: "Down payment assistance", text: "Programs that can cover part of your down payment and closing costs.", href: site.dpaUrl, label: "See the programs", image: await media("/images/stand-ins/community-floral-park.jpg", "A street of homes in Floral Park") },
        { title: "Mortgage pre-approval", text: "Know what you can afford before you look, through our mortgage partner.", href: site.mortgageUrl, label: "Start a pre-approval", image: await media("/images/stand-ins/band-kitchen.jpg", "A renovated kitchen") },
      ],
    },
    ctas: {
      image: await media("/images/stand-ins/band-kitchen.jpg"),
      tiles: [
        { icon: "search", title: "Search homes for sale", text: "Our listings are updated as they hit the market, so you see new homes before the crowd.", href: "/listings", label: "Search homes now" },
        { icon: "home", title: "What's your home worth?", text: "Get a free valuation from the agents who sell in your neighborhood.", href: "/sell/home-valuation", label: "Find out how" },
        { icon: "star", title: "Why list with us?", text: "Find out what sets our marketing, service and negotiation apart.", href: "/sell/why-list-with-us", label: "Read more about us" },
      ],
    },
    sections: { listings: "Home listings", communities: "Explore our communities", team: "Meet the partners", reviews: "What our clients say", posts: "From the blog" },
    contactBand: { heading: "Get in touch with us", text: "Call us today for a consultation to sell or a private showing.", label: "Contact us", href: "/contact", image: await media("/images/stand-ins/band-living.jpg") },
    featuredCommunitySlugs: [],
    featuredTeamSlugs: [],
  };
  const navigation: NavigationValue = {
    main: mainNav,
    popular: popularPages,
    legal: [
      { label: "Privacy policy and terms & conditions", href: "/privacy" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Photo credits", href: "/credits" },
    ],
  };
  for (const [key, value] of [["site", siteValue], ["homepage", homepage], ["navigation", navigation]] as const) {
    await db.insert(s.settings).values({ key, value }).onDuplicateKeyUpdate({ set: { key: sql`\`key\`` } });
  }

  // Team before everything that points at a person.
  const teamIds = new Map<string, number>();
  for (const m of team) {
    await db
      .insert(s.teamMembers)
      .values({
        slug: m.slug,
        name: m.name,
        title: m.title,
        license: m.license ?? null,
        phone: m.phone,
        email: m.email,
        photoMediaId: await img(m.photo),
        shortBio: m.shortBio,
        bioHtml: paragraphsToHtml(m.bio),
        languages: m.languages ?? [],
        social: {},
        reviewUrl: m.reviewUrl ?? null,
        position: m.order,
      })
      .onDuplicateKeyUpdate({ set: { slug: sql`slug` } });
    const [row] = await db.select({ id: s.teamMembers.id }).from(s.teamMembers).where(eq(s.teamMembers.slug, m.slug));
    teamIds.set(m.slug, row.id);
  }

  const communityIds = new Map<string, number>();
  for (const [i, c] of communities.entries()) {
    await db
      .insert(s.communities)
      .values({
        slug: c.slug,
        name: c.name,
        tagline: c.tagline,
        heroMediaId: await img(c.hero),
        introHtml: paragraphsToHtml(c.intro),
        highlights: c.highlights,
        lat: c.lat,
        lng: c.lng,
        featured: c.featured,
        published: true,
        position: i,
      })
      .onDuplicateKeyUpdate({ set: { slug: sql`slug` } });
    const [row] = await db.select({ id: s.communities.id }).from(s.communities).where(eq(s.communities.slug, c.slug));
    communityIds.set(c.slug, row.id);
  }

  if (options.samples !== "none") {
    for (const l of listings) {
      await db
        .insert(s.listings)
        .values({
          slug: l.slug,
          title: l.title,
          status: l.status,
          published: options.samples === "published",
          isSample: true,
          featured: l.featured,
          price: l.price,
          street: l.address.street,
          city: l.address.city,
          state: l.address.state,
          zip: l.address.zip,
          lat: l.lat ?? null,
          lng: l.lng ?? null,
          type: l.type,
          beds: l.beds,
          baths: l.baths,
          sqft: l.sqft,
          lotSize: l.lotSize ?? null,
          yearBuilt: l.yearBuilt ?? null,
          taxesYearly: l.taxesYearly ?? null,
          descriptionHtml: paragraphsToHtml(l.description),
          features: l.features,
          mlsNumber: l.mlsNumber ?? null,
          externalUrl: l.externalUrl ?? null,
          communityId: l.communitySlug ? (communityIds.get(l.communitySlug) ?? null) : null,
          openHouse: l.openHouse ?? null,
          listedAt: l.listedAt,
        })
        .onDuplicateKeyUpdate({ set: { slug: sql`slug` } });
      const [row] = await db.select({ id: s.listings.id }).from(s.listings).where(eq(s.listings.slug, l.slug));
      const hasImages = await db.select().from(s.listingImages).where(eq(s.listingImages.listingId, row.id));
      if (hasImages.length === 0) {
        for (const [pos, g] of l.gallery.entries()) {
          await db.insert(s.listingImages).values({ listingId: row.id, mediaId: await img(g), position: pos });
        }
        for (const [pos, slug] of l.agentSlugs.entries()) {
          const agent = teamIds.get(slug);
          if (agent) await db.insert(s.listingAgents).values({ listingId: row.id, teamMemberId: agent, position: pos });
        }
      }
    }
    await db
      .update(s.listings)
      .set({ published: options.samples === "published" })
      .where(eq(s.listings.isSample, true));
  }

  for (const t of testimonials) {
    const [exists] = await db
      .select({ id: s.testimonials.id })
      .from(s.testimonials)
      .where(and(eq(s.testimonials.clientName, t.clientName), eq(s.testimonials.date, t.date)));
    if (exists) continue;
    await db.insert(s.testimonials).values({
      clientName: t.clientName,
      quote: t.quote,
      rating: t.rating,
      source: t.source,
      sourceUrl: t.sourceUrl ?? null,
      serviceType: t.serviceType,
      agentId: t.agentSlug ? (teamIds.get(t.agentSlug) ?? null) : null,
      date: t.date,
      featured: t.featured,
      approved: t.approved,
    });
  }

  for (const p of posts) {
    await db
      .insert(s.posts)
      .values({
        slug: p.slug,
        title: p.title,
        category: p.category,
        coverMediaId: await img(p.cover),
        excerpt: p.excerpt,
        bodyHtml: paragraphsToHtml(p.body),
        authorId: teamIds.get(p.authorSlug) ?? null,
        publishedAt: p.publishedAt,
        tags: p.tags,
        published: true,
      })
      .onDuplicateKeyUpdate({ set: { slug: sql`slug` } });
  }

  const categoryIds = new Map<string, number>();
  for (const [i, name] of vendorCategories.entries()) {
    await db.insert(s.vendorCategories).values({ name, position: i }).onDuplicateKeyUpdate({ set: { name: sql`name` } });
    const [row] = await db.select({ id: s.vendorCategories.id }).from(s.vendorCategories).where(eq(s.vendorCategories.name, name));
    categoryIds.set(name, row.id);
  }
  for (const v of vendors) {
    const [exists] = await db.select({ id: s.vendors.id }).from(s.vendors).where(eq(s.vendors.name, v.name));
    if (exists) continue;
    await db.insert(s.vendors).values({
      name: v.name,
      categoryId: categoryIds.get(v.category)!,
      phone: v.phone ?? null,
      email: v.email ?? null,
      website: v.website ?? null,
      notes: v.notes ?? null,
    });
  }

  for (const [i, r] of resources.entries()) {
    const [exists] = await db.select({ id: s.resources.id }).from(s.resources).where(eq(s.resources.title, r.title));
    if (exists) continue;
    await db.insert(s.resources).values({
      title: r.title,
      description: r.description,
      category: r.category,
      mediaId: r.file ? await media(r.file) : null,
      url: r.url ?? null,
      position: i,
    });
  }

  // Pages built from blocks today, then the legal pages (their copy reads the brand values through {{tokens}},
  // so a change in Site settings reaches them; RichText fills the tokens in).
  const legalHero = await media("/images/stand-ins/band-living.jpg");
  const pageRows = [
    ...(await Promise.all(
      pages.map(async (p) => ({
        slug: p.slug,
        title: p.title,
        description: p.description,
        heroMediaId: p.hero.image ? await img(p.hero.image) : null,
        heroTitle: p.hero.title,
        heroSubtitle: p.hero.subtitle ?? null,
        blocks: withTeamSection(p.slug, await Promise.all(p.blocks.map((b) => storeBlock(b, img)))),
        reviewStatus: "approved" as const,
      })),
    )),
    ...(await builtInPages(media)).map((p) => ({ ...p, reviewStatus: "approved" as const })),
    ...legalPages.map((p) => ({ ...p, heroMediaId: legalHero, heroSubtitle: null })),
  ];
  for (const p of pageRows) {
    await db
      .insert(s.pages)
      .values({ ...p, published: true, builtIn: true })
      .onDuplicateKeyUpdate({ set: { slug: sql`slug` } });
  }
}

/** The about page shows the team just before its closing contact band. */
function withTeamSection(slug: string, blocks: StoredBlock[]): StoredBlock[] {
  if (slug !== "about") return blocks;
  const last = blocks[blocks.length - 1];
  const team: StoredBlock = { type: "team", heading: "The partners" };
  return last?.type === "cta" ? [...blocks.slice(0, -1), team, last] : [...blocks, team];
}

async function storeBlock(b: Block, img: (i: Image) => Promise<MediaRef>): Promise<StoredBlock> {
  switch (b.type) {
    case "richText":
      return { type: "richText", heading: b.heading, html: paragraphsToHtml(b.paragraphs) };
    case "imageText":
      return { type: "imageText", heading: b.heading, html: paragraphsToHtml(b.paragraphs), image: await img(b.image), tone: b.tone, imageSide: b.imageSide };
    case "features":
      return { ...b, image: b.image ? await img(b.image) : undefined };
    default:
      return b;
  }
}

const legalPages: {
  slug: string;
  title: string;
  description: string;
  heroTitle: string;
  blocks: StoredBlock[];
  reviewStatus: "pending" | "approved";
}[] = [
  {
    slug: "privacy",
    title: "Privacy policy and terms",
    description: "How the Mirza team collects and uses the information you share on this site.",
    heroTitle: "Privacy policy and terms & conditions",
    reviewStatus: "pending",
    blocks: [
      {
        type: "richText",
        layout: "document",
        html: [
          "<h2>What we collect</h2><p>When you fill in a form on this site we collect what you type: your name, email address, phone number, the property you ask about and your message. We also collect standard web analytics (pages visited, device type, approximate location) when analytics are enabled and you have accepted them.</p>",
          "<h2>How we use it</h2><p>We use your details to answer your request, to send the report or information you asked for, and to follow up about your real estate needs. By giving us your phone number you agree that we may call or text you about your request. Reply STOP to any text to opt out. Message and data rates may apply.</p>",
          "<h2>Who we share it with</h2><p>We do not sell your information. We share it only with service providers that help us run this site and our business (hosting, email, our brokerage&#39;s transaction systems) and with partners you ask us to connect you with, such as a lender.</p>",
          "<h2>Your choices</h2><p>Ask us at any time to see, correct or delete the information we hold about you by emailing {{email}}.</p>",
          "<h2>Terms of use</h2><p>Listing information is provided for your personal, non-commercial use to identify properties you may be interested in. It is deemed reliable but not guaranteed and should be independently verified. Nothing on this site is legal, tax or financial advice.</p>",
          "<p>{{legalName}} is a team with {{brokerage}}. {{licenseLine}}</p>",
        ].join(""),
      },
    ],
  },
  {
    slug: "fair-housing",
    title: "Fair housing notice",
    description: "Your rights under federal and New York State fair housing law, and how to file a complaint.",
    heroTitle: "Fair housing notice",
    reviewStatus: "pending",
    blocks: [
      {
        type: "richText",
        layout: "document",
        intro:
          "Federal, State and local fair housing laws protect individuals from housing discrimination. It is unlawful to discriminate based on certain protected characteristics, which include, but are not limited to: race, creed, color, national origin, sexual orientation, gender identity or expression, military status, sex, age, disability, marital status, lawful source of income or familial status.",
        html: [
          "<p>Real estate professionals must also comply with all fair housing laws. They may not discriminate on the basis of any protected characteristic, must not steer clients toward or away from neighborhoods, must not deny or change the terms of a transaction, and must not make statements that indicate a preference based on a protected characteristic.</p>",
          "<h2>If you believe you have been discriminated against</h2><ul><li>New York State Division of Human Rights: (888) 392-3644, dhr.ny.gov</li><li>New York State Department of State, Division of Licensing Services: (518) 474-4429, dos.ny.gov</li><li>U.S. Department of Housing and Urban Development: (800) 669-9777, hud.gov</li></ul>",
          '<p>The official New York State Fair Housing Notice is available as a PDF: <a href="{{fairHousingUrl}}">New York State Housing and Anti-Discrimination Disclosure</a>. A copy is also in our <a href="/resources">forms and disclosures</a>.</p>',
          "<p>{{legalName}} ({{brokerage}}) is committed to equal housing opportunity.</p>",
        ].join(""),
      },
    ],
  },
  {
    slug: "standard-operating-procedures",
    title: "Standardized operating procedures",
    description: "New York State standardized operating procedures for prospective homebuyers, as required by Real Property Law 442-h.",
    heroTitle: "Standardized operating procedures",
    reviewStatus: "pending",
    blocks: [
      {
        type: "richText",
        layout: "document",
        intro:
          "In accordance with New York State Real Property Law Section 442-h, {{legalName}} ({{brokerage}}) discloses the following standardized operating procedures for prospective homebuyers.",
        html: [
          "<h2>1. Identification</h2><p>Prospective clients are not required to show identification before receiving services. Identification may be requested at a later stage, for example before a private showing, where a seller requires it, or as required by law.</p>",
          "<h2>2. Exclusive representation agreement</h2><p>Prospective buyers are not required to sign an exclusive brokerage agreement before receiving services. An agreement may be offered and, if signed, will set out the terms of representation and compensation.</p>",
          "<h2>3. Pre-approval for a mortgage loan</h2><p>Prospective buyers are not required to provide a mortgage pre-approval before receiving services. A seller may require proof of financing or funds before accepting an offer or scheduling a showing, and we will tell you when that is the case.</p>",
          "<p>These procedures are applied uniformly to every prospective client. A copy is available at our office at {{address}}, and on request by email.</p>",
        ].join(""),
      },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility",
    description: "Our commitment to an accessible website and how to tell us about a problem.",
    heroTitle: "Accessibility",
    reviewStatus: "approved",
    blocks: [
      {
        type: "richText",
        layout: "document",
        intro: "We want everyone to be able to use this site, including people who rely on a screen reader, a keyboard or magnification.",
        html: [
          "<p>This site is built to the Web Content Accessibility Guidelines (WCAG) 2.1 level AA: every image has a text alternative, every form field has a visible label, the whole site can be used with a keyboard, and text keeps a readable contrast against its background.</p>",
          "<h2>Tell us about a problem</h2><p>If any part of this site is hard to use, or if you need listing information in another format, call us at {{phoneDisplay}} or email {{email}}. We will help directly and fix the page.</p>",
        ].join(""),
      },
    ],
  },
];
