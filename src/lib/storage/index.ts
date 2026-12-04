// The storage used for uploads. Only the local-disk driver exists today; Plan 4 adds an S3-compatible / Vercel Blob
// driver behind the same four functions once hosting is chosen.
import * as local from "./local";

export type Storage = {
  put(file: { name: string; type: string; bytes: Uint8Array }): Promise<{ path: string; url: string }>;
  read(path: string): Promise<Uint8Array>;
  remove(path: string): Promise<void>;
};

export const storage: Storage = { put: local.put, read: local.read, remove: local.remove };
