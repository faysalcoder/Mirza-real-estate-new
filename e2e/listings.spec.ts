import { test, expect } from "@playwright/test";

test.describe("buy and listings", () => {
  test("buy page", async ({ page, isMobile }) => {
    await page.goto("/buy");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/buy a home on long island or in queens/i);
    const main = page.getByRole("main");
    await expect(main.getByRole("link", { name: "Search every MLS listing" }).first()).toHaveAttribute(
      "href",
      /searchhomesinlongisland/,
    );
    await expect(main.getByRole("heading", { name: /buyer consultation/i })).toBeVisible();
    await expect(main.getByLabel("Name")).toBeVisible();
    if (isMobile) {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }
  });

  test("listings index filters", async ({ page }) => {
    await page.goto("/listings");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/homes for sale/i);
    const cards = page.getByRole("main").getByRole("article");
    await expect(cards).toHaveCount(6);

    await page.goto("/listings?beds=5");
    await expect(page.getByRole("main").getByRole("article")).toHaveCount(4);

    await page.goto("/listings?q=Manhasset");
    await expect(page.getByRole("main").getByRole("article")).toHaveCount(1);
    await expect(page.getByRole("main").getByRole("article").first()).toContainText(/Manhasset/);
  });

  test("listing detail", async ({ page, isMobile }) => {
    await page.goto("/listings/sample-colonial-manhasset");
    const main = page.getByRole("main");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/Strathmore/);
    await expect(main.getByText("$1,895,000").first()).toBeVisible();
    await expect(main.getByText(/5 beds/i)).toBeVisible();
    await expect(main.getByText(/3.5 baths/i)).toBeVisible();
    await expect(main.getByText(/3,420 sq ft/i)).toBeVisible();
    await expect(main.getByRole("link", { name: "Open in Google Maps" })).toBeVisible();

    const payment = main.getByTestId("monthly-payment");
    await expect(payment).toContainText(/\$/);
    const before = await payment.textContent();
    const rate = main.getByLabel("Interest rate");
    await rate.fill("7");
    await expect(payment).not.toHaveText(before ?? "");

    await main.getByLabel("Name").fill("Jane Tester");
    await main.getByLabel("Email").fill("jane@example.com");
    await main.getByLabel("Message").fill("Is this home still available?");
    await main.getByRole("button", { name: "Send my inquiry" }).click();
    await expect(main.getByRole("status")).toContainText(/your inquiry is in/i);

    if (isMobile) {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }
  });

  test("unknown listing is a 404", async ({ page }) => {
    const response = await page.goto("/listings/nope");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/page (not found|moved)/i);
  });
});
