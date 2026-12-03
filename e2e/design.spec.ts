import { test, expect, type Locator } from "@playwright/test";

// Pins the measured recipes from docs/research/model-site-design.md that visual QA (plan Task 12) found drifting.
const box = async (l: Locator) => (await l.boundingBox())!;

test.describe("model-site recipes, desktop", () => {
  test.beforeEach(({ isMobile }) => test.skip(isMobile, "desktop recipe"));

  test("main nav items sit on one baseline", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    const tops = await nav.locator(":scope > a.nav-link, :scope > div > a.nav-link").evaluateAll((els) =>
      els.map((el) => {
        const r = document.createRange();
        r.selectNodeContents(el.firstChild!);
        return Math.round(r.getBoundingClientRect().top);
      }),
    );
    expect(tops.length).toBe(7);
    expect(Math.max(...tops) - Math.min(...tops)).toBeLessThanOrEqual(1);
  });

  test("third tool tile is 960 wide and centred", async ({ page }) => {
    await page.goto("/");
    const tile = page.getByRole("heading", { name: "Mortgage pre-approval" }).locator("xpath=ancestor::div[contains(@class,'relative')][2]");
    const b = await box(tile);
    expect(Math.round(b.width)).toBe(960);
    expect(Math.round(b.x)).toBe(240);
  });

  test("CTA tiles are 360 x 420 with a 12px gap over a 600px band", async ({ page }) => {
    await page.goto("/");
    const band = page.getByRole("region", { name: "Next steps" });
    expect(Math.round((await box(band)).height)).toBeGreaterThanOrEqual(600);
    const cards = band.locator("[data-cta-tile]");
    await expect(cards).toHaveCount(3);
    const [a, b] = [await box(cards.nth(0)), await box(cards.nth(1))];
    expect(Math.round(a.width)).toBe(360);
    expect(Math.round(a.height)).toBe(420);
    expect(Math.round(b.x - (a.x + a.width))).toBe(12);
  });

  test("community tiles have a 220px photo", async ({ page }) => {
    await page.goto("/");
    const photo = page.locator("a[href='/communities/manhasset'] > span").first();
    expect(Math.round((await box(photo)).height)).toBe(220);
  });

  test("footer columns sit on a 1120 container", async ({ page }) => {
    await page.goto("/");
    const grid = page.locator("footer [data-footer-columns]");
    expect(Math.round((await box(grid)).width)).toBe(1120);
  });
});

test.describe("model-site recipes, mobile", () => {
  test.beforeEach(({ isMobile }) => test.skip(!isMobile, "mobile recipe"));

  test("home hero fills the viewport with a 32px title and 22px sub-headline", async ({ page }) => {
    await page.goto("/");
    expect(Math.round((await box(page.locator("section#hero"))).height)).toBe(844);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("font-size", "32px");
    await expect(page.locator("section#hero p").first()).toHaveCSS("font-size", "22px");
  });
});

// Visual QA round 2 (inner pages): every inner page opens on a photo hero band, groups of cards centre in their column,
// the contact band ends the page.
const centred = async (items: Locator, width: number) => {
  const boxes = await items.evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map((r) => [r.left, r.right]));
  const left = Math.min(...boxes.map((b) => b[0]));
  const right = Math.max(...boxes.map((b) => b[1]));
  return Math.abs(left - (width - right));
};

test.describe("inner-page recipes", () => {
  for (const path of ["/blog", "/privacy", "/fair-housing", "/standard-operating-procedures", "/accessibility", "/credits"]) {
    test(`${path} opens on a 420px photo hero with a white h1`, async ({ page }) => {
      await page.goto(path);
      const hero = page.locator("main > section").first();
      expect(Math.round((await box(hero)).height)).toBeGreaterThanOrEqual(420);
      await expect(hero.locator("img").first()).toBeVisible();
      await expect(hero.getByRole("heading", { level: 1 })).toHaveCSS("color", "rgb(255, 255, 255)");
    });
  }

  for (const path of ["/contact", "/listings/nope"]) {
    test(`${path} has an opaque header, not a grey veil over white`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("header").first()).toHaveCSS("background-color", "rgb(31, 31, 31)");
    });
  }

  test("team cards centre in the column", async ({ page }) => {
    await page.goto("/about/team");
    const w = page.viewportSize()!.width;
    expect(await centred(page.locator("main li"), w)).toBeLessThanOrEqual(2);
  });

  test("blog grids centre their cards", async ({ page }) => {
    const w = page.viewportSize()!.width;
    await page.goto("/blog");
    expect(await centred(page.locator("[data-post-grid] [data-post-card]"), w)).toBeLessThanOrEqual(2);
    await page.goto("/blog/category/buyer");
    expect(await centred(page.locator("[data-post-grid] [data-post-card]"), w)).toBeLessThanOrEqual(2);
    await page.goto("/blog/why-buying-makes-more-sense-than-renting");
    expect(await centred(page.locator("[data-suggested] a"), w)).toBeLessThanOrEqual(2);
  });

  test("blog post: centred suggested heading, dark filled back buttons", async ({ page }) => {
    await page.goto("/blog/why-property-buyers-need-an-expert");
    await expect(page.getByRole("heading", { name: "Suggested blogs" })).toHaveCSS("text-align", "center");
    for (const name of ["Back to blog home", "Back to top"]) {
      await expect(page.getByRole("link", { name })).toHaveCSS("background-color", "rgb(31, 31, 31)");
    }
  });

  test("agent bio has a 'Begin your search' card and single-line action buttons", async ({ page }) => {
    await page.goto("/about/team/nazneen-mirza");
    const card = page.locator("[data-agent-search]");
    await expect(card.getByRole("heading", { name: /begin your search/i })).toBeVisible();
    await expect(card.getByRole("searchbox")).toBeVisible();
    const heights = await page.locator("[data-agent-actions] a").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
    expect(new Set(heights).size).toBe(1);
  });

  test("about page ends on the contact band", async ({ page }) => {
    await page.goto("/about");
    const last = page.locator("main > section").last();
    await expect(last.getByRole("heading", { name: /get in touch|find a time/i })).toBeVisible();
  });

  test("vendor category headings are 36px", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.goto("/vendors");
    await expect(page.locator("main h2").nth(1)).toHaveCSS("font-size", "36px");
  });
});

test.describe("inner-page recipes, listings and sell", () => {
  test("listing detail has an opaque header", async ({ page }) => {
    await page.goto("/listings/sample-colonial-manhasset");
    await expect(page.locator("header").first()).toHaveCSS("background-color", "rgb(31, 31, 31)");
  });

  for (const path of ["/buy", "/sell"]) {
    test(`${path} hero band is 420px`, async ({ page , isMobile }) => {
      await page.goto(path);
      const h = Math.round((await box(page.locator("main > section").first())).height);
      // 420 is the band's floor; on a phone the hero's own buttons may wrap and push it taller.
      if (isMobile) expect(h).toBeGreaterThanOrEqual(420);
      else expect(h).toBe(420);
    });
  }

  test("listings index cards sit in the 960 column", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.goto("/listings");
    const card = page.locator("[data-listing-card]").first();
    expect(Math.round((await box(card)).width)).toBeLessThanOrEqual(300);
  });

  test("a short row of listing cards is centred", async ({ page }) => {
    await page.goto("/communities/manhasset");
    const w = page.viewportSize()!.width;
    expect(await centred(page.locator("[data-listing-card]"), w)).toBeLessThanOrEqual(2);
  });

  test("why list with us has the green title band under the hero", async ({ page }) => {
    await page.goto("/sell/why-list-with-us");
    const band = page.locator("main > section").nth(1);
    await expect(band).toHaveCSS("background-color", "rgb(20, 58, 28)");
    await expect(band.getByRole("heading", { level: 2 })).toHaveCSS("color", "rgb(255, 255, 255)");
  });

  test("community intro is 20px Bebas in green and the back button is filled", async ({ page }) => {
    await page.goto("/communities/manhasset");
    const intro = page.locator("[data-community-intro] p").first();
    await expect(intro).toHaveCSS("font-size", "20px");
    await expect(intro).toHaveCSS("color", "rgb(20, 58, 28)");
    expect(await intro.evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/Bebas/);
    await expect(page.getByRole("link", { name: "Back to communities" })).toHaveCSS("background-color", "rgb(20, 58, 28)");
  });

  test("communities index tiles are 3:2 photos", async ({ page, isMobile }) => {
    test.skip(isMobile);
    await page.goto("/communities");
    const photo = page.locator("main a[href^='/communities/'] > span").first();
    const b = await box(photo);
    expect(Math.abs(b.width / b.height - 1.5)).toBeLessThan(0.02);
  });
});

test("a one-paragraph section intro is set in Bebas, as the model's intro paragraphs are", async ({ page }) => {
  await page.goto("/sell/why-list-with-us");
  const intro = page.getByRole("heading", { name: "Did you know?" }).locator("xpath=following-sibling::div[1]/p").first();
  expect(await intro.evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/Bebas/);
});
