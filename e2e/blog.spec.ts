import { test, expect } from "@playwright/test";

test.describe("blog", () => {
  test("index", async ({ page }) => {
    await page.goto("/blog");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: /most recent blogs/i })).toBeVisible();
    await expect(main.getByRole("region", { name: /latest posts/i })).toBeVisible();
    await expect(main.getByRole("link", { name: /home buyer topics/i })).toHaveAttribute("href", "/blog/category/buyer");
    await expect(main.getByRole("link", { name: /home seller topics/i })).toHaveAttribute("href", "/blog/category/seller");
    await expect(main.getByRole("heading", { name: /all posts/i })).toBeVisible();
    expect(await main.locator("[data-post-card]").count()).toBeGreaterThanOrEqual(3);
  });

  test("category", async ({ page }) => {
    await page.goto("/blog/category/buyer");
    const main = page.getByRole("main");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/buyer/i);
    const cards = main.locator("[data-post-card]");
    expect(await cards.count()).toBe(2);
    await expect(main.getByText("5 Reasons Millennials Are Buying Homes")).toHaveCount(0);
  });

  test("post", async ({ page, isMobile }) => {
    await page.goto("/blog/why-property-buyers-need-an-expert");
    const main = page.getByRole("main");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/why property buyers need an expert/i);
    await expect(main.getByText(/November 18, 2026/)).toBeVisible();
    const body = main.locator("[data-post-body] p").first();
    const font = await body.evaluate((el) => getComputedStyle(el).fontFamily);
    expect(font).toMatch(/Open Sans/i);
    await expect(main.getByRole("link", { name: /older post/i })).toBeVisible();
    await expect(main.getByRole("link", { name: /back to blog home/i })).toHaveAttribute("href", "/blog");
    await expect(main.getByRole("heading", { name: /suggested blogs/i })).toBeVisible();
    await expect(main.getByRole("link", { name: /talk to the team/i })).toHaveAttribute("href", "/contact");
    if (isMobile) {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }
  });

  test("unknown post is a 404", async ({ page }) => {
    const response = await page.goto("/blog/nope");
    expect(response?.status()).toBe(404);
  });
});
