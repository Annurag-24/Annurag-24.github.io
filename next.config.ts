import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export, deployed to GitHub Pages by .github/workflows/ci.yml.
  // Cache Components and Partial Prefetching aren't supported with static export.
  output: "export",
  // Emit work/<slug>/index.html so GitHub Pages never confuses a page with its data folder.
  trailingSlash: true,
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
