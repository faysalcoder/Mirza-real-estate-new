import { describe, expect, it } from "vitest";
import { sanitizeHtml } from "@/lib/sanitize";

// Rich text saved from the dashboard keeps formatting and loses anything that could run code or load from
// elsewhere (plan Global Constraints allow-list).
describe("sanitizeHtml", () => {
  it("removes scripts and event handlers", () => {
    expect(sanitizeHtml('<p onclick="x()">Hi<script>alert(1)</script></p>')).toBe("<p>Hi</p>");
  });
  it("drops javascript: links but keeps http, mailto and tel", () => {
    expect(sanitizeHtml('<a href="javascript:alert(1)">x</a>')).toBe("<a>x</a>");
    expect(sanitizeHtml('<a href="https://example.com">x</a>')).toBe('<a href="https://example.com">x</a>');
    expect(sanitizeHtml('<a href="mailto:a@b.co">x</a>')).toBe('<a href="mailto:a@b.co">x</a>');
    expect(sanitizeHtml('<a href="tel:+15165550100">x</a>')).toBe('<a href="tel:+15165550100">x</a>');
  });
  it("keeps only images from the media library", () => {
    expect(sanitizeHtml('<img src="https://evil.example/x.png">')).toBe("");
    expect(sanitizeHtml('<img src="/media/2026/12/a.jpg" alt="A">')).toBe('<img src="/media/2026/12/a.jpg" alt="A" />');
  });
  it("removes iframes, styles and classes", () => {
    expect(sanitizeHtml('<iframe src="https://x"></iframe><p style="color:red" class="big">Hi</p>')).toBe("<p>Hi</p>");
  });
  it("turns a top-level heading into a section heading", () => {
    expect(sanitizeHtml("<h1>Title</h1>")).toBe("<h2>Title</h2>");
  });
  it("keeps the toolbar's formatting", () => {
    const html = "<h2>A</h2><h3>B</h3><p><strong>b</strong> <em>i</em><br /></p><ul><li>x</li></ul><ol><li>y</li></ol><blockquote><p>q</p></blockquote>";
    expect(sanitizeHtml(html)).toBe(html);
  });
});
