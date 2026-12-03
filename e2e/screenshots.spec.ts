import { test, expect, type Page } from "@playwright/test";

// Visual QA (plan Task 12): a full-page shot of every route at the project's width (desktop 1440, mobile 390)
// into docs/design/screenshots/, and no horizontal overflow on any of them.
export const routes = [
  "/",
  "/buy",
  "/listings",
  "/listings/sample-colonial-manhasset",
  "/sell",
  "/sell/home-valuation",
  "/sell/why-list-with-us",
  "/sell/seller-guide",
  "/communities",
  "/communities/manhasset",
  "/about",
  "/about/team",
  "/about/team/nazneen-mirza",
  "/about/testimonials",
  "/consulting",
  "/resources",
  "/vendors",
  "/blog",
  "/blog/category/buyer",
  "/blog/why-property-buyers-need-an-expert",
  "/contact",
  "/privacy",
  "/fair-housing",
  "/standard-operating-procedures",
  "/accessibility",
  "/credits",
  "/listings/nope",
];

export function shotName(route: string, width: number) {
  const slug = route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "--");
  return `${slug}-${width}.png`;
}

// next/image lazy-loads below the fold, and off-canvas carousel slides never scroll into view: force every image
// eager, walk the page, then wait (capped) for the ones still loading.
async function loadEverything(page: Page) {
  await page.evaluate(async () => {
    document.querySelectorAll("img[loading=lazy]").forEach((img) => img.setAttribute("loading", "eager"));
    const step = window.innerHeight / 2;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.evaluate(() =>
    Promise.race([
      Promise.all(
        Array.from(document.images)
          .filter((img) => !img.complete)
          .map(
            (img) =>
              new Promise((r) => {
                img.addEventListener("load", r, { once: true });
                img.addEventListener("error", r, { once: true });
              }),
          ),
      ),
      new Promise((r) => setTimeout(r, 10_000)),
    ]),
  );
}

export async function overflow(page: Page) {
  return page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: window.innerWidth }));
}

test.describe("screenshots", () => {
  for (const route of routes) {
    test(`shoot ${route}`, async ({ page }) => {
      const width = page.viewportSize()!.width;
      const res = await page.goto(route);
      expect(res?.status()).toBe(route.endsWith("/nope") ? 404 : 200);
      await loadEverything(page);

      const { scroll, client } = await overflow(page);
      expect(scroll, `${route} overflows at ${width}px`).toBeLessThanOrEqual(client);

      await page.screenshot({ path: `docs/design/screenshots/${shotName(route, width)}`, fullPage: true, animations: "disabled" });
    });
  }
});
