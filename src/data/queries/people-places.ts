import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { db, schema } from "@/db/client";
import type { Community, TeamMember, Testimonial } from "@/data/types";
import { imageOf, loadMedia, toImage } from "./media";

const { communities, communityImages, teamMembers, testimonials, media } = schema;

type CommunityRow = typeof communities.$inferSelect;

async function hydrateCommunities(rows: CommunityRow[]): Promise<Community[]> {
  if (rows.length === 0) return [];
  const [heroes, gallery] = await Promise.all([
    loadMedia(rows.map((r) => r.heroMediaId)),
    db
      .select({ communityId: communityImages.communityId, m: media })
      .from(communityImages)
      .innerJoin(media, eq(media.id, communityImages.mediaId))
      .where(inArray(communityImages.communityId, rows.map((r) => r.id)))
      .orderBy(asc(communityImages.position)),
  ]);
  return rows.map((r) => ({
    slug: r.slug,
    name: r.name,
    tagline: r.tagline,
    hero: imageOf(heroes, r.heroMediaId),
    intro: r.introHtml,
    gallery: gallery.filter((g) => g.communityId === r.id).map((g) => toImage(g.m)),
    highlights: r.highlights,
    lat: r.lat ?? 0,
    lng: r.lng ?? 0,
    featured: r.featured,
    seoTitle: r.seoTitle ?? undefined,
    seoDescription: r.seoDescription ?? undefined,
  }));
}

export async function queryCommunities(opts: { includeDrafts?: boolean } = {}): Promise<Community[]> {
  const rows = await db
    .select()
    .from(communities)
    .where(opts.includeDrafts ? undefined : eq(communities.published, true))
    .orderBy(asc(communities.position), asc(communities.name));
  return hydrateCommunities(rows);
}

export async function queryCommunity(slug: string, opts: { includeDrafts?: boolean } = {}): Promise<Community | null> {
  const where = opts.includeDrafts ? eq(communities.slug, slug) : and(eq(communities.slug, slug), eq(communities.published, true));
  return (await hydrateCommunities(await db.select().from(communities).where(where).limit(1)))[0] ?? null;
}

type TeamRow = typeof teamMembers.$inferSelect;

async function hydrateTeam(rows: TeamRow[]): Promise<TeamMember[]> {
  const photos = await loadMedia(rows.map((r) => r.photoMediaId));
  return rows.map((r) => ({
    slug: r.slug,
    name: r.name,
    title: r.title,
    license: r.license ?? undefined,
    phone: r.phone,
    email: r.email,
    photo: imageOf(photos, r.photoMediaId),
    shortBio: r.shortBio,
    bio: r.bioHtml,
    languages: r.languages.length ? r.languages : undefined,
    social: r.social,
    reviewUrl: r.reviewUrl ?? undefined,
    order: r.position,
  }));
}

export async function queryTeam(): Promise<TeamMember[]> {
  return hydrateTeam(await db.select().from(teamMembers).where(eq(teamMembers.active, true)).orderBy(asc(teamMembers.position), asc(teamMembers.id)));
}

export async function queryTeamMember(slug: string): Promise<TeamMember | null> {
  const rows = await db.select().from(teamMembers).where(and(eq(teamMembers.slug, slug), eq(teamMembers.active, true))).limit(1);
  return (await hydrateTeam(rows))[0] ?? null;
}

/** Approved reviews only: the public site never shows one the client has not approved. */
export async function queryTestimonials(query: { agentSlug?: string } = {}): Promise<Testimonial[]> {
  const rows = await db
    .select({ t: testimonials, agentSlug: teamMembers.slug })
    .from(testimonials)
    .leftJoin(teamMembers, eq(teamMembers.id, testimonials.agentId))
    .where(and(eq(testimonials.approved, true), query.agentSlug ? eq(teamMembers.slug, query.agentSlug) : undefined))
    .orderBy(desc(testimonials.date), desc(testimonials.id));
  return rows.map(({ t, agentSlug }) => ({
    id: String(t.id),
    clientName: t.clientName,
    quote: t.quote,
    rating: t.rating as Testimonial["rating"],
    source: t.source,
    sourceUrl: t.sourceUrl ?? undefined,
    serviceType: t.serviceType,
    agentSlug: agentSlug ?? undefined,
    date: t.date,
    featured: t.featured,
    approved: t.approved,
  }));
}
