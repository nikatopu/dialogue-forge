"use client";

import { Loader2 } from "lucide-react";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { CompareCta } from "@/components/organisms/CompareCta";
import { LandingNav } from "./LandingNav";
import { LandingHero } from "./LandingHero";
import { LandingTrailer } from "./LandingTrailer";
import { LandingEngines } from "./LandingEngines";
import { FeatureGrid } from "./FeatureGrid";
import { LandingFaq } from "./LandingFaq";
import { ClosingCta } from "./ClosingCta";
import { useLandingTracking } from "./useLandingTracking";
import style from "./LandingPage.module.scss";

/**
 * Marketing entry point at `/`.
 *
 * Returning visitors who asked to skip it (Settings › General) are bounced to
 * `/editor` by `useLandingTracking`; while that navigation is in flight the
 * page renders a spinner rather than a flash of marketing copy.
 */
export function LandingPage() {
  const { redirecting } = useLandingTracking();

  if (redirecting) {
    return (
      <div className={style.redirecting}>
        <Loader2 size={22} className="animate-spin" style={{ color: "var(--muted-foreground)" }} />
        <p className={style.redirectingText}>Opening the editor…</p>
      </div>
    );
  }

  return (
    <div className={style.container}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:text-foreground focus:shadow-lg"
      >
        Skip to content
      </a>
      <LandingNav />
      <main id="main" tabIndex={-1} className={`${style.content} outline-none`}>
        <LandingHero />
        <LandingTrailer />
        <LandingEngines />
        <FeatureGrid />
        <div className={style.compareCta}>
          <CompareCta />
        </div>
        <LandingFaq />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
