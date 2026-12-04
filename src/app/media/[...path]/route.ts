import path from "node:path";
import { read } from "@/lib/storage/local";

// Serves files from the upload directory (local storage driver). `next start` only serves public/ as it was at
// build time, so anything uploaded from the dashboard is served here.
const types: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".pdf": "application/pdf",
};

export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const parts = (await ctx.params).path;
  const rel = parts.join("/");
  const type = types[path.extname(rel).toLowerCase()];
  if (!type || parts.some((p) => p === ".." || p.startsWith("."))) return new Response("Not found", { status: 404 });
  try {
    const bytes = await read(rel);
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": type,
        "X-Content-Type-Options": "nosniff",
        // Uploads get unique names, so a file at a given path never changes.
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
