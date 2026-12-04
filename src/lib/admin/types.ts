/** What every dashboard server action returns: data, or a message for the person (and per-field messages). */
export type ActionResult<T = undefined> =
  | { ok: true; data: T; message?: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };
