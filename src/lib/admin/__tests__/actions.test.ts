// @vitest-environment node
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { adminAction } from "@/lib/admin/actions";

// Review Focus 1: a server action called without a session, or by an editor for admin-only work, does nothing.
const schema = z.object({ title: z.string().min(1, "Enter a title") });
const form = (entries: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(entries)) f.set(k, v);
  return f;
};

describe("adminAction", () => {
  it("refuses a call with no signed-in user and never runs the handler", async () => {
    let ran = false;
    const action = adminAction(schema, async () => { ran = true; return { ok: true, data: undefined }; }, { getUser: async () => null });
    expect(await action(null, form({ title: "x" }))).toEqual({ ok: false, error: "Your session has ended. Sign in again." });
    expect(ran).toBe(false);
  });

  it("refuses an editor on admin-only work", async () => {
    let ran = false;
    const action = adminAction(schema, async () => { ran = true; return { ok: true, data: undefined }; }, {
      role: "admin",
      getUser: async () => ({ id: "u1", name: "Ed", email: "ed@x.co", role: "editor" }),
    });
    expect(await action(null, form({ title: "x" }))).toEqual({ ok: false, error: "Only an admin can do this." });
    expect(ran).toBe(false);
  });

  it("returns plain field messages for invalid input", async () => {
    const action = adminAction(schema, async () => ({ ok: true, data: undefined }), { getUser: async () => ({ id: "u1", name: "A", email: "a@x.co", role: "admin" }) });
    const r = await action(null, form({ title: "" }));
    expect(r).toMatchObject({ ok: false, fieldErrors: { title: "Enter a title" } });
  });

  it("passes parsed data and the user to the handler, and turns a database error into a message", async () => {
    const user = { id: "u1", name: "A", email: "a@x.co", role: "admin" as const };
    const ok = adminAction(schema, async (data, u) => ({ ok: true, data: `${data.title} by ${u.name}` }), { getUser: async () => user });
    expect(await ok(null, form({ title: "Hello" }))).toEqual({ ok: true, data: "Hello by A" });
    const failing = adminAction(schema, async () => { throw new Error("ER_DUP_ENTRY"); }, { getUser: async () => user });
    expect(await failing(null, form({ title: "Hello" }))).toEqual({ ok: false, error: "That could not be saved. Try again, and call for help if it keeps happening." });
  });
});
