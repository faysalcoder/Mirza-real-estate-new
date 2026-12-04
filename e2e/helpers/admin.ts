import { expect, type Page } from "@playwright/test";

// Test accounts created by scripts/db-test-fixtures.ts in mirza_test.
export const ACCOUNTS = {
  admin: { email: "admin@test.local", password: "admin-password-1", name: "Test Admin" },
  editor: { email: "editor@test.local", password: "editor-password-1", name: "Test Editor" },
} as const;

export async function signInAs(page: Page, who: keyof typeof ACCOUNTS) {
  const { email, password } = ACCOUNTS[who];
  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Overview" })).toBeVisible();
}
