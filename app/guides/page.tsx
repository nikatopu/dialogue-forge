import type { Metadata } from "next";
import Link from "next/link";
import { Cards, GuidePage, GuideSection } from "@/components/organisms/GuidePage";
import { GUIDES } from "@/lib/guides";
import { CASES_URL, DISCUSSIONS_URL, RUNTIME_CASE_COUNT, SPEC_URL } from "@/lib/runtimes";
import { SITE_NAME, SITE_URL, absoluteUrl, breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

const PATH = "/guides";
const TITLE = "Play Dialogue Forge Dialogue in Godot, Unity and the Web";
const DESCRIPTION =
  "Free, MIT-licensed runtimes that play dialogue written in Dialogue Forge: a GDScript addon for Godot 4, a C# package for Unity and an npm package for JavaScript and React. Guides with code for each.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const CRUMBS = [
  { name: SITE_NAME, path: "/" },
  { name: "Guides", path: PATH },
];

const STRUCTURED_DATA = jsonLdScript(
  {
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(PATH)}#page`,
    name: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    hasPart: GUIDES.map((g) => ({ "@id": `${absoluteUrl(g.path)}#article` })),
  },
  breadcrumbJsonLd(CRUMBS),
);

export default function GuidesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }} />
      <GuidePage
        crumbs={CRUMBS}
        title="Play your dialogue in your engine"
        lede={
          <>
            Write and test the conversation in the <Link href="/editor">editor</Link>, export it as JSON, and play it
            with a free runtime for your engine. Each one handles choices, conditions, variables, quests and triggers,
            and leaves the dialogue box to you.
          </>
        }
      >
        <GuideSection id="runtimes" title="Runtimes">
          <Cards
            links={GUIDES.map((g) => ({
              href: g.path,
              title: g.runtime.name,
              text: `${g.runtime.summary} ${g.runtime.requires}.`,
            }))}
          />
          <p>
            All three are MIT-licensed, so you can ship them in a commercial game and change them as you like. Each is
            free, like the editor.
          </p>
        </GuideSection>

        <GuideSection id="same" title="The same dialogue in every engine">
          <p>
            The runtimes follow one <a href={SPEC_URL}>runtime spec</a>, which says exactly how a graph plays: which
            edges are choices, when a trigger fires, how a condition compares a number with text. Each passes the
            same {RUNTIME_CASE_COUNT} <a href={CASES_URL}>shared test cases</a>, so a dialogue you tested in one plays
            the same in the others.
          </p>
          <p>
            Using another engine, such as Unreal, GameMaker or Ren’Py? The export is plain JSON with a{" "}
            <Link href="/how-to-use#json-schema">JSON Schema</Link>, and the spec and its test cases are there to
            build a runtime against. Say which engine you need on{" "}
            <a href={DISCUSSIONS_URL}>GitHub Discussions</a>.
          </p>
        </GuideSection>
      </GuidePage>
    </>
  );
}
