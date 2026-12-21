import type { Metadata } from "next";
import { SOCIAL_LINKS } from "@/lib/socialLinks";
import { PLANS } from "@/lib/billing/plans";

/**
 * Canonical origin. Every canonical tag, Open Graph URL, sitemap entry and
 * JSON-LD id is built from this, so it must be the address production
 * actually serves with a 200 (not one that redirects). Override per
 * environment with NEXT_PUBLIC_SITE_URL.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dialogueforge.org"
).replace(/\/$/, "");

export const SITE_NAME = "Dialogue Forge";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Dialogue Forge — a branching dialogue graph exporting to dialogue.json for Unity, Godot, and Unreal",
};

/** Absolute URL for a site path ("/pricing" → "https://…/pricing"). */
export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

interface PageMetadataInput {
  /** Page title without the brand; the root layout's template appends " | Dialogue Forge". */
  title: string;
  description: string;
  /** Site path, e.g. "/pricing". Becomes the canonical URL and og:url. */
  path: string;
  /** Defaults to "website". */
  ogType?: "website" | "article";
  /** Defaults to indexable. */
  index?: boolean;
}

/**
 * Metadata for one public page. Next.js merges metadata shallowly, so a page
 * that sets `openGraph` or `alternates` replaces the root layout's object
 * wholesale and one that doesn't inherits it, canonical URL included. That
 * inheritance is what used to point every page's canonical at the homepage.
 * Building each page's metadata here keeps the canonical, og:url and titles
 * per page.
 */
export function pageMetadata({
  title,
  description,
  path,
  ogType = "website",
  index = true,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: ogType,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
    robots: { index, follow: true },
  };
}

/* ─── Structured data (JSON-LD) ──────────────────────────────────────────
 * Google shows no rich result for most of these on a site like this one (FAQ
 * rich results are limited to government and health sites since Aug 2023, and
 * software rich results need real ratings, which we don't invent). They are
 * here because they state plainly, in a machine-readable form, what Dialogue
 * Forge is, who makes it and what it costs: the facts search engines and AI
 * assistants use to describe a product.
 */

type JsonLd = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const APP_ID = `${SITE_URL}/#software`;

export function organizationJsonLd(): JsonLd {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    email: "hello@dialogueforge.org",
    sameAs: SOCIAL_LINKS.flatMap((s) => (s.href ? [s.href] : [])),
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export function softwareJsonLd(): JsonLd {
  return {
    "@type": "WebApplication",
    "@id": APP_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Free, browser-based visual editor for branching game dialogue. Build conversations as a node graph with variables and conditions, preview them, and export engine-agnostic JSON for Unity, Godot, Unreal or a custom runtime.",
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Game dialogue editor",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript and a modern browser",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      name: PLANS.free.name,
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Node-based branching dialogue editor",
      "Variables and conditions with a visual condition builder",
      "Character library with portraits and voice-over metadata",
      "In-editor preview and validation",
      "Engine-agnostic JSON export for Unity, Godot, Unreal and custom runtimes",
      "Works without an account; optional cloud projects",
    ],
    publisher: { "@id": ORG_ID },
  };
}

export interface FaqLike {
  question: string;
  /** Plain-text paragraphs. */
  answer: string[];
}

export function faqJsonLd(entries: FaqLike[]): JsonLd {
  return {
    "@type": "FAQPage",
    mainEntity: entries.map((e) => ({
      "@type": "Question",
      name: e.question,
      acceptedAnswer: { "@type": "Answer", text: e.answer.join("\n\n") },
    })),
  };
}

export interface VideoLike {
  youtubeId: string;
  title: string;
  description: string;
  /** ISO 8601, as YouTube reports it. */
  uploadDate: string;
  durationSeconds: number;
  /** Site path of the poster image. */
  poster: string;
}

/** A YouTube video embedded on the page. */
export function videoJsonLd(video: VideoLike): JsonLd {
  const minutes = Math.floor(video.durationSeconds / 60);
  const seconds = video.durationSeconds % 60;
  return {
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: absoluteUrl(video.poster),
    uploadDate: video.uploadDate,
    duration: `PT${minutes}M${seconds}S`,
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
    url: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    publisher: { "@id": ORG_ID },
    about: { "@id": APP_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** One `@graph` document, serialised safely for a <script> tag. */
export function jsonLdScript(...nodes: JsonLd[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(
    /</g,
    "\\u003c",
  );
}
