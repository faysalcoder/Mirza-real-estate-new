import { test, expect } from "@playwright/test";

test.describe("communities", () => {
  test("index lists the six communities", async ({ page }) => {
    await page.goto("/communities");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/communities/i);
    const main = page.getByRole("main");
    for (const name of ["Manhasset", "Great Neck", "Garden City", "Jamaica Estates", "Bayside", "Floral Park"]) {
      await expect(main.getByRole("link", { name: new RegExp(`^${name}$`, "i") })).toBeVisible();
    }
  });

  test("community detail", async ({ page, isMobile }) => {
    await page.goto("/communities/manhasset");
    const main = page.getByRole("main");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Manhasset/);
    await expect(main.getByText(/North Shore of Nassau County/)).toBeVisible();
    await expect(main.getByRole("heading", { name: /highlights/i })).toBeVisible();
    await expect(main.getByRole("link", { name: "Open in Google Maps" })).toBeVisible();
    await expect(main.getByRole("heading", { name: /homes for sale in manhasset/i })).toBeVisible();
    await expect(main.getByLabel("Name")).toBeVisible();
    if (isMobile) {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }
  });

  test("unknown community is a 404", async ({ page }) => {
    const response = await page.goto("/communities/nope");
    expect(response?.status()).toBe(404);
  });
});
