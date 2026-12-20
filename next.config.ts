import type { NextConfig } from "next";

// v1 е статичен сайт: `next build` създава папка `out/`, която може да се хоства навсякъде.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
