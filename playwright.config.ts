import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  // The empty-state spec needs the stand-ins-hidden build; it runs under playwright.empty.config.ts (npm run e2e:empty).
  // The screenshot spec rewrites the tracked PNGs in docs/design/screenshots; it runs only via npm run e2e:shots.
  testIgnore: process.env.SHOTS ? [/empty-state\.spec\.ts/] : [/empty-state\.spec\.ts/, /screenshots\.spec\.ts/],
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3000", trace: "retain-on-failure" },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 180_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
