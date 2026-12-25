"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Network,
  User,
  Zap,
  GitBranch,
  SkipForward,
  Square,
  MousePointer,
  Keyboard,
  Download,
  Upload,
  FileJson,
  Play,
  Code2,
  Layers,
  Copy,
  ChevronDown,
  BookOpen,
  Users,
  Mic,
  Image as ImageIcon,
  ShieldCheck,
  History,
  ScrollText,
  Flag,
  Eye,
  AlignLeft,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useBackDestination } from "@/lib/backDestination";
import { CompareCta } from "@/components/organisms/CompareCta";
import { childVariant } from "@/lib/motionVariants";
import { CURRENT_VERSION } from "@/types/migrations";

/** The export's JSON Schema, one file per format version (public/schema). */
const SCHEMA_URL = `https://dialogueforge.org/schema/forge-${CURRENT_VERSION}.schema.json`;

/* ─── TOC definition ────────────────────────────────────────── */

const TOC = [
  { id: "interface", title: "The Interface" },
  { id: "node-types", title: "Node Types" },
  { id: "characters", title: "Characters" },
  { id: "building", title: "Building a Graph" },
  { id: "chapters", title: "Chapters" },
  { id: "selection", title: "Selection & Multi-Select" },
  { id: "shortcuts", title: "Keyboard Shortcuts" },
  { id: "saving", title: "Saving & Loading" },
  { id: "variables", title: "Variables" },
  { id: "interpolation", title: "Variable Interpolation" },
  { id: "conditions", title: "Conditions" },
  { id: "quests", title: "Quests" },
  { id: "state-preview", title: "State Preview" },
  { id: "timeline", title: "Timeline" },
  { id: "json-format", title: "The Exported JSON" },
  { id: "runtime", title: "Using the JSON in Your Game" },
] as const;

type SectionId = (typeof TOC)[number]["id"];

/* ─── Page root ─────────────────────────────────────────────── */

export function HowToUseContent() {
  const back = useBackDestination();
  const [activeId, setActiveId] = useState<SectionId>(TOC[0].id);
  const [tocOpen, setTocOpen] = useState(false);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveId(id as SectionId);
    setTocOpen(false);
  }, []);

  /* Scroll-position-based active section tracking */
  useEffect(() => {
    function update() {
      const triggerY = window.innerHeight * 0.28;

      let found: SectionId = TOC[0].id;
      for (const { id } of TOC) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) found = id;
      }
      setActiveId(found);
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  /* scrollToSection is defined above via useCallback */

  return (
    <div className="bg-background text-foreground scroll-smooth">
      <div className="max-w-5xl mx-auto px-6 py-12 pb-24">
        {/* Back link */}
        <Link
          href={back.href}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          {back.label}
        </Link>

        {/* Hero */}
        <motion.div
          className="mb-12"
          variants={childVariant}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
              <Network className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              Dialogue Forge
            </h1>
          </div>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
            A visual editor for building branching dialogue trees for games and
            interactive fiction. Design conversations with a node graph, then
            export structured JSON your game engine can traverse at runtime.
          </p>
        </motion.div>

        {/* Mobile collapsible TOC — hidden on lg+ */}
        <div className="lg:hidden mb-8 rounded-xl border border-border/50 bg-card/60 overflow-hidden">
          <button
            type="button"
            onClick={() => setTocOpen((o) => !o)}
            className="w-full flex items-center justify-between px-4 py-3 text-left"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                On this page
              </span>
            </div>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-muted-foreground transition-transform duration-200",
                tocOpen && "rotate-180",
              )}
            />
          </button>
          <AnimatePresence initial={false}>
            {tocOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <nav className="px-3 pb-3 space-y-0.5">
                  {TOC.map(({ id, title }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => scrollToSection(id)}
                      className={cn(
                        "w-full text-left text-xs py-2 px-3 rounded-lg transition-all duration-150",
                        activeId === id
                          ? "text-primary font-medium bg-primary/8"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/30",
                      )}
                    >
                      {title}
                    </button>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Two-column layout */}
        <div className="flex gap-12">
          {/* ── Sticky TOC sidebar (lg+) ── */}
          <motion.aside
            className="hidden lg:block w-48 shrink-0"
            variants={childVariant}
            initial="hidden"
            animate="visible"
          >
            <div className="sticky top-8">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/50 mb-3 px-3">
                On this page
              </p>
              <nav aria-label="Table of contents">
                <ul className="space-y-0.5">
                  {TOC.map(({ id, title }) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(id)}
                        className={cn(
                          "w-full text-left text-xs py-1.5 px-3 rounded-lg transition-all duration-150",
                          "border-l-2",
                          activeId === id
                            ? "border-primary text-primary font-medium bg-primary/8"
                            : "border-transparent text-muted-foreground hover:text-foreground/80 hover:bg-muted/30",
                        )}
                      >
                        {title}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </motion.aside>

          {/* ── Main content ── */}
          <motion.div
            className="flex-1 min-w-0 space-y-14"
            variants={childVariant}
            initial="hidden"
            animate="visible"
          >
            {/* 1. The Interface */}
            <motion.section
              id="interface"
              aria-labelledby="heading-interface"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-interface"
                icon={Layers}
                title="The Interface"
              />
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  {
                    label: "Sidebar",
                    desc: "Drag node types onto the canvas or click a template to load a starter project.",
                  },
                  {
                    label: "Canvas",
                    desc: "Your graph lives here. Pan with Space+drag, zoom with the scroll wheel.",
                  },
                  {
                    label: "Inspector",
                    desc: "Click any node to open its detail panel on the right — edit name, dialogue, emotion, and custom attributes.",
                  },
                  {
                    label: "Validation bar",
                    desc: "Runs continuously. Surfaces errors (disconnected nodes, empty dialogue) and warnings at the bottom of the screen.",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border/60 bg-card/60 p-4"
                  >
                    <p className="text-xs font-semibold text-foreground mb-1">
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* 2. Node Types */}
            <motion.section
              id="node-types"
              aria-labelledby="heading-node-types"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-node-types"
                icon={User}
                title="Node Types"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                Every node is either a{" "}
                <strong className="text-foreground">Character</strong> node or
                an <strong className="text-foreground">Action</strong> node.
              </p>
              <div className="space-y-3">
                <NodeCard
                  color="indigo"
                  icon={User}
                  title="Character node"
                  desc="Represents a speaker delivering a line of dialogue. Pick the speaker from your character library, then write the dialogue text and an optional emotion. Add custom attributes (numbers, dropdowns, flags) to track game state — e.g. Courage: 7 or Faction: Rebel."
                />
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground pt-1">
                  Action node types
                </p>
                <NodeCard
                  color="emerald"
                  icon={GitBranch}
                  title="Branch"
                  desc="Presents outgoing edges as labelled player choices. Each edge label (double-click to edit) becomes a selectable option in your game UI."
                />
                <NodeCard
                  color="emerald"
                  icon={Zap}
                  title="Trigger"
                  desc="Emits one named event to your game engine, then auto-advances. In the inspector, set an Event Name (e.g. QuestStarted), choose when it fires — immediately, before, or after the next line — and use Parameters › Add to attach key=value pairs to the event. Parameter values are exported as strings, so your runtime parses them."
                />
                <NodeCard
                  color="emerald"
                  icon={SkipForward}
                  title="Jump"
                  desc="Redirects the flow to another part of the graph — useful for looping back or skipping ahead without drawing a long edge."
                />
                <NodeCard
                  color="emerald"
                  icon={Square}
                  title="End"
                  desc="Terminates the conversation. Connect the final node in every path to an End node so your runtime knows when to close the dialogue window."
                />
              </div>
            </motion.section>

            {/* 2b. Characters */}
            <motion.section
              id="characters"
              aria-labelledby="heading-characters"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-characters"
                icon={Users}
                title="Characters"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                Build your cast once and use it everywhere. Each project has a{" "}
                <strong className="text-foreground">character library</strong>:
                name, colour, description, tags, portraits and voice notes live
                on the character, and every line points to it.
              </p>
              <div className="space-y-3 mt-4">
                <InfoRow icon={Users} label="The library">
                  Open it from the{" "}
                  <strong className="text-foreground">Characters</strong> tab on
                  the right of the editor, or{" "}
                  <strong className="text-foreground">Cast</strong> in the mobile
                  toolbar. Add a character with{" "}
                  <strong className="text-foreground">New</strong>, click one to
                  edit it, and search by name, tag or description. Every field
                  saves on its own and can be undone.
                </InfoRow>
                <InfoRow icon={User} label="Choosing who speaks">
                  Select a Character node and use the{" "}
                  <strong className="text-foreground">Character</strong> picker
                  in the inspector. Type to search; if the name is new, choose{" "}
                  <strong className="text-foreground">Create</strong> to add it to
                  the library and assign it in one step. Renaming a character
                  in the library renames every line it speaks.
                </InfoRow>
                <InfoRow icon={ImageIcon} label="Portraits">
                  Give a character a default portrait, plus one per emotion
                  (for example <em>angry</em> or <em>happy</em>). A line shows,
                  in order: its own portrait if you set one, else the
                  character&apos;s portrait for the line&apos;s emotion, else the
                  default. Upload an image (it&apos;s resized to 512&nbsp;px) or
                  paste a link. In a cloud project, uploads are stored with the
                  project; in a local project they stay in this browser and are
                  embedded in the file when you save it.
                </InfoRow>
                <InfoRow icon={Mic} label="Voice-over">
                  Characters have a voice actor and voice notes. Each line has
                  a <strong className="text-foreground">VO line ID</strong>{" "}
                  (<strong className="text-foreground">Suggest</strong> fills the
                  next free one, e.g.{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">ELDER_VOSS_004</code>) and an audio
                  file path. Turn on{" "}
                  <em>Require a VO line ID on every line</em> at the bottom of
                  the library to have missing IDs flagged.
                </InfoRow>
                <InfoRow icon={ShieldCheck} label="Validation">
                  The validation bar flags lines whose character was deleted
                  (pick another or click <em>Re-add</em>), names that
                  aren&apos;t in the library, lines with no character, two
                  characters with the same name, and VO line IDs used twice.
                  Click an issue to jump to the line.
                </InfoRow>
                <InfoRow icon={History} label="Older projects">
                  Projects made before v1.5 are converted the first time you
                  open them: every speaker name becomes a library character
                  (names that differ only in capitals merge), and per-line
                  portraits move onto the character. A backup is kept first.
                </InfoRow>
              </div>
            </motion.section>

            {/* 3. Building a Graph */}
            <motion.section
              id="building"
              aria-labelledby="heading-building"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-building"
                icon={MousePointer}
                title="Building a Graph"
              />
              <ol className="space-y-3 mt-4">
                {[
                  {
                    n: "1",
                    text: "Drag a Character, Branch or Action node from the sidebar onto the canvas, or click its +.",
                  },
                  {
                    n: "2",
                    text: "Click a node to open its inspector. Edit name, dialogue, and any attributes.",
                  },
                  {
                    n: "3",
                    text: "Connect nodes by dragging from a node's bottom handle to another node's top handle. Drop the line on empty canvas instead to pick a new node there, already connected.",
                  },
                  {
                    n: "4",
                    text: "To give the player a choice, select a line and click Add a choice: it adds a Branch with two replies. Type each choice's text in the Branch's options, or double-click an edge label. Add option adds another.",
                  },
                  {
                    n: "5",
                    text: "Every conversation path must end at an End action node. The validation bar will flag open paths.",
                  },
                ].map((step) => (
                  <li
                    key={step.n}
                    className="flex gap-3 text-sm text-muted-foreground"
                  >
                    <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {step.n}
                    </span>
                    {step.text}
                  </li>
                ))}
              </ol>
            </motion.section>

            {/* 3b. Chapters */}
            <motion.section
              id="chapters"
              aria-labelledby="heading-chapters"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-chapters"
                icon={BookOpen}
                title="Chapters"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                Chapters split a long story into parts you can work on one at a
                time. A chapter is a group of start nodes, and everything those
                start nodes lead to belongs to it.
              </p>
              <div className="space-y-3 mt-4">
                <InfoRow icon={BookOpen} label="Making chapters">
                  In the sidebar&apos;s{" "}
                  <strong className="text-foreground">Chapters</strong> section,
                  click <strong className="text-foreground">Add chapter</strong>.
                  Double-click a chapter (or use its pencil) to rename it and
                  give it a description, and use the arrows to put chapters in
                  story order.
                </InfoRow>
                <InfoRow icon={Flag} label="Adding start nodes">
                  Select a start node and pick its chapter in the inspector, or
                  choose <em>New chapter…</em> there. The start node shows its
                  chapter under its name.
                </InfoRow>
                <InfoRow icon={Eye} label="Showing one chapter">
                  Click a chapter to show only its part of the graph, and click
                  it again (or <strong className="text-foreground">Show all</strong>)
                  to see everything. Its start nodes are listed under it; click
                  one to jump to it. Nothing is moved or deleted, nodes you add
                  meanwhile stay visible, and picking a hidden node from search
                  or the validation bar shows the whole graph again.
                </InfoRow>
                <InfoRow icon={Layers} label="No chapter">
                  Start nodes without a chapter, and any node no start node
                  leads to, are under <em>No chapter</em>, so every node shows
                  in at least one view.
                </InfoRow>
              </div>
            </motion.section>

            {/* 4. Selection & Multi-Select */}
            <motion.section
              id="selection"
              aria-labelledby="heading-selection"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-selection"
                icon={Copy}
                title="Selection & Multi-Select"
              />
              <div className="space-y-2.5 mt-4 text-sm text-muted-foreground">
                <p>
                  <Kbd>Click</Kbd> — select a single node and open it in the
                  inspector.
                </p>
                <p>
                  <Kbd>Shift</Kbd> + <Kbd>Click</Kbd> — add a node or edge to
                  the current selection.
                </p>
                <p>
                  <Kbd>Shift</Kbd> + drag on the canvas — draw a selection
                  rectangle.
                </p>
                <p>
                  <Kbd>Ctrl</Kbd>
                  <Kbd>C</Kbd> — copy all selected nodes and the edges that
                  connect them to each other.
                </p>
                <p>
                  <Kbd>Ctrl</Kbd>
                  <Kbd>V</Kbd> — paste the copied subgraph offset by 40 px. All
                  internal edges are recreated with fresh IDs; connections to
                  nodes outside the selection are not copied.
                </p>
                <p>
                  <Kbd>Del</Kbd> — delete all selected nodes and/or selected
                  edges in one action.
                </p>
                <p>
                  Click an edge to select it, then press <Kbd>Del</Kbd> to
                  remove just that edge without touching its nodes.
                </p>
              </div>
            </motion.section>

            {/* 5. Keyboard Shortcuts */}
            <motion.section
              id="shortcuts"
              aria-labelledby="heading-shortcuts"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-shortcuts"
                icon={Keyboard}
                title="Keyboard Shortcuts"
              />
              <div className="mt-4 rounded-xl border border-border/50 overflow-hidden">
                {[
                  { keys: ["Ctrl", "Z"], label: "Undo" },
                  { keys: ["Ctrl", "Y"], label: "Redo" },
                  { keys: ["Ctrl", "D"], label: "Duplicate selected node" },
                  {
                    keys: ["Ctrl", "C"],
                    label: "Copy selected nodes (preserves edges)",
                  },
                  { keys: ["Ctrl", "V"], label: "Paste copied subgraph" },
                  { keys: ["Ctrl", "F"], label: "Search nodes" },
                  { keys: ["Ctrl", "L"], label: "Auto layout" },
                  { keys: ["Ctrl", "S"], label: "Save / export JSON" },
                  {
                    keys: ["Del"],
                    label: "Delete selected node(s) or edge(s)",
                  },
                  { keys: ["Esc"], label: "Deselect / close panels" },
                  { keys: ["Space", "+ drag"], label: "Pan the canvas" },
                  { keys: ["Shift"], label: "Multi-select (click or drag)" },
                ].map((row, i, arr) => (
                  <div
                    key={row.label}
                    className={cn(
                      "flex items-center justify-between px-4 py-2.5",
                      i !== arr.length - 1 && "border-b border-border/30",
                    )}
                  >
                    <span className="text-xs text-muted-foreground">
                      {row.label}
                    </span>
                    <div className="flex items-center gap-1">
                      {row.keys.map((k) => (
                        <kbd
                          key={k}
                          className="font-mono bg-muted/60 border border-border/50 rounded px-1.5 py-0.5 text-[10px] text-foreground/70"
                        >
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* 6. Saving & Loading */}
            <motion.section
              id="saving"
              aria-labelledby="heading-saving"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-saving"
                icon={Download}
                title="Saving & Loading"
              />
              <div className="space-y-3 mt-4">
                <InfoRow icon={Download} label="Save / Export">
                  Clicking <strong className="text-foreground">Save</strong> (or
                  pressing <Kbd>Ctrl</Kbd>
                  <Kbd>S</Kbd>) downloads a{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    .forge.json
                  </code>{" "}
                  file. This is your project file — keep it somewhere safe.
                </InfoRow>
                <InfoRow icon={Upload} label="Import">
                  Click the <strong className="text-foreground">Import</strong>{" "}
                  button and select a previously saved{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    .forge.json
                  </code>{" "}
                  (or any compatible JSON). If the canvas has content
                  you&apos;ll be asked to confirm before replacing it.
                </InfoRow>
                <InfoRow icon={Play} label="Preview">
                  The <strong className="text-foreground">Preview</strong>{" "}
                  button runs the dialogue in a lightweight simulator so you can
                  walk through every branch before exporting.
                </InfoRow>
              </div>
            </motion.section>

            {/* 7. Variables */}
            <motion.section
              id="variables"
              aria-labelledby="heading-variables"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-variables"
                icon={Code2}
                title="Variables"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                Variables define the gameplay state that your dialogue can read
                and react to. Declare them in the{" "}
                <strong className="text-foreground">Variables panel</strong> and
                they become available across every node in the project.
              </p>
              <div className="space-y-2.5 mt-4">
                {[
                  {
                    type: "number",
                    desc: "Integer values. Use for counters, scores, health points, or any whole-number stat.",
                  },
                  {
                    type: "float",
                    desc: "Decimal numbers. Use for percentages, probabilities, or any value that needs fractional precision — e.g. a relationship score of 0.75.",
                  },
                  {
                    type: "boolean",
                    desc: "True/false flags. Use for quest completion, feature toggles, or binary state — e.g. hasMetKing: true.",
                  },
                  {
                    type: "string",
                    desc: "Text values. Use for character names, faction tags, dialogue keys, or any free-form label.",
                  },
                  {
                    type: "list",
                    desc: "An ordered array of strings. Use for inventories, unlocked skills, completed objectives, or any variable-length collection.",
                  },
                  {
                    type: "object",
                    desc: "Key-value pairs. Use for structured data like a stats block, an item with multiple properties, or a nested config bag.",
                  },
                ].map((row) => (
                  <div
                    key={row.type}
                    className="flex gap-3 rounded-xl border border-border/50 bg-card/40 p-3.5"
                  >
                    <code className="text-[11px] font-mono bg-primary/10 text-primary px-2 py-0.5 rounded self-start mt-0.5 shrink-0">
                      {row.type}
                    </code>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {row.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* 8. Variable Interpolation */}
            <motion.section
              id="interpolation"
              aria-labelledby="heading-interpolation"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-interpolation"
                icon={Code2}
                title="Variable Interpolation"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                Reference any variable directly inside a Character node&apos;s
                dialogue text using{" "}
                <code className="text-[11px] bg-muted/60 px-1 rounded">
                  {"{variableName}"}
                </code>{" "}
                syntax. Tokens are resolved at preview and runtime — the raw
                text is stored as-is in the JSON.
              </p>
              <div className="space-y-3 mt-4">
                <InfoRow icon={Zap} label='Type "{" to trigger autocomplete'>
                  While editing dialogue, type an opening brace{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    {"{"}
                  </code>{" "}
                  to open an autocomplete dropdown listing every variable in the
                  project. Select one to insert the full token.
                </InfoRow>
                <InfoRow icon={Play} label="Insert Variable button">
                  Use the{" "}
                  <strong className="text-foreground">Insert Variable</strong>{" "}
                  button in the node inspector to browse and insert a variable
                  token without typing braces manually.
                </InfoRow>
                <InfoRow icon={GitBranch} label="Nested paths">
                  Object properties and list metadata are accessible with dot
                  notation:{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    {"{stats.level}"}
                  </code>{" "}
                  reads the{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    level
                  </code>{" "}
                  key of an object variable, and{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    {"{inventory.length}"}
                  </code>{" "}
                  yields the number of items in a list variable.
                </InfoRow>
              </div>
              <div className="mt-4 rounded-xl border border-border/40 bg-muted/20 px-4 py-4">
                <Label>Examples</Label>
                <CodeBlock>{`"Greetings, {playerName}. You have {inventory.length} items."
"Your current level is {stats.level} and your speed is {stats.speed}."
"The password is {secretCode}."`}</CodeBlock>
              </div>
            </motion.section>

            {/* 9. Conditions */}
            <motion.section
              id="conditions"
              aria-labelledby="heading-conditions"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-conditions"
                icon={GitBranch}
                title="Conditions"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                Attach conditions to edges to control which paths are available
                at runtime. An edge is only traversable when all its conditions
                evaluate to{" "}
                <code className="text-[11px] bg-muted/60 px-1 rounded">
                  true
                </code>{" "}
                against the current variable state.
              </p>
              <div className="space-y-4 mt-4">
                <div>
                  <p className="text-xs font-semibold text-foreground mb-2">
                    Number &amp; Float operators
                  </p>
                  <div className="rounded-xl border border-border/50 overflow-hidden">
                    {[
                      {
                        op: "equals / notEquals",
                        desc: "Exact numeric match or mismatch",
                      },
                      {
                        op: "greaterThan / lessThan",
                        desc: "Exclusive comparison",
                      },
                      {
                        op: "greaterThanOrEqual / lessThanOrEqual",
                        desc: "Inclusive comparison",
                      },
                      {
                        op: "between / notBetween",
                        desc: "Inclusive range check — e.g. gold between 10 and 50",
                      },
                    ].map((row, i, arr) => (
                      <div
                        key={row.op}
                        className={cn(
                          "flex items-start gap-3 px-4 py-2.5",
                          i !== arr.length - 1 && "border-b border-border/30",
                        )}
                      >
                        <code className="text-[11px] font-mono text-primary/80 shrink-0 mt-0.5">
                          {row.op}
                        </code>
                        <p className="text-xs text-muted-foreground">
                          {row.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground mb-2">
                    Boolean operators
                  </p>
                  <div className="rounded-xl border border-border/50 overflow-hidden">
                    {[
                      { op: "isTrue", desc: "Variable is true" },
                      { op: "isFalse", desc: "Variable is false" },
                    ].map((row, i, arr) => (
                      <div
                        key={row.op}
                        className={cn(
                          "flex items-start gap-3 px-4 py-2.5",
                          i !== arr.length - 1 && "border-b border-border/30",
                        )}
                      >
                        <code className="text-[11px] font-mono text-primary/80 shrink-0 mt-0.5">
                          {row.op}
                        </code>
                        <p className="text-xs text-muted-foreground">
                          {row.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground mb-2">
                    String operators
                  </p>
                  <div className="rounded-xl border border-border/50 overflow-hidden">
                    {[
                      {
                        op: "equals / notEquals",
                        desc: "Case-sensitive match",
                      },
                      {
                        op: "contains / notContains",
                        desc: "Substring presence",
                      },
                      { op: "startsWith / endsWith", desc: "Prefix or suffix" },
                      {
                        op: "isEmpty / isNotEmpty",
                        desc: "Blank string check",
                      },
                    ].map((row, i, arr) => (
                      <div
                        key={row.op}
                        className={cn(
                          "flex items-start gap-3 px-4 py-2.5",
                          i !== arr.length - 1 && "border-b border-border/30",
                        )}
                      >
                        <code className="text-[11px] font-mono text-primary/80 shrink-0 mt-0.5">
                          {row.op}
                        </code>
                        <p className="text-xs text-muted-foreground">
                          {row.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground mb-2">
                    List operators
                  </p>
                  <div className="rounded-xl border border-border/50 overflow-hidden">
                    {[
                      {
                        op: "listContains",
                        desc: 'List includes a specific string — e.g. inventory listContains "sword"',
                      },
                      {
                        op: "listIsEmpty / listIsNotEmpty",
                        desc: "Zero-length check on the list",
                      },
                    ].map((row, i, arr) => (
                      <div
                        key={row.op}
                        className={cn(
                          "flex items-start gap-3 px-4 py-2.5",
                          i !== arr.length - 1 && "border-b border-border/30",
                        )}
                      >
                        <code className="text-[11px] font-mono text-primary/80 shrink-0 mt-0.5">
                          {row.op}
                        </code>
                        <p className="text-xs text-muted-foreground">
                          {row.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground mb-2">
                    Object operators
                  </p>
                  <div className="rounded-xl border border-border/50 overflow-hidden">
                    {[
                      {
                        op: "hasProperty",
                        desc: 'Object has a given key — e.g. playerData hasProperty "level"',
                      },
                      {
                        op: "hasNoProperty",
                        desc: "Object does not have a given key",
                      },
                    ].map((row, i, arr) => (
                      <div
                        key={row.op}
                        className={cn(
                          "flex items-start gap-3 px-4 py-2.5",
                          i !== arr.length - 1 && "border-b border-border/30",
                        )}
                      >
                        <code className="text-[11px] font-mono text-primary/80 shrink-0 mt-0.5">
                          {row.op}
                        </code>
                        <p className="text-xs text-muted-foreground">
                          {row.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* 9b. Quests */}
            <motion.section
              id="quests"
              aria-labelledby="heading-quests"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-quests"
                icon={ScrollText}
                title="Quests"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                A <strong className="text-foreground">quest</strong> is a list
                of stages in story order, such as <em>Talk to the innkeeper</em>,{" "}
                <em>Search the cellar</em> and <em>Return the ring</em>. Set
                Variable nodes move it from stage to stage, and choices can
                check how far it has got. It works like a variable whose value
                is the current stage. To see one working, load the{" "}
                <strong className="text-foreground">Quest Chain</strong>{" "}
                template from the sidebar.
              </p>
              <div className="space-y-3 mt-4">
                <InfoRow icon={ScrollText} label="The Quests panel">
                  Open it from the{" "}
                  <strong className="text-foreground">Quests</strong> tab on the
                  right of the editor, or{" "}
                  <strong className="text-foreground">Quests</strong> in the
                  mobile toolbar. A new quest starts with two stages,{" "}
                  <em>Started</em> and <em>Completed</em>. Rename, reorder and
                  delete stages, and add notes to any of them. The panel lists
                  every node and choice that uses the quest; click one to jump
                  to it.
                </InfoRow>
                <InfoRow icon={Network} label="Quest map">
                  Press <strong className="text-foreground">Quest map</strong>{" "}
                  in a quest&apos;s panel to see every stage with the nodes that
                  move the quest there and the choices that check it. Click any
                  of them to select it on the canvas. An Advance node with
                  nothing before it that says which stage the quest is at is
                  listed apart, as advancing from any stage: add a quest
                  condition to the choice that leads to it to tie it to one
                  stage.
                </InfoRow>
                <InfoRow icon={Flag} label="Endings">
                  Set a stage to <em>Completes quest</em> or{" "}
                  <em>Fails quest</em>. Reaching it ends the quest. A quest can
                  have more than one ending, for example one success and one
                  failure.
                </InfoRow>
                <InfoRow icon={Zap} label="Moving a quest">
                  Add a Set Variable node and pick the quest.{" "}
                  <strong className="text-foreground">Advance to the next stage</strong>{" "}
                  starts a quest that hasn&apos;t started and moves an active
                  one on; once the quest has ended it does nothing.{" "}
                  <strong className="text-foreground">Set the stage</strong> jumps
                  straight to a stage, or back to <em>Not started</em>.
                </InfoRow>
                <InfoRow icon={Play} label="Preview">
                  Preview asks for each quest&apos;s starting stage, shows the
                  current stage in the state panel, and follows Set Variable
                  nodes as you play.
                </InfoRow>
                <InfoRow icon={ShieldCheck} label="Validation">
                  The validation bar flags quests with no stages or no ending,
                  quests nothing starts, quests that can never end, stages
                  nothing leads to, and nodes or conditions that point at a
                  deleted quest or stage. Click an issue to open the quest or
                  jump to the node.
                </InfoRow>
              </div>
              <p className="text-xs font-semibold text-foreground mt-6 mb-2">
                Quest conditions
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                In a choice&apos;s conditions, pick the quest instead of a
                variable:
              </p>
              <div className="rounded-xl border border-border/50 overflow-hidden">
                {[
                      { op: "questAtStage", desc: "is at stage: the quest's current stage is this one" },
                      { op: "questReachedStage", desc: "has reached stage: this stage or any stage after it in the list" },
                      { op: "questNotReachedStage", desc: "hasn't reached stage: not started, or at a stage before this one" },
                      { op: "questNotStarted", desc: "is not started" },
                      { op: "questActive", desc: "is in progress: started and not ended" },
                      { op: "questSucceeded", desc: "is completed: at a stage that completes the quest" },
                      { op: "questFailed", desc: "has failed: at a stage that fails the quest" },
                ].map((row, i, arr) => (
                  <div
                    key={row.op}
                    className={cn(
                      "flex items-start gap-3 px-4 py-2.5",
                      i !== arr.length - 1 && "border-b border-border/30",
                    )}
                  >
                    <code className="text-[11px] font-mono text-primary/80 shrink-0 mt-0.5">
                      {row.op}
                    </code>
                    <p className="text-xs text-muted-foreground">{row.desc}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* 10. State Preview */}
            <motion.section
              id="state-preview"
              aria-labelledby="heading-state-preview"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-state-preview"
                icon={Play}
                title="State Preview"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                The in-editor preview simulator evaluates variable interpolation
                and conditions against a live state snapshot. You can set
                variable overrides before running to test specific branches.
              </p>
              <div className="space-y-2.5 mt-4 text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">
                    number / float / boolean / string
                  </strong>{" "}
                  — displayed as their raw value in the state inspector.
                </p>
                <p>
                  <strong className="text-foreground">list</strong> — shown as{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    N items
                  </code>{" "}
                  (e.g.{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    3 items
                  </code>
                  ) to keep the panel readable. Expand the variable to see the
                  individual entries.
                </p>
                <p>
                  <strong className="text-foreground">object</strong> — shown as{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    N keys
                  </code>{" "}
                  (e.g.{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    4 keys
                  </code>
                  ) in the collapsed view. Expand to browse individual
                  properties.
                </p>
                <p>
                  Dialogue text in the preview has all{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    {"{token}"}
                  </code>{" "}
                  placeholders replaced with the current runtime values before
                  display.
                </p>
              </div>
            </motion.section>

            {/* 10b. Timeline */}
            <motion.section
              id="timeline"
              aria-labelledby="heading-timeline"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-timeline"
                icon={AlignLeft}
                title="Timeline"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                The Timeline reads one flow from top to bottom, like a script:
                every line in order, each choice numbered, and the lines that
                follow a choice indented under it. Use it to read a scene
                through or hand it to someone who doesn&apos;t use the editor.
              </p>
              <div className="space-y-3 mt-4">
                <InfoRow icon={AlignLeft} label="Opening it">
                  <strong className="text-foreground">More options</strong> (⋯)
                  → <strong className="text-foreground">Timeline</strong> in the
                  top bar, the Timeline button on phones, or{" "}
                  <strong className="text-foreground">Read as a script</strong>{" "}
                  in a Start node&apos;s inspector. Switch flows with{" "}
                  <em>Read from</em>; start nodes are grouped by chapter.
                </InfoRow>
                <InfoRow icon={GitBranch} label="Choices and loops">
                  Each choice shows its condition next to it. Where the options
                  meet again, the shared lines carry on below the choice. A line
                  that has already been shown appears as{" "}
                  <em>continues at …</em>; click it to scroll back to it.
                </InfoRow>
                <InfoRow icon={Eye} label="Back to the canvas">
                  Press{" "}
                  <strong className="text-foreground">Show on canvas</strong>{" "}
                  next to a line (hover it on a computer) to close the Timeline
                  and select that node.
                </InfoRow>
                <InfoRow icon={Copy} label="Copy as text">
                  Copies the flow as a plain-text script, with speakers,
                  emotions, choices, conditions and actions.
                </InfoRow>
              </div>
            </motion.section>

            {/* 11. The Exported JSON */}
            <motion.section
              id="json-format"
              aria-labelledby="heading-json-format"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-json-format"
                icon={FileJson}
                title="The Exported JSON"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-4">
                The export is a self-contained JSON object. Here&apos;s the
                top-level shape:
              </p>
              <CodeBlock>{`{
  "version": "1.6.0",                  // file format version (a string)
  "name": "My Dialogue",
  "exportedAt": "2025-01-01T00:00:00.000Z",
  "variables": [ ...variable objects... ],
  "characters": [ ...character objects... ],   // new in 1.5.0
  "quests": [ ...quest objects... ],           // new in 1.6.0
  "chapters": [ ...chapter objects... ],       // new in 1.6.0, in story order
  "settings": { "requireVoLineIds": false },   // new in 1.5.0
  "nodes": [ ...node objects... ],
  "edges": [ ...edge objects... ]
}`}</CodeBlock>

              <p className="text-sm text-muted-foreground mt-6 mb-3">
                A <strong className="text-foreground">character</strong> in the
                library:
              </p>
              <CodeBlock>{`{
  "id": "char-guard",
  "name": "Guard",
  "color": "#f43f5e",
  "description": "Gruff, by the book, secretly kind.",
  "portrait": "https://…/guard.webp",          // default portrait ("" if none)
  "emotionPortraits": {                         // keys are lower-case emotions
    "angry": "https://…/guard-angry.webp"
  },
  "tags": ["city", "act 1"],
  "voiceActor": "Sam Rivera",
  "voiceNotes": "Low, clipped, regional accent."
}`}</CodeBlock>

              <p className="text-sm text-muted-foreground mt-6 mb-3">
                A <strong className="text-foreground">character node</strong>:
              </p>
              <CodeBlock>{`{
  "id": "char-abc123",
  "type": "character",
  "position": { "x": 0, "y": 0 },        // editor layout only — ignore at runtime
  "data": {
    "characterId": "char-guard",          // the speaker, in "characters"
    "name": "Guard",                      // copy of the character's name, for older importers
    "dialogue": "Halt! Who goes there?",
    "emotion": "angry",                   // free-form string
    "portrait": "",                       // optional override for this line only
    "voLineId": "GUARD_001",              // optional voice-over line ID
    "audioFile": "vo/guard_001.wav",      // optional audio file reference
    "attributeSchema": [
      { "id": "attr-hp", "name": "HP", "type": "number", "defaultValue": 100 }
    ],
    "attributes": { "attr-hp": 100 }      // current values, keyed by schema id
  }
}`}</CodeBlock>
              <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                To show a line&apos;s portrait, use its own{" "}
                <code className="text-[11px] bg-muted/60 px-1 rounded">portrait</code>{" "}
                if set, else the character&apos;s{" "}
                <code className="text-[11px] bg-muted/60 px-1 rounded">emotionPortraits</code>{" "}
                entry for the line&apos;s emotion (lower-cased), else the
                character&apos;s{" "}
                <code className="text-[11px] bg-muted/60 px-1 rounded">portrait</code>.
                Portraits are https URLs, or{" "}
                <code className="text-[11px] bg-muted/60 px-1 rounded">data:image/…</code>{" "}
                URLs for images saved from a local project. Older importers
                that read only{" "}
                <code className="text-[11px] bg-muted/60 px-1 rounded">name</code>{" "}
                keep working.
              </p>

              <p className="text-sm text-muted-foreground mt-6 mb-3">
                An <strong className="text-foreground">action node</strong>:
              </p>
              <CodeBlock>{`{
  "id": "act-def456",
  "type": "action",
  "position": { "x": 240, "y": 0 },
  "data": {
    "actionType": "branch",   // "branch" | "trigger" | "jump" | "end" | "setVariable" | "custom"
    "label": "Player Choice",
    "attributeSchema": [],
    "attributes": {}
  }
}`}</CodeBlock>

              <p className="text-sm text-muted-foreground mt-6 mb-3">
                A <strong className="text-foreground">trigger node</strong> —
                one node, one event:
              </p>
              <CodeBlock>{`{
  "id": "act-ghi789",
  "type": "action",
  "position": { "x": 240, "y": 160 },
  "data": {
    "actionType": "trigger",
    "label": "Unlock Quest",          // editor-facing name
    "event": "QuestStarted",          // what your engine receives
    "params": { "questId": "shard_of_dawn" },
    "executionMode": "afterNext",     // "immediate" | "beforeNext" | "afterNext"
    "attributeSchema": [],
    "attributes": {}
  }
}`}</CodeBlock>

              <p className="text-sm text-muted-foreground mt-6 mb-3">
                A <strong className="text-foreground">quest</strong>, and a Set
                Variable node that moves it:
              </p>
              <CodeBlock>{`{
  "id": "quest-ring",
  "name": "The Lost Ring",
  "description": "Find the innkeeper's ring.",
  "stages": [                                   // in story order
    { "id": "stage-a1", "name": "Talk to the innkeeper", "description": "" },
    { "id": "stage-b2", "name": "Search the cellar", "description": "" },
    { "id": "stage-c3", "name": "Return the ring", "description": "", "outcome": "success" },
    { "id": "stage-d4", "name": "Sold the ring", "description": "", "outcome": "failure" }
  ]
}

// Set Variable on a quest. A quest's value is its current stage id ("" = not started).
"variableAction": { "variableId": "quest-ring", "operation": "advance" }
"variableAction": { "variableId": "quest-ring", "operation": "set", "value": "stage-c3" }

// A condition on a quest (in an edge's conditionGroup)
{ "variableId": "quest-ring", "operator": "questReachedStage", "value": "stage-b2" }`}</CodeBlock>
              <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                <code className="text-[11px] bg-muted/60 px-1 rounded">advance</code>{" "}
                moves to the first stage from not started, then to the next
                stage each time, and stays put once the quest is at a stage
                with an{" "}
                <code className="text-[11px] bg-muted/60 px-1 rounded">outcome</code>.
                The quest operators are listed under{" "}
                <a href="#quests" className="text-primary hover:underline">Quests</a>.
              </p>

              <p className="text-sm text-muted-foreground mt-6 mb-3">
                A <strong className="text-foreground">chapter</strong>, and a
                start node in it:
              </p>
              <CodeBlock>{`{ "id": "chapter-x1", "name": "The Inn", "description": "Arrival and the ring." }

{
  "id": "start-1",
  "type": "start",
  "position": { "x": 0, "y": 0 },
  "data": { "name": "Arrival", "chapterId": "chapter-x1" }   // chapterId is optional
}`}</CodeBlock>

              <p className="text-sm text-muted-foreground mt-6 mb-3">
                An <strong className="text-foreground">edge</strong>:
              </p>
              <CodeBlock>{`{
  "id": "edge-ghi789",
  "source": "act-def456",      // id of the node this edge exits
  "target": "char-jkl012",     // id of the node this edge enters
  "type": "dialogue",
  "data": {
    "optionText": "I'm a traveler.",   // player-facing choice label (branch edges)
    "conditionGroup": {                // null or absent: the choice is always available
      "logic": "AND",                  // "AND" | "OR"; groups can nest
      "conditions": [
        { "variableId": "var-gold", "operator": ">=", "value": 10 }
      ]
    },
    "conditions": {},                  // legacy, always {}; read conditionGroup
    "metadata": {}                     // reserved for custom data
  }
}`}</CodeBlock>

              <div id="json-schema" className="scroll-mt-24">
                <p className="text-sm text-muted-foreground mt-6 mb-3">
                  The format is also published as a{" "}
                  <strong className="text-foreground">JSON Schema</strong>{" "}
                  (draft 2020-12), one file per format version:{" "}
                  <a
                    href={SCHEMA_URL}
                    className="text-primary hover:underline break-all"
                  >
                    {SCHEMA_URL.replace("https://", "")}
                  </a>
                  . Point your editor at it for autocomplete and checks while
                  you read or edit a file, or validate exports in your build
                  with any 2020-12 validator, such as ajv in JavaScript or
                  jsonschema in Python.
                </p>
                <CodeBlock>{`// VS Code: settings.json
"json.schemas": [
  {
    "fileMatch": ["*.forge.json"],
    "url": "${SCHEMA_URL}"
  }
]`}</CodeBlock>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                  The schema checks structure only. Whether the graph makes
                  sense, such as a jump with no target or a condition on a
                  deleted variable, is the editor&apos;s validation. Objects
                  can carry fields the schema doesn&apos;t list: ignore what
                  you don&apos;t know. A file&apos;s{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">version</code>{" "}
                  says which schema it follows; refuse a major version you
                  don&apos;t know.
                </p>
              </div>
            </motion.section>

            {/* 8. Runtime integration */}
            <motion.section
              id="runtime"
              aria-labelledby="heading-runtime"
              variants={childVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading
                id="heading-runtime"
                icon={Code2}
                title="Using the JSON in Your Game"
              />
              <p className="text-sm text-muted-foreground mt-2 mb-5">
                The graph is a directed acyclic graph (DAG). At runtime, load
                the JSON, find the entry node, and walk edges until you hit an{" "}
                <em>end</em> action. Below is a complete, copy-pasteable
                TypeScript runtime.
              </p>

              <Label>Step 1 — TypeScript types</Label>
              <CodeBlock>{`interface Character {
  id: string;
  name: string;
  color: string;
  description: string;
  portrait: string;
  emotionPortraits: Record<string, string>;
  tags: string[];
  voiceActor: string;
  voiceNotes: string;
}

interface NodeData {
  /** Character lines — the speaker's id in graph.characters */
  characterId?: string;
  name?: string;
  dialogue?: string;
  emotion?: string;
  /** Character lines — overrides the character's portrait for this line */
  portrait?: string;
  voLineId?: string;
  audioFile?: string;
  actionType?: "branch" | "trigger" | "jump" | "end" | "setVariable";
  label?: string;
  /** Trigger only — the single event name emitted to your engine */
  event?: string;
  /** Trigger only — flat payload sent with the event */
  params?: Record<string, string>;
  /** Trigger only — "immediate" | "beforeNext" | "afterNext" */
  executionMode?: string;
  /** Start nodes only — the chapter, in graph.chapters */
  chapterId?: string;
  attributes?: Record<string, unknown>;
}

interface QuestStage {
  id: string;
  name: string;
  description: string;
  outcome?: "success" | "failure";   // reaching this stage ends the quest
}

interface Quest {
  id: string;
  name: string;
  description: string;
  stages: QuestStage[];              // in story order
}

interface DialogueNode {
  id: string;
  type: "character" | "action";
  data: NodeData;
}

interface DialogueEdge {
  id: string;
  source: string;
  target: string;
  data: { optionText: string; conditions: object; metadata: object };
}

interface DialogueGraph {
  version: string;
  name: string;
  characters?: Character[];   // absent in files saved before 1.5.0
  quests?: Quest[];           // absent in files saved before 1.6.0
  chapters?: { id: string; name: string; description: string }[];
  nodes: DialogueNode[];
  edges: DialogueEdge[];
}`}</CodeBlock>

              <Label className="mt-6">Step 2 — Build lookup maps</Label>
              <CodeBlock>{`import graphJson from "./my-dialogue.forge.json";

const graph = graphJson as DialogueGraph;

// O(1) lookups by id
const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));
const characterById = new Map((graph.characters ?? []).map((c) => [c.id, c]));

/** The speaker and portrait for a character line. */
function speakerOf(node: DialogueNode) {
  const c = node.data.characterId ? characterById.get(node.data.characterId) : undefined;
  const emotion = (node.data.emotion ?? "").trim().toLowerCase();
  return {
    name: c?.name ?? node.data.name ?? "",
    color: c?.color,
    portrait: node.data.portrait || c?.emotionPortraits[emotion] || c?.portrait || "",
  };
}

// Outgoing edges grouped by source node
const edgesFrom = new Map<string, DialogueEdge[]>();
for (const edge of graph.edges) {
  if (!edgesFrom.has(edge.source)) edgesFrom.set(edge.source, []);
  edgesFrom.get(edge.source)!.push(edge);
}`}</CodeBlock>

              <Label className="mt-6">Step 3 — Find the entry node</Label>
              <CodeBlock>{`function findStartNode(graph: DialogueGraph): DialogueNode {
  const hasIncoming = new Set(graph.edges.map((e) => e.target));
  // Root nodes have no incoming edges
  return graph.nodes.find((n) => !hasIncoming.has(n.id)) ?? graph.nodes[0];
}`}</CodeBlock>

              <Label className="mt-6">Step 4 — Dialogue runner</Label>
              <CodeBlock>{`class DialogueRunner {
  private currentId: string;

  constructor(startNode: DialogueNode) {
    this.currentId = startNode.id;
  }

  get current(): DialogueNode        { return nodeById.get(this.currentId)!; }
  get choices(): DialogueEdge[]      { return edgesFrom.get(this.currentId) ?? []; }
  get isEnded(): boolean {
    const n = this.current;
    return n.type === "action" && n.data.actionType === "end";
  }

  /** Move to the next node. Pass a choiceIndex for branch nodes. */
  advance(choiceIndex = 0): boolean {
    if (this.isEnded) return false;
    const edge = this.choices[choiceIndex];
    if (!edge) return false;
    this.currentId = edge.target;
    return true;
  }
}

// ── Example traversal loop ─────────────────────────────────────
const runner = new DialogueRunner(findStartNode(graph));

while (!runner.isEnded) {
  const node = runner.current;

  if (node.type === "character") {
    const speaker = speakerOf(node);
    console.log(\`\${speaker.name}: \${node.data.dialogue}\`);
    if (node.data.audioFile) playVoiceOver(node.data.audioFile);
    runner.advance();                    // auto-advance (single outgoing edge)

  } else if (node.data.actionType === "branch") {
    runner.choices.forEach((e, i) =>
      console.log(\`  [\${i}] \${e.data.optionText}\`)
    );
    const playerChoice = 0;             // ← replace with real player input
    runner.advance(playerChoice);

  } else if (node.data.actionType === "trigger") {
    // A trigger emits exactly one named event, with an optional payload.
    fireGameEvent(node.data.event!, node.data.params ?? {});
    runner.advance();

  } else if (node.data.actionType === "jump") {
    runner.advance();                    // follows the single outgoing edge
  }
}`}</CodeBlock>

              <Label className="mt-6">Other engines</Label>
              <div className="rounded-xl border border-border/50 bg-card/40 p-4 text-sm text-muted-foreground space-y-2">
                <p>
                  <strong className="text-foreground">Unity (C#)</strong> — use{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    Newtonsoft.Json
                  </code>{" "}
                  or{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    System.Text.Json
                  </code>{" "}
                  to deserialize into equivalent C# classes. The traversal logic
                  maps 1-to-1.
                </p>
                <p>
                  <strong className="text-foreground">Godot (GDScript)</strong>{" "}
                  — use{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    JSON.parse_string()
                  </code>{" "}
                  and store nodes/edges in Dictionary arrays. GDScript&apos;s
                  dynamic typing makes traversal straightforward.
                </p>
                <p>
                  <strong className="text-foreground">
                    Unreal (C++/Blueprints)
                  </strong>{" "}
                  — deserialize with{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    FJsonSerializer
                  </code>{" "}
                  into{" "}
                  <code className="text-[11px] bg-muted/60 px-1 rounded">
                    TMap
                  </code>{" "}
                  structures. Blueprint-callable functions can wrap the runner
                  pattern.
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
                <p className="text-xs font-semibold text-primary mb-2">Tips</p>
                <ul className="text-xs text-muted-foreground space-y-1.5 list-disc list-inside">
                  <li>
                    The{" "}
                    <code className="bg-muted/60 px-1 rounded">position</code>{" "}
                    field on each node is only for the editor canvas — safely
                    ignore it at runtime.
                  </li>
                  <li>
                    <code className="bg-muted/60 px-1 rounded">conditions</code>{" "}
                    and{" "}
                    <code className="bg-muted/60 px-1 rounded">metadata</code>{" "}
                    on edges are reserved for future runtime logic, e.g. only
                    show a branch choice if the player has enough gold.
                  </li>
                  <li>
                    Character{" "}
                    <code className="bg-muted/60 px-1 rounded">attributes</code>{" "}
                    mirror the{" "}
                    <code className="bg-muted/60 px-1 rounded">
                      attributeSchema
                    </code>{" "}
                    — use the schema to know each value&apos;s type before
                    reading it.
                  </li>
                  <li>
                    Files are versioned (
                    <code className="bg-muted/60 px-1 rounded">
                      &quot;version&quot;: &quot;1.5.0&quot;
                    </code>
                    ) so you can handle format migrations as the tool evolves.
                  </li>
                </ul>
              </div>
            </motion.section>
          </motion.div>
          {/* end main content */}
        </div>
        {/* end two-column */}

        <CompareCta
          className="mt-16"
          text="Choosing between Dialogue Forge, Ink, Yarn Spinner, Twine or Arcweave? See an honest side-by-side, with when to pick which."
        />

        {/* Footer */}
        <div className="mt-10 pt-8 border-t border-border/30 text-center">
          <Link
            href={back.href}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            {back.label}
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Sub-components ────────────────────────────────────────── */

function SectionHeading({
  id,
  icon: Icon,
  title,
}: {
  id: string;
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-1">
      <Icon className="w-4 h-4 text-primary/70 shrink-0" />
      <h2 id={id} className="text-base font-semibold">
        {title}
      </h2>
    </div>
  );
}

function NodeCard({
  color,
  icon: Icon,
  title,
  desc,
}: {
  color: "indigo" | "emerald";
  icon: React.ElementType;
  title: string;
  desc: string;
}) {
  const cls =
    color === "indigo"
      ? "bg-indigo-500/10 text-indigo-400"
      : "bg-emerald-500/10 text-emerald-400";
  return (
    <div className="flex gap-3 rounded-xl border border-border/50 bg-card/40 p-4">
      <div
        className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
          cls,
        )}
      >
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <p className="text-xs font-semibold text-foreground mb-0.5">{title}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-border/50 bg-card/40 p-4">
      <Icon className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
      <div>
        <p className="text-xs font-semibold text-foreground mb-0.5">{label}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {children}
        </p>
      </div>
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="font-mono bg-muted/60 border border-border/50 rounded px-1.5 py-0.5 text-[10px] text-foreground/80 mx-0.5">
      {children}
    </kbd>
  );
}

function Label({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2",
        className,
      )}
    >
      {children}
    </p>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="rounded-xl bg-muted/30 border border-border/40 px-4 py-4 text-[11.5px] leading-relaxed text-foreground/80 font-mono overflow-x-auto whitespace-pre">
      {children}
    </pre>
  );
}
