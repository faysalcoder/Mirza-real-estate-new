import { test, expect, type Page } from "@playwright/test";
import { signInAs } from "./helpers/admin";

const box = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });
const saved = (page: Page, text = "Saved.") => expect(page.getByRole("main").getByRole("status")).toHaveText(text);

async function openFromList(page: Page, list: string, name: string | RegExp) {
  await page.goto(list);
  await page.getByRole("link", { name }).first().click();
}

test("an editor edits a community, and its page follows", async ({ page }) => {
  await signInAs(page, "editor");
  await openFromList(page, "/admin/communities", "Manhasset");
  await box(page, "Tagline").fill("Test tagline for Manhasset");
  await page.getByRole("button", { name: "Add photos" }).click();
  await page.getByRole("dialog", { name: "Media library" }).locator("li button").first().click();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await saved(page);
  await page.goto("/communities/manhasset");
  await expect(page.getByRole("main")).toContainText("Test tagline for Manhasset");
  await expect(page.locator("[data-community-gallery] img")).toHaveCount(1);
});

test("the team order and active flag drive the team pages", async ({ page }) => {
  await signInAs(page, "admin");
  await page.goto("/admin/team");
  await page.getByRole("button", { name: "Move Mamun Mirza up" }).click();
  await expect(page.getByRole("main").getByRole("status")).toHaveText("Order saved.");
  await page.goto("/about/team");
  await expect(page.getByRole("main").getByRole("heading", { level: 2 }).first()).toHaveText(/Mamun Mirza/i);

  await page.goto("/admin/team");
  await page.getByRole("button", { name: "Move Mamun Mirza down" }).click();
  await expect(page.getByRole("main").getByRole("status")).toHaveText("Order saved.");

  await openFromList(page, "/admin/team", "Mamun Mirza");
  await page.getByRole("checkbox", { name: "Active (shown on the site)" }).uncheck();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await saved(page);
  await page.goto("/about/team");
  await expect(page.getByRole("main")).not.toContainText("Mamun Mirza");
  expect((await page.request.get("/about/team/mamun-mirza")).status()).toBe(404);

  await openFromList(page, "/admin/team", "Mamun Mirza");
  await page.getByRole("checkbox", { name: "Active (shown on the site)" }).check();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await saved(page);
});

test("a team member who wrote posts cannot be deleted (Review Focus 3)", async ({ page }) => {
  await signInAs(page, "admin");
  await openFromList(page, "/admin/team", "Nazneen Mirza");
  page.once("dialog", (d) => d.accept());
  await page.getByRole("button", { name: "Delete team member" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("Nazneen Mirza wrote these blog posts");
  await expect(page.getByRole("main").getByRole("alert")).toContainText("Why Property Buyers Need an Expert");
});

test("a testimonial shows on the site only once approved", async ({ page }) => {
  await signInAs(page, "editor");
  await page.goto("/admin/testimonials/new");
  await box(page, "Client name").fill("Test Client R.");
  await box(page, "What they said").fill("They answered every call. A test review.");
  await page.getByRole("combobox", { name: "Rating", exact: true }).selectOption("5");
  await page.getByRole("combobox", { name: "Where it was posted", exact: true }).selectOption("zillow");
  await page.getByRole("combobox", { name: "What we did for them", exact: true }).selectOption("sold");
  await box(page, "Date").fill("2026-11-20");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await saved(page);
  await page.goto("/about/testimonials");
  await expect(page.getByRole("main")).not.toContainText("Test Client R.");

  await openFromList(page, "/admin/testimonials", "Test Client R.");
  await page.getByRole("button", { name: "Approve (show on the site)" }).click();
  await saved(page, "Approved. It now shows on the site.");
  await page.goto("/about/testimonials");
  await expect(page.getByRole("main")).toContainText("Test Client R.");
});
