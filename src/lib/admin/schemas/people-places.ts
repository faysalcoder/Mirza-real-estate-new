import { z } from "zod";
import { checkbox, mediaId, optionalDate, optionalNumber, optionalSlug, optionalText, optionalUrl, requiredText, stringList } from "./fields";

export const communitySchema = z.object({
  name: requiredText("Enter the community name", 120),
  tagline: optionalText(255),
  heroMediaId: mediaId(),
  introHtml: z.preprocess((v) => (typeof v === "string" ? v : ""), z.string().max(60_000)),
  highlights: stringList(),
  gallery: z.preprocess((v) => (Array.isArray(v) ? v.map(Number) : []), z.array(z.number().int().positive())),
  lat: optionalNumber(-90, 90, "Use a latitude between -90 and 90."),
  lng: optionalNumber(-180, 180, "Use a longitude between -180 and 180."),
  featured: checkbox(),
  seoTitle: optionalText(160),
  seoDescription: optionalText(320),
  slug: optionalSlug(),
});

export const teamMemberSchema = z.object({
  name: requiredText("Enter the name", 120),
  title: requiredText("Enter the job title, for example Associate Broker", 120),
  license: optionalText(60),
  phone: requiredText("Enter a phone number", 40),
  email: z.preprocess((v) => (typeof v === "string" ? v.trim() : v), z.string({ error: "Enter a valid email" }).email("Enter a valid email")),
  photoMediaId: mediaId(),
  shortBio: requiredText("Write one or two sentences for the team cards", 600),
  bioHtml: z.preprocess((v) => (typeof v === "string" ? v : ""), z.string().max(60_000)),
  languages: stringList(60),
  instagram: optionalUrl(),
  facebook: optionalUrl(),
  linkedin: optionalUrl(),
  youtube: optionalUrl(),
  reviewUrl: optionalUrl(),
  active: checkbox(),
  slug: optionalSlug(),
});

export const testimonialSchema = z.object({
  clientName: requiredText("Enter the client's name as they agreed to show it", 120),
  quote: requiredText("Enter what they said", 4000),
  rating: z.preprocess((v) => Number(v), z.number({ error: "Choose a rating" }).int().min(1, "Choose a rating").max(5, "Choose a rating")),
  source: z.enum(["zillow", "google", "facebook", "direct"], { error: "Choose where it was posted" }),
  sourceUrl: optionalUrl(),
  serviceType: z.enum(["bought", "sold", "bought-and-sold", "consulted"], { error: "Choose what we did for them" }),
  agentId: z.preprocess((v) => (v === "" || v == null ? undefined : Number(v)), z.number().int().positive().optional()),
  date: z.preprocess((v) => (typeof v === "string" && v.trim() ? v.trim() : undefined), z.string({ error: "Enter the date of the review" }).regex(/^\d{4}-\d{2}-\d{2}$/, "Use a date like 2026-11-20.")),
  featured: checkbox(),
});

export { optionalDate };
