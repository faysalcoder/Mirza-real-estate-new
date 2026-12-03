import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";

describe("design tokens", () => {
  const css = readFileSync("src/app/globals.css", "utf8");

  it("defines the Mirza palette", () => {
    expect(css).toMatch(/--color-primary:\s*#143A1C/i);
    expect(css).toMatch(/--color-accent:\s*#EBAA01/i);
    expect(css).toMatch(/--color-ink:\s*#1F1F1F/i);
    expect(css).toMatch(/--color-paper:\s*#F3F4F2/i);
  });

  it("maps the display and body font variables", () => {
    expect(css).toMatch(/--font-display:\s*var\(--font-bebas\)/);
    expect(css).toMatch(/--font-body:\s*var\(--font-open-sans\)/);
  });
});
