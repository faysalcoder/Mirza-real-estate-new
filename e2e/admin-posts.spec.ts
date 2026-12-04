import { test, expect, type Page } from "@playwright/test";
import { signInAs } from "./helpers/admin";

const box = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });

// A blog post written in the editor: preview while it is a draft, public only after Publish, and unsafe HTML
// never reaches the site.
test("write, preview and publish a blog post", async ({ page, browser }) => {
  await signInAs(page, "editor");
  await page.goto("/admin/posts/new");
  await box(page, "Title").fill("Test post about closing costs");
  await page.getByRole("combobox", { name: "Category", exact: true }).selectOption("buyer");
  await box(page, "Excerpt").fill("What closing costs are and who pays them.");
  await page.getByRole("button", { name: "Choose" }).first().click();
  await page.getByRole("dialog", { name: "Media library" }).locator("li button").first().click();

  const editor = page.getByRole("textbox", { name: "Article" });
  await editor.click();
  await page.getByRole("button", { name: "Heading", exact: true }).click();
  await page.keyboard.type("What you will pay");
  await page.keyboard.press("Enter");
  await page.keyboard.type("Expect to pay ");
  await page.getByRole("button", { name: "Bold", exact: true }).click();
  await page.keyboard.type("two to five percent");
  await page.getByRole("button", { name: "Bold", exact: true }).click();
  await page.keyboard.type(" of the price.");
  await page.getByRole("button", { name: "Image", exact: true }).click();
  await page.getByRole("dialog", { name: "Media library" }).locator("li button").first().click();
  // An attempt to sneak a script in with the article (as a crafted request would).
  await page.evaluate(() => {
    const input = document.querySelector<HTMLInputElement>('input[name="bodyHtml"]')!;
    input.value += '<script>window.__injected = 1</script><p onclick="window.__injected = 2">Click</p>';
  });
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByRole("main").getByRole("status")).toHaveText("Saved.");

  const previewHref = await page.getByRole("link", { name: "Preview" }).getAttribute("href");
  expect(previewHref).toMatch(/^\/preview\/post\/\d+$/);
  await page.goto(previewHref!);
  await expect(page.getByText("Preview — not published")).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "What you will pay" })).toBeVisible();
  await expect(page.locator("[data-post-body] strong")).toHaveText("two to five percent");
  await expect(page.locator("[data-post-body] img")).toHaveCount(1);

  const stranger = await browser.newPage();
  expect((await stranger.goto(previewHref!))?.status()).toBe(404);
  const publicUrl = "/blog/test-post-about-closing-costs";
  expect((await stranger.goto(publicUrl))?.status()).toBe(404);

  await page.goBack();
  await page.getByRole("button", { name: "Publish" }).click();
  await expect(page.getByRole("main").getByRole("status")).toHaveText("Published.");

  await stranger.goto("/blog");
  await expect(stranger.getByRole("main")).toContainText("Test post about closing costs");
  await stranger.goto("/blog/category/buyer");
  await expect(stranger.getByRole("main")).toContainText("Test post about closing costs");
  const res = await stranger.goto(publicUrl);
  expect(res?.status()).toBe(200);
  await expect(stranger.locator("[data-post-body] strong")).toHaveText("two to five percent");
  expect(await stranger.content()).not.toContain("__injected");
  await stranger.close();
});
