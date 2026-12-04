import { z } from "zod";
import { listingStatuses, propertyTypes } from "@/db/schema/content";
import { checkbox, idList, optionalDate, optionalInt, optionalNumber, optionalSlug, optionalText, optionalUrl, requiredInt, requiredNumber, requiredText, stringList } from "./fields";

export const listingSchema = z.object({
  title: requiredText("Enter a title", 200),
  status: z.enum(listingStatuses, { error: "Choose the listing status" }),
  type: z.enum(propertyTypes, { error: "Choose the property type" }),
  price: requiredInt("Enter a price"),
  featured: checkbox(),
  openHouse: optionalText(120),
  street: requiredText("Enter the street address", 200),
  city: requiredText("Enter the town or city", 120),
  state: z.preprocess((v) => (typeof v === "string" && v.trim() ? v.trim().toUpperCase() : "NY"), z.string().regex(/^[A-Z]{2}$/, "Use the two-letter state, for example NY.")),
  zip: z.preprocess((v) => (typeof v === "string" ? v.trim() : v), z.string({ error: "Enter a 5-digit ZIP code" }).regex(/^\d{5}$/, "Enter a 5-digit ZIP code")),
  lat: optionalNumber(-90, 90, "Use a latitude between -90 and 90, for example 40.7989."),
  lng: optionalNumber(-180, 180, "Use a longitude between -180 and 180, for example -73.6951."),
  beds: requiredInt("Enter the number of bedrooms", 0, 50),
  baths: requiredNumber("Enter the number of bathrooms", 0, 50),
  sqft: requiredInt("Enter the square feet", 0, 1_000_000),
  lotSize: optionalText(60),
  yearBuilt: optionalInt(1700, 2100, "Use a year like 1938."),
  taxesYearly: optionalInt(),
  hoaMonthly: optionalInt(),
  descriptionHtml: z.preprocess((v) => (typeof v === "string" ? v : ""), z.string().max(60_000, "The description is too long.")),
  features: stringList(),
  gallery: z.preprocess((v) => (Array.isArray(v) ? v.map(Number) : []), z.array(z.number().int().positive())),
  videoUrl: optionalUrl(),
  tourUrl: optionalUrl(),
  externalUrl: optionalUrl(),
  mlsNumber: optionalText(40),
  communityId: z.preprocess((v) => (v === "" || v == null ? undefined : Number(v)), z.number().int().positive().optional()),
  agents: idList(),
  soldDate: optionalDate(),
  soldPrice: optionalInt(),
  seoTitle: optionalText(160),
  seoDescription: optionalText(320),
  slug: optionalSlug(),
});

export type ListingInput = z.infer<typeof listingSchema>;
