import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Static-first architecture for Cloudflare Pages CDN delivery
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // Required for static export; responsive pre-sized assets used across breakpoints
    unoptimized: true,
  },
  // Allow /admin/ to open Sveltia CMS cleanly in `next dev` without colliding with static export
  ...(isDev
    ? {
        async rewrites() {
          return [
            { source: "/admin", destination: "/admin/index.html" },
            { source: "/admin/", destination: "/admin/index.html" },
          ];
        },
      }
    : {}),
};

export default nextConfig;
