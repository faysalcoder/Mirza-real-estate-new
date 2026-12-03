import { test, expect } from "@playwright/test";

// Final whole-branch review findings, each pinned by the test that first failed.
test.describe("keyboard (Review Focus 3)", () => {
  test("dropdown: the parent link navigates, its toggle opens on Enter and Escape returns focus", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop nav");
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    const toggle = nav.getByRole("button", { name: "Sell pages" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(nav.getByRole("link", { name: "Home Valuation" })).toBeVisible();
    await expect(nav.locator("[data-menu] a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(nav.getByRole("link", { name: "Home Valuation" })).toBeHidden();
    await expect(toggle).toBeFocused();

    await nav.getByRole("link", { name: "Sell", exact: true }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/sell$/);
  });

  test("mobile menu keeps focus inside while open", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press("Tab");
      expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    }
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press("Shift+Tab");
      expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    }
  });
});

test("every public form carries a Turnstile slot", async ({ page }) => {
  for (const path of ["/contact", "/buy", "/sell", "/consulting", "/listings/sample-colonial-manhasset"]) {
    await page.goto(path);
    await expect(page.locator("main form [data-turnstile-slot]").first()).toBeAttached();
  }
  await page.goto("/sell/home-valuation");
  await expect(page.locator("main form [data-turnstile-slot]")).toBeAttached();
});

test("valuation errors are tied to their fields and focus moves to the first one", async ({ page }) => {
  await page.goto("/sell/home-valuation");
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  for (const label of ["Property address", "Property type", "Beds", "Baths"]) {
    const field = page.getByLabel(label, { exact: true });
    await expect(field).toHaveAttribute("aria-invalid", "true");
    const describedBy = await field.getAttribute("aria-describedby");
    expect(describedBy, label).toBeTruthy();
    await expect(page.locator(`[id="${describedBy}"]`)).not.toBeEmpty();
  }
  await expect(page.getByLabel("Property address", { exact: true })).toBeFocused();
});

test("footer legal links: one separator between links on desktop, none on a phone", async ({ page, isMobile }) => {
  await page.goto("/privacy");
  const legal = page.getByRole("contentinfo").locator("p").filter({ hasText: "Photo credits" });
  const text = (await legal.innerText()).replace(/\s+/g, " ");
  if (isMobile) expect(text).not.toContain("|");
  // innerText drops CSS margins, so the separators show as bare pipes; the bug was three per gap.
  else expect(text).toMatch(/conditions\s*\|\s*Accessibility\s*\|\s*Photo credits/i);
});
