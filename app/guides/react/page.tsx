import type { Metadata } from "next";
import Link from "next/link";
import { Cards, Code, GuidePage, GuideSection, Table } from "@/components/organisms/GuidePage";
import { LiveDemo } from "@/components/organisms/GuidePage/LiveDemo";
import { guideFor, guideJsonLd } from "@/lib/guides";
import { DISCUSSIONS_URL, RUNTIME_CASE_COUNT, SPEC_URL } from "@/lib/runtimes";
import { SITE_NAME, SITE_URL, absoluteUrl, breadcrumbJsonLd, jsonLdScript, pageMetadata } from "@/lib/seo";

const GUIDE = guideFor("react");
const SOURCE = GUIDE.runtime.repoUrl;
const NPM_URL = "https://www.npmjs.com/package/dialogue-forge";

export const metadata: Metadata = pageMetadata({
  title: GUIDE.title,
  description: GUIDE.description,
  path: GUIDE.path,
  ogType: "article",
});

const CRUMBS = [
  { name: SITE_NAME, path: "/" },
  { name: "Guides", path: "/guides" },
  { name: GUIDE.shortName, path: GUIDE.path },
];

const SECTIONS = [
  { id: "demo", title: "Try it here" },
  { id: "install", title: "Install" },
  { id: "react", title: "React: the ready-made player" },
  { id: "hook", title: "React: your own UI" },
  { id: "javascript", title: "Plain JavaScript" },
  { id: "state", title: "Triggers, variables and saving" },
  { id: "rules", title: "How the runner reads a graph" },
  { id: "reference", title: "API" },
];

const INSTALL = `
npm install dialogue-forge
`;

const PLAYER = `
import { DialoguePlayer } from "dialogue-forge/react";
import intro from "./intro.forge.json";

export function Intro() {
  return (
    <DialoguePlayer
      project={intro}
      entry="Main Story"                        // a Start node's name; default: the first one
      variables={{ playerName: "Ash" }}         // starting values, by name
      onEvent={(e) => {
        if (e.type === "trigger" && e.event === "PlayMusic") music.play(e.params.track);
      }}
    />
  );
}
`;

const HOOK = `
import { useDialogue } from "dialogue-forge/react";

function DialogueBox({ project }) {
  const { line, choices, ended, next, choose, restart } = useDialogue(project);

  if (ended) return <button onClick={() => restart({ reset: true })}>Play again</button>;
  return (
    <div className="dialogue-box">
      {line && (
        <p style={{ color: line.color ?? undefined }}>
          <b>{line.speaker}</b> {line.text}
        </p>
      )}
      {choices.length > 0 ? (
        choices.map((c) => (
          <button key={c.edgeId} disabled={!c.available} onClick={() => choose(c.index)}>
            {c.text || "Continue"}
          </button>
        ))
      ) : (
        <button onClick={next}>Continue</button>
      )}
    </div>
  );
}
`;

const PLAIN = `
import { DialogueRunner } from "dialogue-forge";

const project = await fetch("/dialogue/intro.forge.json").then((r) => r.json());
const runner = new DialogueRunner(project, { variables: { playerName: "Ash" } });

runner.on((e) => {
  if (e.type === "line") showLine(e.line.speaker, e.line.text, e.choices);
  if (e.type === "trigger") game.emit(e.event, e.params);
  if (e.type === "end") hideDialogue();
});

runner.start();               // or runner.start("Combat")
// when the player clicks:    runner.continue()      on a line without choices
//                            runner.choose(index)   on a choice
`;

const STATE = `
runner.setVariable("playerCourage", 7);      // by the name used in the editor
runner.getVariable("questActive");           // true, false, a number, text or a list
runner.getQuest("The Lost Shard");           // { stage, stageName, status, ... }

const saved = runner.saveState();            // plain JSON: store it with your save
runner.loadState(saved);
runner.reset();                              // every variable and quest back to its default
`;

const STRUCTURED_DATA = jsonLdScript(
  guideJsonLd(GUIDE, absoluteUrl, SITE_URL, SITE_NAME),
  breadcrumbJsonLd(CRUMBS),
);

export default function ReactGuidePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }} />
      <GuidePage
        crumbs={CRUMBS}
        title={GUIDE.h1}
        lede={
          <>
            Write the conversation in Dialogue Forge, a free visual editor in your browser, then play it in a web game,
            a visual novel or a React app with the <code>dialogue-forge</code> npm package: a runner with no
            dependencies, plus a React hook and a ready-made player.
          </>
        }
        facts={[
          "Any JavaScript runtime",
          "React 18 or later for the player",
          "TypeScript types",
          "MIT licence",
          <a key="src" href={SOURCE} target="_blank" rel="noopener noreferrer">Source on GitHub</a>,
        ]}
        sections={SECTIONS}
      >
        <GuideSection id="demo" title="Try it here">
          <p>
            This is the package’s own <code>DialoguePlayer</code>, playing the editor’s demo project. The
            event log shows what your game would hear. To try your own dialogue, export it from the{" "}
            <Link href="/editor">editor</Link> (<strong>⋯ → Export JSON</strong>) and pick the file: it’s read in
            your browser and never uploaded.
          </p>
          <LiveDemo />
        </GuideSection>

        <GuideSection id="install" title="Install">
          <Code label="Terminal">{INSTALL}</Code>
          <p>
            The package is ESM with TypeScript types. <code>dialogue-forge</code> has no dependencies;{" "}
            <code>dialogue-forge/react</code> needs React 18 or later. Put your <code>.forge.json</code> exports where
            your bundler can import them, or fetch them at runtime.
          </p>
        </GuideSection>

        <GuideSection id="react" title="React: the ready-made player">
          <Code label="Intro.tsx">{PLAYER}</Code>
          <ul>
            <li>
              It shows the speaker, their portrait (or initials), the line and the choices as buttons, with locked
              choices disabled. <code>showLocked={"{false}"}</code> hides them instead.
            </li>
            <li>
              It looks like the demo above out of the box, and reads <code>--df-bg</code>, <code>--df-text</code>,{" "}
              <code>--df-surface</code> and <code>--df-border</code> for its colours. With <code>unstyled</code> it
              drops its own look and you style the <code>df-</code> classes.
            </li>
            <li>
              Pass the same <code>project</code> object on every render (an import, or state): a new object loads the
              dialogue again.
            </li>
          </ul>
        </GuideSection>

        <GuideSection id="hook" title="React: your own UI">
          <p>
            <code>useDialogue</code> gives you the current line and choices and the functions to move on, and you draw
            everything:
          </p>
          <Code label="DialogueBox.tsx">{HOOK}</Code>
          <p>
            It also returns the <code>runner</code>, for variables, quests and saving, and takes the same{" "}
            <code>entry</code>, <code>variables</code> and <code>onEvent</code> options as the player.
          </p>
        </GuideSection>

        <GuideSection id="javascript" title="Plain JavaScript">
          <p>
            Without React, use the runner directly. It works in the browser, in Node and in game frameworks such as
            Phaser or PixiJS:
          </p>
          <Code label="dialogue.js">{PLAIN}</Code>
          <p>
            <code>start()</code>, <code>continue()</code> and <code>choose()</code> also return the new step, so a
            loop or a test can drive a whole conversation without listening to events.
          </p>
        </GuideSection>

        <GuideSection id="state" title="Triggers, variables and saving">
          <p>
            A Trigger node emits a <code>trigger</code> event with its <strong>Event Name</strong> (or its label when
            that’s empty), its <strong>Parameters</strong> and its timing: <code>immediate</code> when play
            reaches it, <code>beforeNext</code> just before the next line, <code>afterNext</code> when the player moves
            past the next line. Set Variable nodes emit <code>variable</code> and <code>quest</code> events.
          </p>
          <Code label="JavaScript">{STATE}</Code>
          <p>
            Variables keep their values from one <code>start()</code> to the next, so one runner can carry what the
            player did through the whole game. Your own <code>setVariable</code> calls emit no events.
          </p>
        </GuideSection>

        <GuideSection id="rules" title="How the runner reads a graph">
          <ul>
            <li>
              <strong>Character nodes are lines.</strong> The runner stops at each one. A line followed by a Branch
              gets the Branch’s options as its own choices.
            </li>
            <li>
              <strong>Edges with option text are choices</strong>, and a Branch node always asks. Choices whose
              conditions fail are listed with <code>available: false</code>; when none is available, the dialogue
              ends. Edges without text are followed automatically: the first whose conditions pass.
            </li>
            <li>
              <strong>Everything else runs without stopping:</strong> Start, Trigger, Set Variable, Custom and Jump
              nodes do their job and play moves on.
            </li>
          </ul>
          <p>
            Preview in the editor stops at every node and offers each edge without text as a separate step, since
            it’s built for checking every path. Everything else is in the <a href={SPEC_URL}>runtime spec</a>. This
            package is its reference runtime: the {RUNTIME_CASE_COUNT} shared test cases run on it, and the{" "}
            <Link href="/guides/godot">Godot addon</Link> and <Link href="/guides/unity">Unity package</Link> pass the
            same cases.
          </p>
        </GuideSection>

        <GuideSection id="reference" title="API">
          <Table
            head={["DialogueRunner", "Does"]}
            rows={[
              [<code key="a">new DialogueRunner(project, options)</code>, "project: the parsed export or its JSON text. options: variables, onEvent."],
              [<code key="a">start(entry?)</code>, "Starts at a Start node (by name) or any node (by id), and returns the first step."],
              [<code key="a">continue()</code>, "Moves past a line with no choices."],
              [<code key="a">choose(index)</code>, "Picks a choice."],
              [<code key="a">on(listener)</code>, "Every event: line, choices, trigger, variable, quest, action, end. Returns an unsubscribe function."],
              [<code key="a">step</code>, "What the player sees now: a line, choices on their own, or the end."],
              [<code key="a">getVariable(name)</code>, "Reads a variable. setVariable(name, value) sets one, or moves a quest to a stage."],
              [<code key="a">saveState()</code>, "Variables and quests as plain JSON. loadState(state) restores them."],
            ]}
          />
          <p>
            A call that isn’t possible right now, such as <code>continue()</code> while choices are on offer,
            throws <code>DialogueError</code> and changes nothing. The <a href={SOURCE}>README</a> has the full API,
            and the package is on <a href={NPM_URL}>npm</a>.
          </p>
        </GuideSection>

        <GuideSection id="next" title="Next">
          <Cards
            links={[
              { href: SOURCE, title: "dialogue-forge on GitHub", text: "The package's source and README." },
              { href: "/how-to-use#json-format", title: "The export format", text: "What's in a .forge.json, with its JSON Schema." },
              { href: DISCUSSIONS_URL, title: "Questions and showcase", text: "Ask on GitHub Discussions, or show what you made." },
            ]}
          />
        </GuideSection>
      </GuidePage>
    </>
  );
}
