import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * Production's robots.txt, built once at build time. Staging, previews and
 * localhost get public/robots-noindex.txt instead, through a host rewrite in
 * next.config.ts, so this never has to read the request (which would make it
 * render on every crawler visit).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // SEO tools' crawlers bring no visitors, and every page they fetch
      // costs server time.
      { userAgent: ["AhrefsBot", "MJ12bot", "SemrushBot", "DotBot"], disallow: "/" },
      // Every other crawler, AI search bots included (OAI-SearchBot,
      // PerplexityBot, Claude-SearchBot…): being readable by them is how
      // Dialogue Forge gets recommended in AI answers. /api and /auth have
      // nothing to index; /projects/ is each person's own cloud projects.
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/auth/", "/projects/", "/dev/"],
        crawlDelay: 10,
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
