import { test, expect } from "@playwright/test";

test.describe("sell pages", () => {
  test("sell landing", async ({ page }) => {
    await page.goto("/sell");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/sell your home with the mirza team/i);
    await expect(page.getByRole("main").getByRole("link", { name: "Get your home value" }).first()).toHaveAttribute("href", "/sell/home-valuation");
    await expect(page.getByRole("heading", { name: /how offers are presented/i })).toBeVisible();
  });

  test("home valuation funnel", async ({ page, isMobile }) => {
    await page.goto("/sell/home-valuation");
    const main = page.getByRole("main");
    await expect(main.getByLabel("Property address")).toBeVisible();
    await expect(main.getByLabel("Property type")).toBeVisible();
    await expect(main.getByLabel("Beds")).toBeVisible();
    await expect(main.getByLabel("Baths")).toBeVisible();

    await main.getByRole("button", { name: "Next" }).click();
    await expect(main.getByText(/write the property address/i)).toBeVisible();

    await main.getByLabel("Property address").fill("12 Plandome Road, Manhasset, NY 11030");
    await main.getByLabel("Property type").selectOption("single-family");
    await main.getByLabel("Beds").fill("4");
    await main.getByLabel("Baths").fill("2.5");
    await main.getByRole("button", { name: "Next" }).click();

    await expect(main.getByLabel("Condition")).toBeVisible();
    await page.reload();
    await expect(main.getByLabel("Condition")).toBeVisible();
    await main.getByRole("button", { name: "Back" }).click();
    await expect(main.getByLabel("Property address")).toHaveValue("12 Plandome Road, Manhasset, NY 11030");
    await main.getByRole("button", { name: "Next" }).click();

    await main.getByLabel("Condition").selectOption("good");
    await main.getByLabel("When do you plan to sell?").selectOption("3-6");
    await main.getByRole("button", { name: "Next" }).click();

    await main.getByLabel("Name").fill("Jane Tester");
    await main.getByLabel("Email").fill("not-an-email");
    await main.getByLabel("Phone").fill("516-555-0100");
    await main.getByRole("button", { name: "Get my home value report" }).click();
    await expect(main.getByText(/write an email address/i)).toBeVisible();

    await main.getByLabel("Email").fill("jane@example.com");
    await main.getByRole("button", { name: "Get my home value report" }).click();
    await expect(main.getByRole("status")).toContainText(/send your report within 24 hours/i);
    await expect(main.getByRole("link", { name: /instant online estimate/i })).toBeVisible();

    if (isMobile) {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }
  });

  test("why list with us and seller guide", async ({ page }) => {
    await page.goto("/sell/why-list-with-us");
    await expect(page.getByRole("heading", { name: /a complete marketing solution/i })).toBeVisible();
    await page.goto("/sell/seller-guide");
    await expect(page.getByRole("heading", { name: /five factors affecting the value of your property/i })).toBeVisible();
  });
});
