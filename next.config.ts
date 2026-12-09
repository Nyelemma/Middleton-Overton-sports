import type { NextConfig } from "next";

/**
 * URL preservation: the original GitHub Pages site published /about.html, /history.html and
 * /sponsor.html (those are the canonical URLs in search results and the sitemap). The pages live
 * at /about, /history and /sponsor internally; the .html URLs are rewritten to them and the bare
 * paths redirect to the .html versions so there is only ever one indexable URL per page.
 */
const pages = ["about", "history", "players", "sponsor"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    root: __dirname,
    resolveAlias: { "@toolkit": "./src/toolkit" },
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/404.html", destination: "/", permanent: false },
      ...pages.map((p) => ({ source: `/${p}`, destination: `/${p}.html`, permanent: true })),
    ];
  },
  async rewrites() {
    return pages.map((p) => ({ source: `/${p}.html`, destination: `/${p}` }));
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
