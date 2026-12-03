import { test, expect } from "@playwright/test";

test.describe("about, team, testimonials, consulting", () => {
  test("about page", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/about the mirza team/i);
    await expect(page.getByRole("heading", { name: /who we are/i })).toBeVisible();
  });

  test("team index", async ({ page }) => {
    await page.goto("/about/team");
    const main = page.getByRole("main");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/meet the team/i);
    await expect(main.getByRole("link", { name: "Nazneen Mirza" })).toBeVisible();
    await expect(main.getByRole("link", { name: "Mamun Mirza" })).toBeVisible();
    await expect(main.getByRole("link", { name: /\(516\) 373-8609|\+1 516 373 8609/ }).first()).toBeVisible();
    await expect(main.getByRole("link", { name: /mirza@mirzarealestate\.com/ }).first()).toBeVisible();
  });

  test("agent bio", async ({ page, isMobile }) => {
    await page.goto("/about/team/nazneen-mirza");
    const main = page.getByRole("main");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/nazneen mirza/i);
    for (const name of ["Write me a review", "Call me", "Email me", "Home valuation"]) {
      await expect(main.getByRole("link", { name })).toBeVisible();
    }
    await expect(main.getByText(/it is all about you/i)).toBeVisible();
    await expect(main.getByRole("heading", { name: /listings/i }).first()).toBeVisible();
    await expect(main.getByRole("heading", { name: /contact nazneen/i })).toBeVisible();
    await expect(main.getByLabel("Name")).toBeVisible();
    if (isMobile) {
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    }
  });

  test("testimonials with no approved reviews", async ({ page }) => {
    await page.goto("/about/testimonials");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: /ratings and reviews/i })).toBeVisible();
    await expect(main.getByText(/reviews are on the way/i)).toBeVisible();
    await expect(main.getByRole("link", { name: /write a review/i }).first()).toBeVisible();
  });

  test("consulting", async ({ page }) => {
    await page.goto("/consulting");
    const main = page.getByRole("main");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/real estate consulting/i);
    for (const s of [/buyer & seller strategy/i, /market analysis/i, /investment/i, /negotiation/i]) {
      await expect(main.getByRole("heading", { name: s })).toBeVisible();
    }
    await expect(main.getByRole("button", { name: "Request a consultation" })).toBeVisible();
  });

  test("unknown team member is a 404", async ({ page }) => {
    const response = await page.goto("/about/team/nope");
    expect(response?.status()).toBe(404);
  });
});
