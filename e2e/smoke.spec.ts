import { test, expect } from "@playwright/test";

test("home renders the Mirza title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Mirza Real Estate/);
});
