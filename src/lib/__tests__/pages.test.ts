import { describe, expect, it } from "vitest";
import { RESERVED_PATHS, validatePageSlug } from "@/lib/pages";

// Web addresses the client chooses for new pages (Review Focus 5): never a built-in route, never taken, always safe.
describe("validatePageSlug", () => {
  it("accepts a plain lowercase address", () => {
    expect(validatePageSlug("open-house-tips", [])).toEqual({ ok: true });
    expect(validatePageSlug("2026-guide", [])).toEqual({ ok: true });
  });

  it.each([
    ["Buy", []],
    ["buy", []],
    ["admin", []],
    ["media", []],
    ["a", []],
    ["open--house", []],
    ["-tips", []],
    ["tips-", []],
    ["../x", []],
    ["open house", []],
    ["x".repeat(61), []],
    ["tips", ["tips"]],
  ])("refuses %j", (slug, existing) => {
    const r = validatePageSlug(slug, existing);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.message.length).toBeGreaterThan(10);
  });

  it("explains a clash with the site in plain words", () => {
    const r = validatePageSlug("buy", []);
    expect(!r.ok && r.message).toBe("This web address is already used by the site. Choose another.");
  });

  it("reserves every built-in top-level address", () => {
    for (const p of ["buy", "sell", "listings", "communities", "about", "blog", "contact", "admin", "media", "api", "preview", "sitemap.xml", "robots.txt"]) {
      expect(RESERVED_PATHS).toContain(p);
    }
  });
});
