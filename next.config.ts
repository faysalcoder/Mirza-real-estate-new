import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    // Uploads go through server actions: images up to 10 MB, PDFs up to 20 MB (checked in the upload action).
    serverActions: { bodySizeLimit: "25mb" },
    // The proxy runs on /admin requests too, and keeps only the first 10 MB of a body unless told otherwise.
    proxyClientMaxBodySize: "25mb",
  },
  images: {
    // Uploaded media is served by the /media route; built-in images live under /images.
    localPatterns: [{ pathname: "/media/**" }, { pathname: "/images/**" }],
  },
  async redirects() {
    return [
      { source: "/properties.html", destination: "/buy", permanent: true },
      { source: "/consulting.html", destination: "/consulting", permanent: true },
      { source: "/single-post.html", destination: "/blog", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
