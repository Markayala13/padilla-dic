import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // gzip for HTML/JS/CSS from `next start` (Vercel adds brotli on its edge).
  compress: true,
  images: {
    // next/image serves AVIF when the browser supports it, WebP otherwise.
    formats: ["image/avif", "image/webp"],
    // Optimized copies stay cached for a year (filenames change when photos change).
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        // Original files in /public/images (social-share images, direct links).
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" }],
      },
      {
        source: "/:file(favicon.ico|robots.txt)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },
  // Old service URLs → new service pages (true 301, not Next's default 308).
  async redirects() {
    return [
      {
        source: "/services/full-bathroom-remodel",
        destination: "/services/master-bathroom-remodeling",
        statusCode: 301,
      },
      {
        source: "/services/tub-shower-updates",
        destination: "/services/tub-to-shower-conversions",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
