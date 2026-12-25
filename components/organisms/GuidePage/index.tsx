import Link from "next/link";
import type { ReactNode } from "react";
import { LandingNav } from "@/components/organisms/LandingPage/LandingNav";
import { ClosingCta } from "@/components/organisms/LandingPage/ClosingCta";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { CopyButton } from "./CopyButton";
import style from "./GuidePage.module.scss";

export { style as guideStyle };

export interface Crumb {
  name: string;
  path: string;
}

/**
 * The frame of a guide page (/guides and the engine guides, roadmap 1.8-07):
 * the site nav, breadcrumbs, a title and lede, an optional table of contents
 * built from `sections`, then the body. Everything renders on the server, so
 * crawlers and AI assistants read the whole guide.
 */
export function GuidePage({
  crumbs,
  title,
  lede,
  facts,
  sections,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  lede: ReactNode;
  facts?: ReactNode[];
  sections?: { id: string; title: string }[];
  children: ReactNode;
}) {
  return (
    <div className={style.container}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:text-foreground focus:shadow-lg"
      >
        Skip to content
      </a>
      <LandingNav />

      <main id="main" tabIndex={-1} className={`${style.main} outline-none`}>
        <header className={style.hero}>
          <nav aria-label="Breadcrumb">
            <ol className={style.crumbs}>
              {crumbs.map((c, i) => (
                <li key={c.path}>
                  {i < crumbs.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className={style.title}>{title}</h1>
          <p className={style.lede}>{lede}</p>
          {facts && facts.length > 0 && (
            <ul className={style.facts}>
              {facts.map((f, i) => (
                <li key={i} className={style.fact}>{f}</li>
              ))}
            </ul>
          )}
        </header>

        <div className={style.body}>
          {sections && sections.length > 0 && (
            <nav aria-label="On this page" className={style.toc}>
              <p>On this page</p>
              <ol>
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {children}
        </div>

        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}

export function GuideSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={style.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={style.sectionTitle}>{title}</h2>
      <div className={style.prose}>{children}</div>
    </section>
  );
}

/** A code sample with its language (or file name) and a copy button. */
export function Code({ label, children }: { label: string; children: string }) {
  const code = children.replace(/^\n/, "").replace(/\s+$/, "");
  return (
    <figure className={style.code}>
      <figcaption className={style.codeHead}>
        <span>{label}</span>
        <CopyButton text={code} />
      </figcaption>
      <pre className={style.codeBody}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return <div className={style.callout}>{children}</div>;
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={style.tableScroll} tabIndex={0} role="region" aria-label={head.join(", ")}>
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface CardLink {
  href: string;
  title: string;
  text: string;
}

/** Links to other pages: a Next Link for this site, a plain link elsewhere. */
export function Cards({ links }: { links: CardLink[] }) {
  return (
    <div className={style.cards}>
      {links.map((l) =>
        l.href.startsWith("/") ? (
          <Link key={l.href} href={l.href} className={style.card}>
            <strong>{l.title}</strong>
            <span>{l.text}</span>
          </Link>
        ) : (
          <a key={l.href} href={l.href} className={style.card} target="_blank" rel="noopener noreferrer">
            <strong>{l.title}</strong>
            <span>{l.text}</span>
          </a>
        ),
      )}
    </div>
  );
}
