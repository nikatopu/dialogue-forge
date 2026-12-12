import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LANDING_FAQ } from "../landingContent";
import style from "./LandingFaq.module.scss";

/**
 * Plain, always-expanded answers: no accordion and no entrance animation, so
 * every word is in the server HTML that search engines and AI crawlers read.
 * The same entries are published as FAQPage JSON-LD from app/page.tsx.
 */
export function LandingFaq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className={style.section}>
      <h2 id="faq-heading" className={style.title}>
        Questions before you start
      </h2>
      <div className={style.grid}>
        {LANDING_FAQ.map((entry) => (
          <div key={entry.question} className={style.item}>
            <h3 className={style.question}>{entry.question}</h3>
            {entry.answer.map((paragraph, i) => (
              <p key={i} className={style.answer}>{paragraph}</p>
            ))}
            {entry.link && (
              <Link href={entry.link.href} className={style.link}>
                {entry.link.label}
                <ArrowRight size={13} />
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
