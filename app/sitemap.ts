import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * Every public, indexable page. The editor and project pages are app
 * surfaces (noindex) and stay out. Add a page here when you add one to the
 * site. No lastModified on purpose: Google ignores it unless it's accurate,
 * and a build timestamp isn't.
 */
const PUBLIC_PATHS: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/how-to-use", priority: 0.9 },
  { path: "/guides", priority: 0.8 },
  { path: "/guides/godot", priority: 0.8 },
  { path: "/guides/unity", priority: 0.8 },
  { path: "/guides/react", priority: 0.7 },
  { path: "/compare", priority: 0.8 },
  { path: "/pricing", priority: 0.7 },
  { path: "/roadmap", priority: 0.6 },
  { path: "/support", priority: 0.6 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/refund-policy", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PATHS.map(({ path, priority }) => ({
    url: absoluteUrl(path),
    priority,
  }));
}
