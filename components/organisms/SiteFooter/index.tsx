import Link from "next/link";
import { SocialLinks } from "@/components/atoms/SocialLinks";
import { BILLING_ENABLED } from "@/lib/billing/config";
import { CookiePreferencesLink } from "./CookiePreferencesLink";
import style from "./SiteFooter.module.scss";

export function SiteFooter() {
  return (
    <footer className={style.footer}>
      <div className={style.container}>
        <p className={style.copyright}>
          &copy; {new Date().getFullYear()} Dialogue Forge. All rights reserved.
        </p>
        <SocialLinks className={style.social} />
        <nav className={style.nav}>
          {BILLING_ENABLED && (
            <>
              <Link href="/pricing" className={style.link}>Pricing</Link>
              <span className={style.separator}>·</span>
            </>
          )}
          <Link href="/support" className={style.link}>Support</Link>
          <span className={style.separator}>·</span>
          <Link href="/privacy" className={style.link}>Privacy Policy</Link>
          <span className={style.separator}>·</span>
          <Link href="/terms" className={style.link}>Terms of Service</Link>
          <span className={style.separator}>·</span>
          {BILLING_ENABLED && (
            <>
              <Link href="/refund-policy" className={style.link}>Refunds</Link>
              <span className={style.separator}>·</span>
            </>
          )}
          <CookiePreferencesLink className={style.link} />
        </nav>
      </div>
    </footer>
  );
}
