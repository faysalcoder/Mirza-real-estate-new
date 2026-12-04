import { test, expect, type Page } from "@playwright/test";
import { signInAs } from "./helpers/admin";

const box = (scope: Page | ReturnType<Page["getByRole"]>, name: string) => scope.getByRole("textbox", { name, exact: true });
const saved = (page: Page, text = "Saved.") => expect(page.getByRole("main").getByRole("status")).toHaveText(text);

async function openPage(page: Page, title: string) {
  await page.goto("/admin/pages");
  await page.getByRole("link", { name: title, exact: true }).click();
}

test("edit a built-in page's sections and their order", async ({ page }) => {
  await signInAs(page, "editor");
  await openPage(page, "Buy a home");
  const form = page.getByRole("group", { name: /Section 4: Form/ });
  await box(form, "Answer 1").fill("Test answer: compensation is explained in writing first.");
  await page.getByRole("button", { name: "Move section 2 up" }).click();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await saved(page);

  await page.goto("/buy");
  await expect(page.getByRole("main")).toContainText("Test answer: compensation is explained in writing first.");
  const headings = await page.getByRole("main").getByRole("heading", { level: 2 }).allTextContents();
  expect(headings.findIndex((h) => /How buying with us works/i.test(h))).toBeLessThan(headings.findIndex((h) => /Featured listings/i.test(h)));
});

test("create, publish and find a new page; built-in addresses are refused", async ({ page }) => {
  await signInAs(page, "editor");
  await page.goto("/admin/pages/new");
  await box(page, "Page title").fill("Open house tips");
  await box(page, "Summary").fill("What to bring and what to ask at an open house.");
  await box(page, "Web address").fill("buy");
  await box(page, "Title in the photo band").fill("Open house tips");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByText("This web address is already used by the site. Choose another.")).toBeVisible();
  // A refused save keeps what was typed (React would otherwise reset the form after the action).
  await expect(box(page, "Page title")).toHaveValue("Open house tips");
  await expect(box(page, "Title in the photo band")).toHaveValue("Open house tips");
  await box(page, "Web address").fill("about");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByText("This web address is already used by the site. Choose another.")).toBeVisible();

  await box(page, "Web address").fill("open-house-tips");
  await page.getByRole("combobox", { name: "Add a section" }).selectOption("richText");
  const text = page.getByRole("group", { name: /Section 1: Text/ });
  await box(text, "Section heading").fill("Before you go");
  await text.getByRole("textbox", { name: "Text" }).click();
  await page.keyboard.type("Bring your pre-approval letter and a list of questions.");
  await page.getByRole("combobox", { name: "Add a section" }).selectOption("cta");
  const cta = page.getByRole("group", { name: /Section 2: Call to action/ });
  await box(cta, "Section heading").fill("Want a private showing?");
  await box(cta, "Button text").fill("Call us");
  await box(cta, "Button link").fill("/contact");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await saved(page);
  expect((await page.request.get("/open-house-tips")).status()).toBe(404);

  await page.getByRole("button", { name: "Publish" }).click();
  await saved(page, "Published.");
  await page.goto("/open-house-tips");
  await expect(page.getByRole("heading", { level: 1, name: "Open house tips" })).toBeVisible();
  await expect(page.getByRole("main")).toContainText("Bring your pre-approval letter");
  await expect(page.getByRole("link", { name: "Call us" })).toHaveAttribute("href", "/contact");
  expect(await (await page.request.get("/sitemap.xml")).text()).toContain("/open-house-tips</loc>");
});

test("approving the fair housing page clears its review flag", async ({ page }) => {
  await signInAs(page, "admin");
  await page.goto("/fair-housing");
  await expect(page.locator("main[data-review='pending']")).toHaveCount(1);
  await openPage(page, "Fair housing notice");
  await page.getByRole("combobox", { name: "Review status", exact: true }).selectOption("approved");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await saved(page);
  await page.goto("/fair-housing");
  await expect(page.locator("main[data-review='pending']")).toHaveCount(0);
});
