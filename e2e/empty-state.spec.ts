import { test, expect } from "@playwright/test";

// Runs against a build with NEXT_PUBLIC_SHOW_STANDINS=false (playwright.empty.config.ts).
const surfaces = ["/", "/buy", "/listings", "/communities/manhasset"];

for (const path of surfaces) {
  test(`empty listings state on ${path}`, async ({ page }) => {
    await page.goto(path);
    const main = page.getByRole("main");
    await expect(main.getByText("No listings on the site right now").first()).toBeVisible();
    await expect(main.getByRole("link", { name: "Search every MLS listing" }).first()).toHaveAttribute(
      "href",
      /searchhomesinlongisland/,
    );
    expect(await main.locator("[data-listing-card]").count()).toBe(0);
  });
}
