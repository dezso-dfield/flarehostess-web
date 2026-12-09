import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload"
  }
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Optimized variants of public/ images are content-addressed per deploy;
    // cache them for 31 days instead of re-optimizing after the default TTL.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "**.flarehostess.hu" },
      { protocol: "https", hostname: "**.flarehostess.com" }
    ]
  },
  // NOTE: No host-based redirects here.
  //
  // Canonical domain handling (www ↔ non-www, .hu ↔ .com) must be configured
  // at the hosting/DNS layer (Vercel domain settings, Cloudflare page rule, or
  // DNS provider URL forwarding). Defining these redirects in next.config.ts
  // while the deployment platform also does its own redirect creates an
  // infinite redirect loop (ERR_TOO_MANY_REDIRECTS).
  //
  // In Vercel: set ONE domain as primary in the project settings, the others
  // as aliases. Vercel will 308 redirect all aliases to the primary
  // automatically — no code needed.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff|woff2)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" }
        ]
      }
    ];
  }
};

export default nextConfig;
