import { z } from "zod";

// Field rules shared by the dashboard forms. Every message is written for the client.
const blankToUndefined = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);
const toNumber = (v: unknown) => {
  if (typeof v !== "string") return v;
  const cleaned = v.replace(/[,$\s]/g, "");
  return cleaned === "" ? undefined : Number(cleaned);
};

export const requiredText = (message: string, max = 200) =>
  z.preprocess((v) => (typeof v === "string" ? v.trim() : v), z.string({ error: message }).min(1, message).max(max, `Use ${max} characters or fewer.`));

export const optionalText = (max = 255) =>
  z.preprocess((v) => (typeof v === "string" ? v.trim() || undefined : v), z.string().max(max, `Use ${max} characters or fewer.`).optional());

export const requiredInt = (message: string, min = 0, max = 2_000_000_000) =>
  z.preprocess(toNumber, z.number({ error: message }).int("Use a whole number.").min(min, message).max(max, "That number is too large."));

export const optionalInt = (min = 0, max = 2_000_000_000, message = "Use a whole number.") =>
  z.preprocess(toNumber, z.number({ error: message }).int(message).min(min, message).max(max, message).optional());

export const requiredNumber = (message: string, min = 0, max = 1_000) =>
  z.preprocess(toNumber, z.number({ error: message }).min(min, message).max(max, message));

export const optionalNumber = (min: number, max: number, message: string) =>
  z.preprocess(toNumber, z.number({ error: message }).min(min, message).max(max, message).optional());

export const checkbox = () => z.preprocess((v) => v === "on" || v === true || v === "true", z.boolean());

export const optionalUrl = (message = "Start the link with https://") =>
  z.preprocess(blankToUndefined, z.string().trim().max(500).regex(/^https?:\/\/\S+$/, message).optional());

export const optionalDate = (message = "Use a date like 2026-12-31.") =>
  z.preprocess(blankToUndefined, z.string().regex(/^\d{4}-\d{2}-\d{2}$/, message).optional());

/** A media library id from a picker (empty = none). */
export const mediaId = () => z.preprocess((v) => (v === "" || v == null ? undefined : Number(v)), z.number().int().positive().optional());

/** Ids from checkboxes posted as `name[]`. */
export const idList = () => z.preprocess((v) => (v == null ? [] : Array.isArray(v) ? v.map(Number) : [Number(v)]), z.array(z.number().int().positive()));

/** A list from a ListEditor (`json:name`). */
export const stringList = (max = 200) => z.preprocess((v) => (Array.isArray(v) ? v : []), z.array(z.string().trim().min(1).max(max)));

export const optionalSlug = () => z.preprocess(blankToUndefined, z.string().trim().max(120).optional());
