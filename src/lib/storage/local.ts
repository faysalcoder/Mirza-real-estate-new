import { randomBytes } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

/** Where uploaded files live on disk (git-ignored). `UPLOAD_DIR` overrides the default `storage/uploads`. */
export function uploadDir(): string {
  return path.resolve(process.env.UPLOAD_DIR ?? "storage/uploads");
}

/** The public URL a stored file is served at (by the /media route). */
export function mediaUrl(relPath: string): string {
  return `/media/${relPath.split(path.sep).join("/")}`;
}

function resolveInside(relPath: string): string {
  const root = uploadDir();
  const full = path.resolve(root, relPath);
  if (full !== root && !full.startsWith(root + path.sep)) throw new Error("Path escapes the upload directory");
  return full;
}

export async function writeAt(relPath: string, bytes: Uint8Array): Promise<void> {
  const full = resolveInside(relPath);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, bytes);
}

export async function read(relPath: string): Promise<Buffer> {
  return readFile(resolveInside(relPath));
}

export async function remove(relPath: string): Promise<void> {
  await rm(resolveInside(relPath), { force: true });
}

/** Stores a new upload as YYYY/MM/<random>.<ext> and returns where it lives and its public URL. */
export async function put(file: { name: string; type: string; bytes: Uint8Array }): Promise<{ path: string; url: string }> {
  const now = new Date();
  const ext = (path.extname(file.name) || "").toLowerCase().replace(/[^.a-z0-9]/g, "");
  const rel = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${randomBytes(12).toString("hex")}${ext}`;
  await writeAt(rel, file.bytes);
  return { path: rel, url: mediaUrl(rel) };
}
