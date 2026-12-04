import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    exclude: ["e2e/**", "node_modules/**"],
    // Database tests (marked `// @vitest-environment node`) use the migrated test database.
    globalSetup: ["./vitest.db-setup.ts"],
    setupFiles: ["./vitest.setup.ts"],
    env: { DATABASE_URL: "mysql://root:@localhost:3306/mirza_test", UPLOAD_DIR: "storage/test-uploads" },
    // They share one database, so files run one after another.
    fileParallelism: false,
  },
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
});
