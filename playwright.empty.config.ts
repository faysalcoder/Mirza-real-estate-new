import { defineConfig, devices } from "@playwright/test";

// The empty-listings build: stand-in listings hidden, so every listings surface shows its empty state.
// Static pages bake the data in at build time, so this needs its own build on port 3001.
export default defineConfig({
  testDir: "e2e",
  // status.spec.ts runs here too: 404 status codes only show their production behaviour on `next start`.
  testMatch: /(empty-state|status)\.spec\.ts/,
  timeout: 60_000,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3001", trace: "retain-on-failure" },
  webServer: {
    command:
      "cross-env NEXT_PUBLIC_SHOW_STANDINS=false next build && cross-env NEXT_PUBLIC_SHOW_STANDINS=false next start -p 3001",
    url: "http://localhost:3001",
    reuseExistingServer: false,
    timeout: 600_000,
  },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } }],
});
