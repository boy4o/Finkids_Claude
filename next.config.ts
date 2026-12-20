import type { NextConfig } from "next";

// v1 е статичен сайт: `next build` създава папка `out/`, която може да се хоства навсякъде.
// BASE_PATH се задава само когато сайтът не е в корена на домейна (GitHub Pages).
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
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
