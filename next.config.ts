import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Remember the security upgrade policy for future build reminders.
    agentUpgrade: "security",
  },
  // Allow `.mdx` files to act as pages/routes as well as imported content.
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  options: {
    // GitHub Flavored Markdown adds tables, task lists and strikethrough.
    // Turbopack needs plugin names as strings rather than imported functions.
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
