// @vitest-environment node
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { storage } from "@/lib/storage";
import { uploadDir } from "@/lib/storage/local";

// Uploaded files: stored under UPLOAD_DIR/YYYY/MM with a random name, served at /media/…, removable.
describe("local storage driver", () => {
  it("puts a file under the year and month with a random name that keeps the extension", async () => {
    const bytes = new TextEncoder().encode("hello");
    const a = await storage.put({ name: "My Photo.JPG", type: "image/jpeg", bytes });
    const b = await storage.put({ name: "My Photo.JPG", type: "image/jpeg", bytes });
    expect(a.path).toMatch(/^\d{4}\/\d{2}\/[a-z0-9]{16,}\.jpg$/);
    expect(a.path).not.toBe(b.path);
    expect(a.url).toBe(`/media/${a.path}`);
    expect(existsSync(path.join(uploadDir(), a.path))).toBe(true);
    expect(new TextDecoder().decode(await storage.read(a.path))).toBe("hello");
    await storage.remove(a.path);
    await storage.remove(b.path);
    expect(existsSync(path.join(uploadDir(), a.path))).toBe(false);
  });

  it("refuses paths outside the upload directory", async () => {
    await expect(storage.read("../package.json")).rejects.toThrow(/escapes/);
  });
});
