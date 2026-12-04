import { z } from "zod";
import { leadTypes } from "@/lib/leads";
import { checkbox, mediaId, optionalSlug, optionalText, requiredText } from "./fields";

const text = (max = 300) => z.string().trim().max(max).optional().transform((v) => v || undefined);
const heading = (label = "Give the section a heading") => z.string({ error: label }).trim().min(1, label).max(200);
const background = z.enum(["white", "paper"]).optional();
const items = <T extends z.ZodRawShape>(shape: T) => z.array(z.object(shape)).max(40);
const link = z.string().trim().max(500).regex(/^(\/[\w\-./?=&#%]*|https?:\/\/\S+|mailto:\S+|tel:\+?[\d\s()-]+)$/, "Use a site address like /contact, or a full link starting with https://");
const image = z.number().int().positive();

/** Every section type the page editor offers; matches the site's Block union (images are media ids). */
export const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("richText"), heading: text(200), intro: text(2000), html: z.string().max(200_000), layout: z.enum(["center", "document"]).optional(), background }),
  z.object({ type: z.literal("stats"), heading: text(200), items: items({ value: z.string().trim().min(1).max(40), label: z.string().trim().min(1).max(120) }), background }),
  z.object({ type: z.literal("steps"), heading: heading(), intro: text(600), items: items({ title: z.string().trim().min(1).max(160), text: z.string().trim().max(1000) }), layout: z.enum(["cards", "grid", "list"]).optional(), button: z.object({ label: z.string().trim().min(1).max(80), href: link }).optional(), background }),
  z.object({ type: z.literal("features"), heading: heading(), intro: text(600), items: items({ title: z.string().trim().min(1).max(160), text: z.string().trim().max(1000) }), image: image.optional(), tone: z.enum(["light", "primary"]).optional(), background }),
  z.object({ type: z.literal("faq"), heading: heading(), items: items({ q: z.string().trim().min(1).max(300), a: z.string().trim().min(1).max(3000) }), background }),
  z.object({ type: z.literal("cta"), heading: heading(), text: text(300), label: z.string({ error: "Enter the button text" }).trim().min(1, "Enter the button text").max(80), href: link }),
  z.object({ type: z.literal("imageText"), heading: heading(), html: z.string().max(100_000), image: z.number({ error: "Choose a photo" }).int().positive(), tone: z.enum(["light", "primary", "paper"]).optional(), imageSide: z.enum(["left", "right"]).optional() }),
  z.object({ type: z.literal("downloadList"), heading: heading(), category: z.enum(["seller", "buyer", "compliance", "tools"]), background }),
  z.object({ type: z.literal("cards"), heading: heading(), intro: text(600), items: items({ title: z.string().trim().min(1).max(160), text: z.string().trim().max(1000), href: link.optional().or(z.literal("").transform(() => undefined)), label: z.string().trim().max(80).optional() }), style: z.enum(["card", "accent-top", "accent-left"]).optional(), columns: z.union([z.literal(2), z.literal(3)]).optional(), background }),
  z.object({ type: z.literal("listings"), heading: heading(), source: z.enum(["featured", "latest", "community"]), communitySlug: text(80), limit: z.number().int().min(1).max(12), searchLinks: z.boolean().optional(), background }),
  z.object({
    type: z.literal("leadForm"),
    heading: z.string().trim().max(200),
    intro: text(1000),
    formType: z.enum(leadTypes),
    submitLabel: z.string({ error: "Enter the button text" }).trim().min(1, "Enter the button text").max(80),
    faqHeading: text(200),
    faq: items({ q: z.string().trim().min(1).max(300), a: z.string().trim().min(1).max(3000) }).optional(),
    showPhone: z.boolean().optional(),
    fields: z.array(z.object({ name: z.string(), label: z.string(), type: z.enum(["text", "email", "tel", "textarea", "select"]).optional(), required: z.boolean().optional(), options: z.array(z.string()).optional(), autoComplete: z.string().optional(), placeholder: z.string().optional() })).optional(),
    layout: z.enum(["split", "stacked"]).optional(),
    background,
  }),
  z.object({ type: z.literal("team"), heading: heading(), background }),
  z.object({ type: z.literal("testimonials"), heading: heading(), agentSlug: text(80), background }),
  z.object({ type: z.literal("contactDetails"), heading: heading(), background }),
  z.object({ type: z.literal("officeMap"), heading: heading(), background }),
]);

export const pageSchema = z.object({
  title: requiredText("Enter the page title", 200),
  slug: optionalSlug(),
  description: requiredText("Write one sentence describing the page (used by search engines)", 320),
  heroTitle: requiredText("Enter the title shown at the top of the page", 200),
  heroSubtitle: optionalText(320),
  heroMediaId: mediaId(),
  heroSearch: checkbox(),
  heroButtons: z.preprocess((v) => (Array.isArray(v) ? v : []), z.array(z.object({ label: z.string().trim().min(1).max(80), href: link })).max(3)),
  reviewStatus: z.enum(["pending", "approved"]).default("approved"),
  blocks: z.preprocess((v) => (Array.isArray(v) ? v : []), z.array(blockSchema).max(40)),
  seoTitle: optionalText(160),
  seoDescription: optionalText(320),
});
