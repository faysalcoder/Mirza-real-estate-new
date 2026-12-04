import { setupDatabase } from "./scripts/db-setup";

export const TEST_DATABASE_URL = "mysql://root:@localhost:3306/mirza_test";

// Runs once before the unit suite: the test database exists and has every migration.
export default async function () {
  await setupDatabase(TEST_DATABASE_URL, { fresh: true });
}
