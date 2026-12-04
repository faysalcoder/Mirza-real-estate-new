import { test, expect } from "@playwright/test";

// Pages the client creates in the dashboard (fixtures in scripts/db-test-fixtures.ts) live at /<address>.
test("a published client page renders its hero and sections", async ({ page }) => {
  const res = await page.goto("/test-landing");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Test landing page" })).toBeVisible();
  await expect(page.getByText("A paragraph written in the dashboard.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Talk to us" })).toHaveAttribute("href", "/contact");
});

test("an unpublished client page is a 404", async ({ page }) => {
  const res = await page.goto("/test-landing-draft");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("client pages are in the sitemap, drafts are not", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).toContain("/test-landing</loc>");
  expect(xml).not.toContain("/test-landing-draft");
});
