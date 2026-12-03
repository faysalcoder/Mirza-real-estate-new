import { afterEach, describe, it, expect, vi } from "vitest";
import { showStandIns } from "@/data";

// Final review #9 / spec 7.8: sample listings are never published, so a production build hides them unless told otherwise.
describe("showStandIns", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is off in production when the toggle is unset", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SHOW_STANDINS", undefined as unknown as string);
    expect(showStandIns()).toBe(false);
  });
  it("is on in development when the toggle is unset", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_SHOW_STANDINS", undefined as unknown as string);
    expect(showStandIns()).toBe(true);
  });
  it("follows an explicit toggle either way", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SHOW_STANDINS", "true");
    expect(showStandIns()).toBe(true);
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_SHOW_STANDINS", "false");
    expect(showStandIns()).toBe(false);
  });
});
