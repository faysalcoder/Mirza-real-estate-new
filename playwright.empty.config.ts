import { defineConfig, devices } from "@playwright/test";

// A production build of a database with no listings at all: every listings surface must show its designed empty
// state, and unknown slugs must answer 404 on `next start` (status.spec.ts). Port 3001, database mirza_test_empty.
const DATABASE_URL = "mysql://root:@localhost:3306/mirza_test_empty";
// Playwright starts the web server before any global setup, so the server command prepares the database itself.
const prepareDb = `node --import tsx scripts/db-setup.ts --url=${DATABASE_URL} --fresh && node --import tsx scripts/db-seed.ts --samples=none`;

export default defineConfig({
  testDir: "e2e",
  // status.spec.ts runs here too: 404 status codes only show their production behaviour on `next start`.
  testMatch: /(empty-state|status)\.spec\.ts/,
  timeout: 60_000,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3001", trace: "retain-on-failure" },
  webServer: {
    command: `${prepareDb} && next build && next start -p 3001`,
    url: "http://localhost:3001",
    reuseExistingServer: false,
    timeout: 600_000,
    env: { DATABASE_URL, UPLOAD_DIR: "storage/test-uploads", BETTER_AUTH_SECRET: "test-only-secret-not-for-production-0123456789", BETTER_AUTH_URL: "http://localhost:3001" },
  },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } }],
});
