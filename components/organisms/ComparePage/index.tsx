import Link from "next/link";
import cn from "classnames";
import { ArrowDown, ArrowRight, Braces, Check, CircleHelp, Minus, Scale, X } from "lucide-react";
import { LandingNav } from "@/components/organisms/LandingPage/LandingNav";
import { ClosingCta } from "@/components/organisms/LandingPage/ClosingCta";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import {
  CHECKED_ON,
  CHECKED_ON_ISO,
  SUMMARY_IDS,
  SUMMARY_ROWS,
  TOOLS,
  toolById,
} from "@/lib/compare/tools";
import { CompareExplorer } from "./CompareExplorer";
import { COMPARE_FAQ, PICKS, STRONGER, WEAKER } from "./content";
import style from "./ComparePage.module.scss";

export const COMPARE_H1 = "Dialogue Forge vs Twine, Ink, Yarn Spinner, Arcweave and more";

const JUMP_LINKS = [
  { href: "#at-a-glance", label: "At a glance" },
  { href: "#which", label: "Which to pick" },
  { href: "#all-tools", label: `All ${TOOLS.length} tools` },
  { href: "#custom", label: "Build your own comparison" },
  { href: "#faq", label: "FAQ" },
  { href: "#sources", label: "Sources" },
];

const SUMMARY_TOOLS = SUMMARY_IDS.map((id) => toolById(id)!);

/** A short yes/no in the summary table gets an icon, so it scans at a glance. */
function verdictIcon(value: string) {
  if (/^yes/i.test(value)) return <Check size={13} aria-hidden="true" className={style.yes} />;
  if (/^no\b/i.test(value)) return <X size={13} aria-hidden="true" className={style.no} />;
  if (/^up to/i.test(value)) return <Minus size={13} aria-hidden="true" className={style.partly} />;
  return null;
}

/**
 * The /compare page (roadmap MK-20): a four-line table of the differences
 * that decide most choices, who should pick what, then every tool in depth
 * with search, filters and a shareable custom comparison. Everything except
 * the filtering is in the server HTML, so crawlers and AI assistants can read
 * the whole comparison; the same data is at /compare/data.json.
 */
export function ComparePage() {
  return (
    <div className={style.container}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:text-foreground focus:shadow-lg"
      >
        Skip to content
      </a>
      <LandingNav />

      <main id="main" tabIndex={-1} className={cn(style.content, "outline-none")}>
        {/* ── Hero ─────────────────────────────────────────── */}
        <header className={style.hero}>
          <p className={style.eyebrow}>
            <Scale size={13} aria-hidden="true" />
            <span>Compare tools · facts checked <time dateTime={CHECKED_ON_ISO}>{CHECKED_ON}</time></span>
          </p>
          <h1 className={style.title}>{COMPARE_H1}</h1>
          <p className={style.subtitle}>
            An honest comparison of {TOOLS.length} tools for writing branching game dialogue: how you write in
            each, what it costs, whether a game you sell can be made on the free plan, and how the dialogue
            gets into your engine. Where another tool is the better choice, this page says so.
          </p>
          <nav aria-label="On this page" className={style.jumpLinks}>
            {JUMP_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={style.jumpLink}>
                {l.label}
              </a>
            ))}
          </nav>
        </header>

        {/* ── At a glance ──────────────────────────────────── */}
        <section id="at-a-glance" className={style.section} aria-labelledby="glance-title">
          <div className={style.sectionHead}>
            <h2 id="glance-title" className={style.sectionTitle}>The main differences</h2>
            <p className={style.sectionLede}>
              The biggest difference is <strong>how you write</strong>: as a script (Ink, Yarn Spinner), as a
              map of story passages (Twine) or as a visual graph (Dialogue Forge, Arcweave, articy:draft X).
              The next is <strong>what your game receives</strong>: a runtime you adopt, or plain data your own
              code reads.
            </p>
          </div>

          <div className={style.summaryScroll} tabIndex={0} aria-label="The main differences; scroll sideways on small screens">
            <table className={style.summaryTable}>
              <caption className="sr-only">
                The main differences between {SUMMARY_TOOLS.map((t) => t.name).join(", ")}
              </caption>
              <thead>
                <tr>
                  <td className={style.summaryCorner} />
                  {SUMMARY_TOOLS.map((t) => (
                    <th key={t.id} scope="col" className={cn(t.id === "dialogue-forge" && style.oursCol)}>
                      <a href={`#tool-${t.id}`} className={style.summaryTool}>{t.name}</a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SUMMARY_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className={style.summaryLabel}>{row.label}</th>
                    {SUMMARY_TOOLS.map((t) => (
                      <td key={t.id} className={cn(t.id === "dialogue-forge" && style.oursCol)}>
                        <span className={style.summaryValue}>
                          {verdictIcon(row.values[t.id])}
                          {row.values[t.id]}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <a href="#all-tools" className={style.moreLink}>
            See all {TOOLS.length} tools in depth, or build your own comparison
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </section>

        {/* ── Which to pick ────────────────────────────────── */}
        <section id="which" className={style.section} aria-labelledby="which-title">
          <div className={style.sectionHead}>
            <h2 id="which-title" className={style.sectionTitle}>Which one should you pick?</h2>
            <p className={style.sectionLede}>These are all good tools, and they solve different problems.</p>
          </div>
          <ul className={style.picks}>
            {PICKS.map((p) => (
              <li key={p.need} className={cn(style.pick, p.ids[0] === "dialogue-forge" && style.pickOurs)}>
                <p className={style.pickNeed}>{p.need}</p>
                <p className={style.pickTools}>
                  {p.ids.map((id, i) => (
                    <span key={id}>
                      {i > 0 && <span className={style.pickOr}> or </span>}
                      <a href={`#tool-${id}`}>{toolById(id)!.name}</a>
                    </span>
                  ))}
                </p>
                <p className={style.pickWhy}>{p.why}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── In depth ─────────────────────────────────────── */}
        <section id="all-tools" className={style.section} aria-labelledby="all-title">
          <div className={style.sectionHead}>
            <h2 id="all-title" className={style.sectionTitle}>All {TOOLS.length} tools, in depth</h2>
            <p className={style.sectionLede}>
              Search, filter, or tick up to four tools to put them side by side; the link to a comparison can be
              shared. Each name links to the tool’s own site, and the sources are at the bottom of the page.
            </p>
          </div>
          <CompareExplorer />
        </section>

        {/* ── Honest trade-offs ────────────────────────────── */}
        <section id="trade-offs" className={style.section} aria-labelledby="trade-title">
          <div className={style.sectionHead}>
            <h2 id="trade-title" className={style.sectionTitle}>Dialogue Forge, honestly</h2>
          </div>
          <div className={style.tradeGrid}>
            <div className={style.tradeCard}>
              <h3 className={style.tradeTitle}>Where it’s the weaker choice</h3>
              <ul className={style.points}>
                {WEAKER.map((p) => (
                  <li key={p.title}>
                    <Minus size={14} aria-hidden="true" className={style.pointIconWeak} />
                    <span><strong>{p.title}</strong> {p.body}</span>
                  </li>
                ))}
              </ul>
              <Link href="/roadmap" className={style.inlineLink}>
                See the roadmap <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
            <div className={cn(style.tradeCard, style.tradeCardStrong)}>
              <h3 className={style.tradeTitle}>Where it’s the stronger choice</h3>
              <ul className={style.points}>
                {STRONGER.map((p) => (
                  <li key={p.title}>
                    <Check size={14} aria-hidden="true" className={style.pointIconStrong} />
                    <span><strong>{p.title}</strong> {p.body}</span>
                  </li>
                ))}
              </ul>
              <Link href="/how-to-use#runtime" className={style.inlineLink}>
                How to load the JSON in your engine <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section id="faq" className={style.section} aria-labelledby="faq-title">
          <div className={style.sectionHead}>
            <h2 id="faq-title" className={style.sectionTitle}>Questions people ask</h2>
          </div>
          <div className={style.faq}>
            {COMPARE_FAQ.map((f) => (
              <div key={f.question} className={style.faqItem}>
                <h3 className={style.faqQuestion}>
                  <CircleHelp size={15} aria-hidden="true" />
                  {f.question}
                </h3>
                {f.answer.map((para) => (
                  <p key={para} className={style.faqAnswer}>{para}</p>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ── Sources ──────────────────────────────────────── */}
        <section id="sources" className={style.section} aria-labelledby="sources-title">
          <div className={style.sectionHead}>
            <h2 id="sources-title" className={style.sectionTitle}>Sources and method</h2>
            <p className={style.sectionLede}>
              Every fact about another tool was read from that tool’s own website, store page or repository on{" "}
              <time dateTime={CHECKED_ON_ISO}>{CHECKED_ON}</time>. Where a site didn’t say, the table says “Not
              stated” rather than guess. Prices change: check the tool’s site before you buy.
            </p>
          </div>
          <div className={style.sourceActions}>
            <a href="/compare/data.json" className={style.dataLink}>
              <Braces size={14} aria-hidden="true" />
              Download the data as JSON
            </a>
            <Link href="/support" className={style.inlineLink}>
              Spotted something out of date? Tell us <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <dl className={style.sources}>
            {TOOLS.map((t) => (
              <div key={t.id} className={style.sourceRow}>
                <dt>{t.name}</dt>
                <dd>
                  {t.sources.map((s, i) => (
                    <span key={s.href}>
                      {i > 0 && " · "}
                      <a href={s.href} target="_blank" rel="noopener">{s.label}</a>
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <ClosingCta />
      </main>

      <SiteFooter />
    </div>
  );
}
