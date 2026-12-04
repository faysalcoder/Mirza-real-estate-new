import { test, expect, type Page } from "@playwright/test";
import { signInAs } from "./helpers/admin";

// Fields by their accessible name, exactly ("Price" must not also match "Sold price").
const box = (page: Page, name: string) => page.getByRole("textbox", { name, exact: true });
const choice = (page: Page, name: string) => page.getByRole("combobox", { name, exact: true });

async function pickFirstPhoto(page: Page) {
  await page.getByRole("button", { name: "Add photos" }).click();
  const dialog = page.getByRole("dialog", { name: "Media library" });
  await dialog.locator("li button").first().click();
  await expect(dialog).toBeHidden();
}

// A listing from first draft to published to edited to unpublished, checked on the public site each time
// (Review Focus 2: a save shows at the next request, on every page that shows the listing).
test.describe("listings in the dashboard", () => {
  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(isMobile, "the dashboard is checked at desktop width");
    await signInAs(page, "admin");
  });

  test("draft, publish, edit the price, unpublish", async ({ page }) => {
    await page.goto("/admin/listings/new");
    await box(page, "Title").fill("Bright cape on a quiet block");
    await choice(page, "Listing status").selectOption("active");
    await choice(page, "Property type").selectOption("single-family");
    await box(page, "Price").fill("999000");
    await box(page, "Street").fill("12 Test Lane");
    await box(page, "Town or city").fill("Bayside");
    await box(page, "ZIP code").fill("11364");
    await box(page, "Bedrooms").fill("3");
    await box(page, "Bathrooms").fill("2");
    await box(page, "Square feet").fill("1500");
    await choice(page, "Community").selectOption({ label: "Bayside" });
    await pickFirstPhoto(page);
    await page.getByRole("button", { name: "Save", exact: true }).click();
    await expect(page.getByRole("main").getByRole("status")).toHaveText("Saved.");
    await expect(page).toHaveURL(/\/admin\/listings\/\d+(\?created=1)?$/);

    const publicUrl = "/listings/12-test-lane-bayside";
    expect((await page.request.get(publicUrl)).status()).toBe(404);

    await page.getByRole("button", { name: "Publish" }).click();
    await expect(page.getByRole("main").getByRole("status")).toHaveText("Published.");
    await page.goto("/listings");
    await expect(page.getByRole("main")).toContainText("12 Test Lane");
    await page.goto("/communities/bayside");
    await expect(page.getByRole("main")).toContainText("12 Test Lane");
    await page.goto(publicUrl);
    await expect(page.getByRole("main")).toContainText("$999,000");

    await page.goBack();
    await page.goto("/admin/listings?q=12%20Test%20Lane");
    await page.getByRole("link", { name: /12 Test Lane/ }).click();
    await box(page, "Price").fill("1050000");
    await page.getByRole("button", { name: "Save", exact: true }).click();
    await expect(page.getByRole("main").getByRole("status")).toHaveText("Saved.");
    await page.goto(publicUrl);
    await expect(page.getByRole("main")).toContainText("$1,050,000");

    await page.goto("/admin/listings?q=12%20Test%20Lane");
    await page.getByRole("link", { name: /12 Test Lane/ }).click();
    await page.getByRole("button", { name: "Unpublish (hide from the site)" }).click();
    await expect(page.getByRole("main").getByRole("status")).toHaveText("Unpublished. It no longer shows on the site.");
    expect((await page.request.get(publicUrl)).status()).toBe(404);
  });

  test("required fields are explained under the field", async ({ page }) => {
    await page.goto("/admin/listings/new");
    await box(page, "Title").fill("No price yet");
    await page.getByRole("button", { name: "Save", exact: true }).click();
    await expect(page.getByRole("main").getByRole("alert")).toHaveText("Check the fields marked below.");
    await expect(page.getByText("Enter a price")).toBeVisible();
    await expect(box(page, "Price")).toHaveAttribute("aria-invalid", "true");
  });

  test("the list searches and filters", async ({ page }) => {
    await page.goto("/admin/listings?q=no-such-street-anywhere");
    await expect(page.getByRole("main")).toContainText("No listings found");
    await page.goto("/admin/listings?status=sold");
    await expect(page.getByRole("table")).toContainText("Jamaica Estates");
    await expect(page.getByRole("table")).not.toContainText("Strathmore");
    await page.goto("/admin/listings?q=Manhasset");
    await expect(page.getByRole("table")).toContainText("Strathmore");
  });
});
