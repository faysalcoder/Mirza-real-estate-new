import { test, expect } from "@playwright/test";
import { signInAs } from "./helpers/admin";

// The media library: uploads with alt text, limits on type and size, files served at /media, no deleting a file in
// use (Review Focus 3), and photo credits built from the library.
test.describe("media library", () => {
  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(isMobile, "the dashboard is checked at desktop width");
    await signInAs(page, "admin");
  });

  test("uploads an image with its description and serves it", async ({ page, request }) => {
    await page.goto("/admin/media");
    await page.getByLabel("Choose a file").setInputFiles("public/images/stand-ins/listing-2.jpg");
    await page.getByLabel("Describe the image").fill("Test front porch");
    await page.getByRole("button", { name: "Upload" }).click();
    await expect(page.getByRole("main").getByRole("status")).toHaveText("Uploaded.");
    const card = page.locator("[data-media-item]", { has: page.getByRole("img", { name: "Test front porch" }) });
    await expect(card).toBeVisible();
    await expect(card).toContainText(/\d+ × \d+/);
    const src = await card.locator("[data-media-url]").getAttribute("data-media-url");
    const res = await request.get(src!);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/jpeg");
    expect(res.headers()["x-content-type-options"]).toBe("nosniff");
  });

  test("refuses files of the wrong type or too large, and images without a description", async ({ page }) => {
    await page.goto("/admin/media");
    await page.getByLabel("Choose a file").setInputFiles({ name: "logo.svg", mimeType: "image/svg+xml", buffer: Buffer.from("<svg/>") });
    await page.getByLabel("Describe the image").fill("A logo");
    await page.getByRole("button", { name: "Upload" }).click();
    await expect(page.getByRole("main").getByRole("alert")).toHaveText("Use a JPEG, PNG, WebP or AVIF image, or a PDF.");

    await page.getByLabel("Choose a file").setInputFiles({ name: "huge.jpg", mimeType: "image/jpeg", buffer: Buffer.alloc(11 * 1024 * 1024, 1) });
    await page.getByRole("button", { name: "Upload" }).click();
    await expect(page.getByRole("main").getByRole("alert")).toHaveText("This image is larger than 10 MB. Use a smaller one.");

    await page.getByLabel("Choose a file").setInputFiles("public/images/stand-ins/listing-3.jpg");
    await page.getByLabel("Describe the image").fill("");
    await page.getByRole("button", { name: "Upload" }).click();
    await expect(page.getByRole("main").getByRole("alert")).toHaveText("Describe the image for people who cannot see it.");
  });

  test("will not delete a file that is in use, and says where", async ({ page }) => {
    await page.goto("/admin/media?q=community-manhasset");
    await page.locator("[data-media-item]").first().getByRole("link", { name: "Edit" }).click();
    await expect(page.getByText("Used in")).toBeVisible();
    await expect(page.getByText("Community: Manhasset")).toBeVisible();
    page.once("dialog", (d) => d.accept());
    await page.getByRole("button", { name: "Delete this file" }).click();
    await expect(page.getByRole("main").getByRole("alert")).toContainText("This file is used in: Community: Manhasset");
  });

  test("photo credits come from the library", async ({ page }) => {
    await page.goto("/credits");
    await expect(page.getByRole("main")).toContainText("AITFFan1");
    await expect(page.getByRole("main")).toContainText("CC BY-SA");
  });
});
