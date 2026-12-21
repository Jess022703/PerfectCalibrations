import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The two languages have separate root layouts, so the 404 page needs its own document
  experimental: { globalNotFound: true },
  async headers() {
    return [
      {
        source: "/:all*(svg|png|jpg|jpeg|webp|mp4|pdf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
