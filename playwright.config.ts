import { defineConfig, devices } from "@playwright/test";

// Route and admin tests run against their own dev server (port 3100) reading the seeded test database
// mirza_test (sample listings published), never the development database.
const DATABASE_URL = "mysql://root:@localhost:3306/mirza_test";
// Playwright starts the web server before any global setup, so the server command prepares the database itself.
const prepareDb = `node --import tsx scripts/db-setup.ts --url=${DATABASE_URL} --fresh && node --import tsx scripts/db-seed.ts --samples=published && node --import tsx scripts/db-test-fixtures.ts`;

// The empty-state and status specs need a production build of an empty database (npm run e2e:empty).
// The screenshot spec rewrites the tracked PNGs in docs/design/screenshots; it runs only via npm run e2e:shots.
const ignored = process.env.SHOTS ? [/empty-state\.spec\.ts/] : [/empty-state\.spec\.ts/, /screenshots\.spec\.ts/];
// Dashboard specs change the shared test database (publishing a listing changes what a public spec counts), so
// they run in their own project after the public ones. Run one alone with: npx playwright test <file> --project=admin --no-deps
const adminSpecs = /admin-[\w-]+\.spec\.ts/;

export default defineConfig({
  testDir: "e2e",
  testIgnore: ignored,
  timeout: 60_000,
  // Generous: the first visit to a route compiles it on the dev server, which is slow while every worker runs.
  expect: { timeout: 20_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3100", trace: "retain-on-failure" },
  webServer: {
    command: `${prepareDb} && next dev -p 3100`,
    url: "http://localhost:3100",
    reuseExistingServer: true,
    timeout: 180_000,
    env: { DATABASE_URL, UPLOAD_DIR: "storage/test-uploads", BETTER_AUTH_SECRET: "test-only-secret-not-for-production-0123456789", BETTER_AUTH_URL: "http://localhost:3100", AUTH_RATE_LIMIT: "off" },
  },
  projects: [
    { name: "desktop", testIgnore: [...ignored, adminSpecs], use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", testIgnore: [...ignored, adminSpecs], use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    // Dashboard journeys visit many screens that compile on first use: more time per test, one test per file at once.
    { name: "admin", testMatch: adminSpecs, dependencies: ["desktop", "mobile"], fullyParallel: false, timeout: 120_000, expect: { timeout: 30_000 }, use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
  ],
});
