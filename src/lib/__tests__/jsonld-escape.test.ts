import { describe, it, expect } from "vitest";
import { serializeJsonLd } from "@/lib/seo";

// Final review #7: editor-supplied titles must not be able to close the <script> tag JSON-LD lives in.
describe("serializeJsonLd", () => {
  it("escapes < so a value cannot end the script element", () => {
    const out = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toMatch(/<\/script/i);
    expect(out).toContain(String.fromCharCode(92) + "u003c/script>"); // a backslash-u003c escape, not a raw "<"
    expect(JSON.parse(out)).toEqual({ name: "</script><script>alert(1)</script>" });
  });
});
