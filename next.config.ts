import type { NextConfig } from "next";

const ANALYTICS_TAG_ORIGIN = "https://www.googletagmanager.com";
const ANALYTICS_EVENT_ORIGIN = "https://*.google-analytics.com";

function contentSecurityPolicy(analytics = false) {
  const googleTag = analytics ? ` ${ANALYTICS_TAG_ORIGIN}` : "";
  const googleEvents = analytics ? `${googleTag} ${ANALYTICS_EVENT_ORIGIN}` : "";

  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${googleTag}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: https://img.vietqr.io${googleEvents}`,
    "font-src 'self' data:",
    `connect-src 'self' https://open.er-api.com${googleEvents}`,
    "media-src 'self' blob:",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy() },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  webpack(config) {
    // Worktree builds use Webpack. The same Tailwind loader accepts both bundlers' APIs.
    config.module.rules.push({
      test: /[\\/]globals\.css$/,
      enforce: "pre",
      loader: "@tailwindcss/turbopack",
    });
    return config;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS,
      },
      ...["/", "/nhom/:path*", "/tools/:path*", "/quyen-rieng-tu"].map((source) => ({
        source,
        headers: [{ key: "Content-Security-Policy", value: contentSecurityPolicy(true) }],
      })),
      {
        source: "/dashboard",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
};

export default nextConfig;
