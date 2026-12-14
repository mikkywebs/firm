import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The Blog used to live at /news. Any link already shared or indexed
    // under /news (including individual posts) keeps working and forwards
    // its SEO value to the new /blog address instead of breaking.
    return [
      { source: "/news", destination: "/blog", permanent: true },
      { source: "/news/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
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
