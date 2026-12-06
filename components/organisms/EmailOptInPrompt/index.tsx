"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { useConsentStore } from "@/store/useConsentStore";
import { useEmailPreference } from "@/hooks/useEmailPreference";
import { toast } from "@/lib/toast";
import style from "./EmailOptInPrompt.module.scss";

/** Only where people work, not on the marketing or legal pages. */
function isAppRoute(pathname: string | null): boolean {
  return Boolean(pathname && (pathname.startsWith("/editor") || pathname.startsWith("/projects")));
}

/**
 * Asks a signed-in user, once, whether they want product email. Off unless
 * they say yes; either answer is stored, so it never asks again. The answer
 * can be changed any time in Settings → Account.
 *
 * Asked in the app on purpose: emailing people to ask for marketing consent
 * counts as marketing in itself.
 */
export function EmailOptInPrompt() {
  const pathname = usePathname();
  const { status, saving, choose } = useEmailPreference();
  const cookieBannerOpen = useConsentStore((s) => !s.hydrated || s.status === "unknown");
  // If saving fails, stop asking for this page load rather than nag.
  const [dismissed, setDismissed] = useState(false);

  const visible = status === "unasked" && !dismissed && !cookieBannerOpen && isAppRoute(pathname);

  async function answer(optedIn: boolean) {
    const saved = await choose(optedIn);
    if (!saved) {
      setDismissed(true);
      toast.error("Couldn't save that. You can set it any time in Settings → Account.");
      return;
    }
    if (optedIn) toast.success("Thanks! You'll get an email when a release ships.");
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          role="dialog"
          aria-live="polite"
          aria-label="Email preferences"
          className={style.card}
        >
          <div className={style.icon}><Mail size={16} /></div>

          <div className={style.body}>
            <p className={style.title}>Hear when a new release ships?</p>
            <p className={style.text}>
              An email when a release ships, and now and then a request for feedback.
              A few a year at most, and every email has an unsubscribe link. Change it
              any time in Settings → Account. See our{" "}
              <Link href="/privacy" className={style.link}>Privacy Policy</Link>.
            </p>
          </div>

          <div className={style.actions}>
            <Button variant="ghost" size="sm" disabled={saving} onClick={() => answer(false)} className={style.declineBtn}>
              No thanks
            </Button>
            <Button size="sm" disabled={saving} onClick={() => answer(true)}>
              Yes, email me
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
