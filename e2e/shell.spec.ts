import { test, expect } from "@playwright/test";

test.describe("site shell", () => {
  test("desktop header, dropdowns, footer and skip link", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "Buy", exact: true })).toBeVisible();
    for (const label of ["Sell", "Communities", "About", "Resources", "Blog", "Contact"]) {
      await expect(nav.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    await expect(page.getByRole("banner").getByRole("link", { name: "Home Value" })).toBeVisible();

    await nav.getByRole("link", { name: "Sell", exact: true }).hover();
    await expect(nav.getByRole("link", { name: "Home Valuation" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(nav.getByRole("link", { name: "Home Valuation" })).toBeHidden();

    const footer = page.getByRole("contentinfo");
    await expect(footer.getByText("Popular pages")).toBeVisible();
    await expect(footer.getByText(/Northern Blvd/)).toBeVisible();
    await expect(footer.getByRole("link", { name: "Fair Housing Notice" })).toBeVisible();

    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });

  test("mobile menu opens, closes with Escape, no horizontal overflow", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
    await toggle.click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Buy", exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(390);
  });
});
