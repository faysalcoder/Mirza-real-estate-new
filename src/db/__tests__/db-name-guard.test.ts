// @vitest-environment node
import { describe, expect, it } from "vitest";
import { assertFreshAllowed, assertMirzaDatabase } from "../../../scripts/db-setup";

// The setup script must never create or migrate another project's database on a shared MySQL server.
describe("assertMirzaDatabase", () => {
  it("accepts mirza and mirza_* names", () => {
    expect(assertMirzaDatabase("mysql://root:@localhost:3306/mirza")).toBe("mirza");
    expect(assertMirzaDatabase("mysql://root:@localhost:3306/mirza_test")).toBe("mirza_test");
  });
  it("refuses any other database before connecting", () => {
    for (const name of ["reunion_db", "mysql", "test", "mirzax", "mirza-test", ""]) {
      expect(() => assertMirzaDatabase(`mysql://root:@localhost:3306/${name}`), name).toThrow(/only mirza/);
    }
  });
});

describe("assertFreshAllowed", () => {
  it("lets only test databases be dropped", () => {
    expect(() => assertFreshAllowed("mirza_test")).not.toThrow();
    expect(() => assertFreshAllowed("mirza_test_empty")).not.toThrow();
    for (const name of ["mirza", "mirza_prod", "reunion_db"]) expect(() => assertFreshAllowed(name), name).toThrow(/mirza_test/);
  });
});
