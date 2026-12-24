import type { NextConfig } from "next";

/**
 * The one host allowed to be indexed. staging.dialogueforge.org, Vercel's
 * per-deployment preview URLs and localhost all serve the same build
 * (staging merges into main), so the split is a check on the request host.
 * It lives here, as routing rules, rather than in proxy.ts or a page that
 * reads headers(): Vercel applies these rules in its router, so a request
 * never starts a function just to be told it's on staging.
 */
const PRODUCTION_HOST = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://dialogueforge.org").hostname;
/** Matches the production host, with or without www (www redirects to it in Vercel). */
const NOT_PRODUCTION = [
  { type: "host" as const, value: `(www\\.)?${PRODUCTION_HOST.replace(/\./g, "\\.")}` },
];

const nextConfig: NextConfig = {
  // `reactCompiler: true` used to sit here, but a stray `module.exports`
  // replaced this object, so the compiler has never run in production. Turn
  // it on in a release of its own, after a full test pass (Backlog B-14).

  allowedDevOrigins: ["172.20.10.4"],
  // No "X-Powered-By: Next.js" on every response.
  poweredByHeader: false,

  images: {
    // The only optimised image is the trailer poster (public/trailer-poster.jpg).
    // Keep each copy for 31 days instead of re-making it every few hours;
    // give a replacement poster a new file name.
    minimumCacheTTL: 2678400,
    formats: ["image/webp"],
    // Next's defaults minus 3840 (only 4K-wide screens ask for it) and the
    // small widths nothing here uses, so a crawler can't make dozens of copies.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [256, 384],
    qualities: [75],
  },

  async headers() {
    return [
      {
        // Basic hardening for every response. No full Content-Security-Policy
        // yet (PostHog, Supabase and the YouTube player would each need
        // listing); frame-ancestors alone stops other sites framing the editor.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
      {
        // Staging, previews and localhost are never indexed, whatever a
        // page's own metadata says.
        source: "/:path*",
        missing: NOT_PRODUCTION,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },

  async redirects() {
    // OAuth results must be handled by /auth/callback. When Supabase rejects
    // a `redirectTo` (not on its Redirect URLs allow-list) it falls back to
    // the Site URL, so the code, or the error, lands on "/" where nothing
    // reads it and the sign-in is silently lost. Forward it; the query
    // string goes along.
    const notAuthOrApi = "/:path((?!auth/|api/|_next/).*)";
    return [
      { source: notAuthOrApi, has: [{ type: "query", key: "code" }], destination: "/auth/callback", permanent: false },
      { source: notAuthOrApi, has: [{ type: "query", key: "error_description" }], destination: "/auth/callback", permanent: false },
    ];
  },

  async rewrites() {
    return {
      // Every host but production gets a robots.txt that disallows
      // everything; production gets the static app/robots.ts.
      beforeFiles: [
        { source: "/robots.txt", missing: NOT_PRODUCTION, destination: "/robots-noindex.txt" },
        // Browsers and bots ask for /favicon.ico on a first visit; without this
        // each one got the 61 KB 404 page. app/icon.png is the site icon.
        { source: "/favicon.ico", destination: "/icon.png" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
