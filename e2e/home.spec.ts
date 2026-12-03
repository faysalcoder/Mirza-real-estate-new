import { test, expect } from "@playwright/test";

test.describe("home page", () => {
  test("hero, search and section order", async ({ page, isMobile }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Mirza Real Estate/i);

    const search = page.getByRole("searchbox", { name: /search/i });
    await expect(search).toHaveAttribute("placeholder", "Search by city, neighborhood or zip code");

    for (const name of [
      /home listings/i,
      /explore our communities/i,
      /meet the partners/i,
      /what our clients say/i,
      /from the blog/i,
      /get in touch with us/i,
    ]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }

    const main = page.getByRole("main");
    await expect(main.getByRole("link", { name: "Search homes now" })).toHaveAttribute("href", "/listings");
    await expect(main.getByRole("link", { name: "Find out how" })).toHaveAttribute("href", "/sell/home-valuation");
    await expect(main.getByRole("link", { name: "Read more about us" })).toHaveAttribute("href", "/sell/why-list-with-us");

    if (isMobile) {
      const hero = page.locator("section#hero");
      const heroBox = await hero.boundingBox();
      const searchBox = await search.boundingBox();
      expect(searchBox && heroBox && searchBox.y >= heroBox.y + heroBox.height - 1).toBeTruthy();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth).toBeLessThanOrEqual(390);
    }
  });

  test("listing tabs switch content", async ({ page }) => {
    await page.goto("/");
    const tabs = page.getByRole("tablist", { name: "Home listings" });
    await expect(tabs.getByRole("tab", { name: "Featured listings" })).toHaveAttribute("aria-selected", "true");
    const featuredCount = await page.getByRole("tabpanel").getByRole("article").count();
    await tabs.getByRole("tab", { name: "All listings" }).click();
    await expect(tabs.getByRole("tab", { name: "All listings" })).toHaveAttribute("aria-selected", "true");
    const allCount = await page.getByRole("tabpanel").getByRole("article").count();
    expect(allCount).toBeGreaterThan(featuredCount);
  });

  test("hero search navigates to listings with the query", async ({ page }) => {
    await page.goto("/");
    const search = page.getByRole("searchbox", { name: /search/i });
    // The dev server hydrates after first paint; retry the submit until the client router takes over.
    await expect(async () => {
      await search.fill("Manhasset");
      await search.press("Enter");
      await expect(page).toHaveURL(/\/listings\?q=Manhasset/, { timeout: 12000 });
    }).toPass({ timeout: 40000 });
  });
});
