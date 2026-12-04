import { describe, expect, it } from "vitest";
import { paragraphsToHtml, plainText } from "@/lib/html";

describe("html helpers", () => {
  it("escapes paragraphs", () => {
    expect(paragraphsToHtml(["A & B", "<x>"])).toBe("<p>A &amp; B</p><p>&lt;x&gt;</p>");
  });
  it("turns rich text into a short plain description", () => {
    expect(plainText("<h2>Big</h2><p>Bright &amp; airy <strong>cape</strong>.</p>")).toBe("Big Bright & airy cape .");
    expect(plainText(`<p>${"word ".repeat(60)}</p>`, 30)).toBe("word word word word word word…");
  });
});
