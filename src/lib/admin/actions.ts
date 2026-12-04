import type { z } from "zod";
import { currentUser, type AdminUser } from "./guard";
import type { ActionResult } from "./types";

/**
 * Turns form data into plain values for zod: `name[]` collects repeated fields into an array, and a value posted
 * under `json:name` (lists, sections) is parsed. Everything else stays a string; checkboxes post "on".
 */
export function formToObject(formData: FormData): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [rawKey, value] of formData.entries()) {
    if (typeof value !== "string") {
      out[rawKey] = value;
      continue;
    }
    if (rawKey.startsWith("$ACTION")) continue;
    if (rawKey.startsWith("json:")) {
      try {
        out[rawKey.slice(5)] = JSON.parse(value);
      } catch {
        out[rawKey.slice(5)] = undefined;
      }
    } else if (rawKey.endsWith("[]")) {
      const key = rawKey.slice(0, -2);
      out[key] = [...((out[key] as string[]) ?? []), value];
    } else {
      out[rawKey] = value;
    }
  }
  return out;
}

/**
 * Every dashboard write goes through this: the signed-in user and role are checked on the server first (Review
 * Focus 1), input is validated with plain-English field messages, and database errors become a message instead
 * of a crash. `getUser` exists for tests.
 */
export function adminAction<S extends z.ZodType, T = undefined>(
  schema: S,
  handler: (data: z.infer<S>, user: AdminUser, formData: FormData) => Promise<ActionResult<T>>,
  opts: { role?: "admin"; getUser?: () => Promise<AdminUser | null> } = {},
) {
  return async (_prev: ActionResult<T> | null, formData: FormData): Promise<ActionResult<T>> => {
    const user = await (opts.getUser ?? currentUser)();
    if (!user) return { ok: false, error: "Your session has ended. Sign in again." };
    if (opts.role === "admin" && user.role !== "admin") return { ok: false, error: "Only an admin can do this." };
    const parsed = schema.safeParse(formToObject(formData));
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.join(".");
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return { ok: false, error: "Check the fields marked below.", fieldErrors };
    }
    try {
      return await handler(parsed.data, user, formData);
    } catch (e) {
      // Next uses thrown values for redirect()/notFound(); let those through.
      if (e && typeof e === "object" && "digest" in e) throw e;
      console.error("[admin action]", e);
      return { ok: false, error: "That could not be saved. Try again, and call for help if it keeps happening." };
    }
  };
}
