import Link from "next/link";
import { SocialLinks } from "@/components/atoms/SocialLinks";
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
          <Link href="/how-to-use" className={style.link}>How to use</Link>
          <span className={style.separator}>·</span>
          <Link href="/compare" className={style.link}>Compare tools</Link>
          <span className={style.separator}>·</span>
          <Link href="/roadmap" className={style.link}>Roadmap</Link>
          <span className={style.separator}>·</span>
          <Link href="/pricing" className={style.link}>Pricing</Link>
          <span className={style.separator}>·</span>
          <Link href="/support" className={style.link}>Support</Link>
          <span className={style.separator}>·</span>
          <Link href="/privacy" className={style.link}>Privacy Policy</Link>
          <span className={style.separator}>·</span>
          <Link href="/terms" className={style.link}>Terms of Service</Link>
          <span className={style.separator}>·</span>
          <Link href="/refund-policy" className={style.link}>Refund Policy</Link>
          <span className={style.separator}>·</span>
          <CookiePreferencesLink className={style.link} />
        </nav>
      </div>
    </footer>
  );
}
