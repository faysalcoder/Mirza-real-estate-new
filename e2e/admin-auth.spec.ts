import { test, expect } from "@playwright/test";
import { ACCOUNTS, signInAs } from "./helpers/admin";

// Review Focus 1: the dashboard is for signed-in users, and admin-only screens refuse editors on the server.
test.describe("admin sign-in and roles", () => {
  test.beforeEach(({ isMobile }) => test.skip(isMobile, "the dashboard is checked at desktop width"));

  test("signed-out visitors are sent to the sign-in page", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
    await page.goto("/admin/listings");
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("a wrong password is refused with a plain message", async ({ page }) => {
    await page.goto("/admin/login");
    await page.getByLabel("Email").fill(ACCOUNTS.admin.email);
    await page.getByLabel("Password").fill("not-the-password");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("Email or password is incorrect")).toBeVisible();
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("an admin sees every screen, including Users", async ({ page }) => {
    await signInAs(page, "admin");
    const nav = page.getByRole("navigation", { name: "Dashboard" });
    for (const label of ["Overview", "Leads", "Listings", "Communities", "Team", "Testimonials", "Blog posts", "Pages", "Vendors", "Forms and resources", "Media library", "Homepage", "Site settings", "Navigation", "Users"]) {
      await expect(nav.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    await page.goto("/admin/users");
    await expect(page.getByRole("heading", { level: 1, name: "Users" })).toBeVisible();
  });

  test("an editor has no admin-only links and is refused on those screens", async ({ page }) => {
    await signInAs(page, "editor");
    const nav = page.getByRole("navigation", { name: "Dashboard" });
    for (const label of ["Users", "Site settings", "Navigation"]) await expect(nav.getByRole("link", { name: label, exact: true })).toHaveCount(0);
    await expect(nav.getByRole("link", { name: "Homepage", exact: true })).toBeVisible();
    for (const path of ["/admin/users", "/admin/settings", "/admin/navigation"]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1, name: "Not available to your account" })).toBeVisible();
    }
  });

  test("signing out returns to the sign-in page and ends the session", async ({ page }) => {
    await signInAs(page, "admin");
    await page.getByRole("button", { name: "Sign out" }).click();
    await expect(page).toHaveURL(/\/admin\/login/);
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
  });
});
