import { test, expect } from "@playwright/test";

// Final review #1 (Review Focus 5): unknown slugs answer with HTTP 404, also on a production server, where
// Cache Components would otherwise stream the shell with a 200 before notFound() runs.
const missing = ["/listings/nope", "/communities/nope", "/blog/nope", "/about/team/nope", "/blog/category/nope", "/no-such-page"];

for (const path of missing) {
  test(`${path} is a 404 with the site's not-found page`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  });
}

test("a known slug still renders with 200", async ({ page }) => {
  const res = await page.goto("/communities/manhasset");
  expect(res?.status()).toBe(200);
});
