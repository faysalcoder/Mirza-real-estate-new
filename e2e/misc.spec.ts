import { test, expect } from "@playwright/test";

test.describe("resources, vendors, contact, compliance, SEO", () => {
  test("resources", async ({ page }) => {
    await page.goto("/resources");
    const main = page.getByRole("main");
    for (const h of [/seller resources/i, /buyer resources/i, /forms and disclosures/i, /tools/i]) {
      await expect(main.getByRole("heading", { name: h })).toBeVisible();
    }
    expect(await main.locator('a[href$=".pdf"]').count()).toBe(8);
    await expect(main.getByRole("link", { name: /search every mls listing/i })).toBeVisible();
  });

  test("vendors", async ({ page }) => {
    await page.goto("/vendors");
    const main = page.getByRole("main");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/vendors/i);
    expect(await main.locator("[data-vendor-category]").count()).toBe(23);
    await expect(main.getByText(/Cross Country Mortgage/)).toBeVisible();
  });

  test("contact form validation and success", async ({ page, isMobile }) => {
    await page.goto("/contact");
    const main = page.getByRole("main");
    await expect(main.getByText(/1129 Northern Blvd/).first()).toBeVisible();
    await expect(main.getByRole("link", { name: /\(516\) 373-8609/ })).toBeVisible();
    await expect(main.getByRole("link", { name: /mirza@mirzarealestate\.com/ })).toBeVisible();
    await main.getByLabel("Name").fill("Jane Tester");
    await main.getByLabel("Email").fill("nope");
    await main.getByRole("button", { name: "Send my message" }).click();
    await expect(main.getByText(/write an email address/i)).toBeVisible();
    await main.getByLabel("Email").fill("jane@example.com");
    await main.getByLabel("Message").fill("Hello");
    await main.getByRole("button", { name: "Send my message" }).click();
    await expect(main.getByRole("status")).toContainText(/your message is in/i);
    if (isMobile) {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }
  });

  test("compliance pages render with a pending-review marker only in markup", async ({ page }) => {
    for (const path of ["/fair-housing", "/standard-operating-procedures", "/privacy", "/accessibility"]) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
    await page.goto("/standard-operating-procedures");
    expect(await page.locator('[data-review="pending"]').count()).toBeGreaterThan(0);
    await expect(page.getByRole("main")).not.toContainText(/to be confirmed by the brokerage/i);
  });

  test("old URLs redirect", async ({ page }) => {
    await page.goto("/properties.html");
    await expect(page).toHaveURL(/\/buy$/);
    await page.goto("/consulting.html");
    await expect(page).toHaveURL(/\/consulting$/);
  });

  test("sitemap and structured data", async ({ page, request }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    for (const path of ["/buy", "/sell/home-valuation", "/communities/manhasset", "/listings/sample-colonial-manhasset", "/blog/why-property-buyers-need-an-expert", "/vendors"]) {
      expect(xml).toContain(path);
    }
    await page.goto("/");
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ld).toContain("RealEstateAgent");
  });
});
