import { vi } from "vitest";

// Outside Next the "use cache" directive is inert, but cacheTag/cacheLife/updateTag throw without Next's request
// scope. Unit tests exercise the getters' queries, not Next's cache.
vi.mock("next/cache", () => ({
  cacheTag: () => {},
  cacheLife: () => {},
  updateTag: () => {},
  revalidateTag: () => {},
}));
