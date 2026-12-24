import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Workflow } from "lucide-react";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { PLANS, formatBytes } from "@/lib/billing/plans";
import {
  SITE_NAME,
  absoluteUrl,
  breadcrumbJsonLd,
  jsonLdScript,
  pageMetadata,
} from "@/lib/seo";

/**
 * Honest comparison page (roadmap MK-20). Every fact about another tool comes
 * from that tool's own site on CHECKED_ON and is linked under Sources. When a
 * fact changes, update it here and bump CHECKED_ON / CHECKED_ON_ISO.
 */
const CHECKED_ON = "12 December 2026";
const CHECKED_ON_ISO = "2026-12-12";

const PATH = "/compare";
const H1 = "Dialogue Forge vs Twine, Ink, Yarn Spinner and Arcweave";

export const metadata: Metadata = pageMetadata({
  title: "Twine vs Ink vs Yarn Spinner vs Arcweave: Which Dialogue Tool to Use",
  description:
    "An honest comparison of branching dialogue tools for game developers: Dialogue Forge, Twine, Ink, Yarn Spinner and Arcweave. How you write in each, price, commercial use, engines and output, and when to pick which.",
  path: PATH,
  ogType: "article",
});

const FREE = PLANS.free.limits;

interface ToolRow {
  name: string;
  writing: string;
  price: string;
  commercialOnFree: string;
  engines: string;
  output: string;
  runsIn: string;
}

const ROWS: ToolRow[] = [
  {
    name: "Dialogue Forge",
    writing: "Visual node graph: lines, choices, conditions and variables as boxes and arrows",
    price: "Free. Pro and Premium (more cloud space, team tools) coming soon",
    commercialOnFree: "Yes",
    engines: "Any engine that reads JSON; the guide has notes for Unity, Godot and Unreal",
    output: "One plain JSON file (.forge.json), no runtime library",
    runsIn: "Browser (desktop, tablet, phone); no account needed",
  },
  {
    name: "Twine",
    writing: "Visual map of passages, written in a story format's markup (Harlowe, SugarCube, Chapbook, Snowman)",
    price: "Free, open source",
    commercialOnFree: "Yes",
    engines: "No official game-engine integration listed; built for standalone stories",
    output: "A playable HTML story",
    runsIn: "Browser or desktop app",
  },
  {
    name: "Ink",
    writing: "Text scripting language (“markup, not programming”) in the Inky editor",
    price: "Free, MIT licence",
    commercialOnFree: "Yes (MIT)",
    engines: "Official Unity plugin; Unreal through Inkpot, a plugin by The Chinese Room",
    output: "Compiled JSON run by the ink runtime; can also export to web",
    runsIn: "Inky desktop app (Mac, Windows, Linux)",
  },
  {
    name: "Yarn Spinner",
    writing: "Screenplay-like script language, edited in VS Code with a graph view",
    price: "Free and paid versions; some presenters are paid add-ons",
    commercialOnFree: "Used in commercial games such as DREDGE and A Short Hike",
    engines: "Unity, Godot (GDScript and C#), Unreal (pre-release)",
    output: "Yarn scripts run by Yarn Spinner's runtime in the engine",
    runsIn: "VS Code extension; a browser playground to try it",
  },
  {
    name: "Arcweave",
    writing: "Visual boards of elements and connections, with real-time collaboration",
    price: "Free Basic plan (3 projects, 200 items each); Pro $15 and Team $25 per member a month, billed yearly",
    commercialOnFree: "No: Basic workspaces can't be used for commercial projects",
    engines: "Official plugins for Unity, Unreal and Godot",
    output: "JSON and engine exports",
    runsIn: "Online, with an account",
  },
];

const COLUMNS: { key: keyof ToolRow; label: string }[] = [
  { key: "writing", label: "How you write" },
  { key: "price", label: "Price" },
  { key: "commercialOnFree", label: "Commercial use for free" },
  { key: "engines", label: "Engines" },
  { key: "output", label: "What you get" },
  { key: "runsIn", label: "Runs in" },
];

const SOURCES: { label: string; href: string }[] = [
  { label: "Twine: twinery.org", href: "https://twinery.org/" },
  { label: "Ink: inklestudios.com/ink", href: "https://www.inklestudios.com/ink/" },
  { label: "Yarn Spinner: yarnspinner.dev", href: "https://www.yarnspinner.dev/" },
  { label: "Arcweave: arcweave.com/pricing", href: "https://arcweave.com/pricing" },
  { label: "articy:draft X: articy.com", href: "https://www.articy.com/" },
];

const STRUCTURED_DATA = jsonLdScript(
  {
    "@type": "Article",
    headline: H1,
    url: absoluteUrl(PATH),
    dateModified: CHECKED_ON_ISO,
    inLanguage: "en",
    author: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
    publisher: { "@id": `${absoluteUrl("/")}/#organization` },
    about: ["Dialogue Forge", "Twine", "Ink", "Yarn Spinner", "Arcweave"].map((name) => ({
      "@type": "SoftwareApplication",
      name,
    })),
  },
  breadcrumbJsonLd([
    { name: SITE_NAME, path: "/" },
    { name: "Compare", path: PATH },
  ]),
);

const link = "text-primary underline underline-offset-2 hover:opacity-80 transition-opacity";

export default function ComparePage() {
  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }}
      />

      <header className="sticky top-0 z-10 h-14 flex items-center gap-3 px-5 border-b border-border/60 bg-background/90 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
            <Workflow className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold hidden sm:block">{SITE_NAME}</span>
        </Link>
        <div className="flex-1" />
        <Link
          href="/editor"
          className="flex items-center gap-1 text-xs font-medium text-primary hover:opacity-80 transition-opacity"
        >
          Open the editor
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-12 space-y-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-2">{H1}</h1>
          <p className="text-xs text-muted-foreground">
            Facts about each tool checked on {CHECKED_ON} from its official site (sources below).
          </p>
        </div>

        <Section title="The short answer">
          <p>
            These are all good tools, and they solve different problems. The
            biggest difference is <strong>how you write</strong>: as a script
            (Ink, Yarn Spinner), as a map of story passages (Twine), or as a
            visual graph (Arcweave, Dialogue Forge). The next is{" "}
            <strong>what your game receives</strong>: a runtime you adopt, or
            plain data your own code reads.
          </p>
          <ul>
            <li>
              <strong>Twine</strong> if you’re making a standalone
              interactive story to publish on the web, not dialogue inside a
              game built in an engine.
            </li>
            <li>
              <strong>Ink</strong> if your writers would rather write text than
              draw boxes and arrows, and you’re on Unity, where it has an
              official plugin.
            </li>
            <li>
              <strong>Yarn Spinner</strong> if you want a screenplay-like script
              with a ready-made runtime for Unity or Godot. Games such as Night in
              the Woods, DREDGE and A Short Hike used it.
            </li>
            <li>
              <strong>Arcweave</strong> if your team needs real-time
              collaboration today and you’re fine paying once the project
              is commercial.
            </li>
            <li>
              <strong>Dialogue Forge</strong> if you want to see the branching
              as a graph, test it with variables and conditions in the editor,
              and export plain JSON that your own code reads, for free,
              commercial use included, without an account.
            </li>
          </ul>
        </Section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold">Side by side</h2>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[56rem] text-left text-xs leading-relaxed">
              <thead className="bg-muted/40">
                <tr>
                  <th scope="col" className="p-3 font-semibold">Tool</th>
                  {COLUMNS.map((c) => (
                    <th key={c.key} scope="col" className="p-3 font-semibold">{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.name} className="border-t border-border align-top">
                    <th scope="row" className="p-3 font-semibold whitespace-nowrap">{row.name}</th>
                    {COLUMNS.map((c) => (
                      <td key={c.key} className="p-3 text-muted-foreground">{row[c.key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Section title="Where Dialogue Forge is the weaker choice">
          <ul>
            <li>
              <strong>No real-time collaboration yet.</strong> Shared workspaces
              are planned (see the <Link href="/roadmap" className={link}>roadmap</Link>);
              Arcweave has them today.
            </li>
            <li>
              <strong>No engine plugin.</strong> You read the JSON with a small
              loader of your own. The{" "}
              <Link href="/how-to-use#runtime" className={link}>guide</Link>{" "}
              documents the format and shows how to walk it, but Ink and Yarn
              Spinner hand you a finished runtime. Godot and Unity plugins are
              next on the roadmap.
            </li>
            <li>
              <strong>Browser only.</strong> There’s no desktop app; Twine
              and Ink have one.
            </li>
            <li>
              <strong>Newer and smaller.</strong> The others have years of
              shipped games and community answers behind them.
            </li>
          </ul>
        </Section>

        <Section title="Where it's the stronger choice">
          <ul>
            <li>
              <strong>Free, commercial use included.</strong> No account, no
              cap on nodes and no export paywall. Signing in adds{" "}
              {FREE.cloudProjects} free cloud projects of up to{" "}
              {formatBytes(FREE.projectBytes)} each.
            </li>
            <li>
              <strong>No runtime to adopt.</strong> One plain JSON file with
              every node, edge, variable and character, so it fits Unity, Godot,
              Unreal or an engine of your own.
            </li>
            <li>
              <strong>Test before you export.</strong> Play the conversation in
              the editor, watch variables change, and let the validator catch
              dead ends and broken conditions.
            </li>
            <li>
              <strong>Built for game dialogue.</strong> A character library
              with portraits per emotion, voice-over line IDs, quests with
              stages, and several entry points per file.
            </li>
          </ul>
        </Section>

        <Section title="Also worth knowing: articy:draft X">
          <p>
            A desktop narrative design tool for Windows and macOS, with
            ready-made integrations for Unity and Unreal. Its free version
            allows 700 objects per project; beyond that it’s a paid
            subscription.
          </p>
        </Section>

        <Section title="Sources">
          <ul>
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a href={s.href} className={link} rel="noopener" target="_blank">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p>
            Something here out of date? <Link href="/support" className={link}>Tell us</Link>{" "}
            and we’ll fix it.
          </p>
        </Section>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/editor"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Try Dialogue Forge, no signup
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/how-to-use"
            className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted/50 transition-colors"
          >
            Read the guide
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-base font-semibold">{title}</h2>
      <div className="space-y-3 text-sm text-muted-foreground leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}
