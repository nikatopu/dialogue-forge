<div align="center">

<br />

```
██████╗ ██╗ █████╗ ██╗      ██████╗  ██████╗ ██╗   ██╗███████╗
██╔══██╗██║██╔══██╗██║     ██╔═══██╗██╔════╝ ██║   ██║██╔════╝
██║  ██║██║███████║██║     ██║   ██║██║  ███╗██║   ██║█████╗  
██║  ██║██║██╔══██║██║     ██║   ██║██║   ██║██║   ██║██╔══╝  
██████╔╝██║██║  ██║███████╗╚██████╔╝╚██████╔╝╚██████╔╝███████╗
╚═════╝ ╚═╝╚═╝  ╚═╝╚══════╝ ╚═════╝  ╚═════╝  ╚═════╝ ╚══════╝

        ███████╗ ██████╗ ██████╗  ██████╗ ███████╗            
        ██╔════╝██╔═══██╗██╔══██╗██╔════╝ ██╔════╝            
        █████╗  ██║   ██║██████╔╝██║  ███╗█████╗              
        ██╔══╝  ██║   ██║██╔══██╗██║   ██║██╔══╝              
        ██║     ╚██████╔╝██║  ██║╚██████╔╝███████╗            
        ╚═╝      ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚══════╝            
```

**A free visual editor for branching game dialogue. Write it as a graph, test it in your browser, then play it in Godot, Unity or the web.**

No account, no install, commercial use included on the free plan.

<br />

[![Next.js](https://img.shields.io/badge/Next.js_16-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React Flow](https://img.shields.io/badge/React_Flow_v12-FF0072?style=flat-square)](https://reactflow.dev)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com)
[![Version](https://img.shields.io/github/v/release/nikatopu/dialogue-forge?style=flat-square&color=6366f1)](https://github.com/nikatopu/dialogue-forge/releases)
[![License](https://img.shields.io/badge/license-FSL--1.1--MIT-6366f1?style=flat-square)](./LICENSE.md)

<br />

[**Open the editor**](https://dialogueforge.org/editor) · [**Engine guides**](https://dialogueforge.org/guides) · [**Roadmap**](https://dialogueforge.org/roadmap) · [**How to Use**](https://dialogueforge.org/how-to-use) · [**Compare Tools**](https://dialogueforge.org/compare) · [**Support**](https://dialogueforge.org/support) · [**Report a Bug**](https://github.com/nikatopu/dialogue-forge/issues)

<br />

</div>

<p align="center">
  <img src="./public/landing/editor-2026-12.png" alt="The Dialogue Forge editor: two branching conversations as a node graph, with the inspector open on a character's line" width="100%" style="border-radius: 12px" />
</p>

<br />

---

<br />

## What is Dialogue Forge?

Dialogue Forge is a **visual branching dialogue editor** built for game developers, narrative designers, and interactive fiction writers. Design complex conversation graphs with a drag-and-drop canvas, preview every branch without leaving the editor, and export structured JSON. Free runtimes play that JSON in Godot, Unity and the web; any other engine can read it directly.

No code required to design. No guesswork required to preview. No friction between idea and export.

<br />

---

<br />

## Play It in Your Engine

Export a `.forge.json` and play it with a free, MIT-licensed runtime. Each one plays lines, choices with their conditions, variables, `{interpolation}`, quests and triggers with their timing, and leaves the dialogue box to your game.

| Runtime | For | Install | Guide |
| --- | --- | --- | --- |
| [Dialogue Forge for Godot](https://github.com/nikatopu/dialogue-forge-godot) | Godot 4.3+, GDScript | Copy `addons/dialogue_forge` into your project | [dialogueforge.org/guides/godot](https://dialogueforge.org/guides/godot) |
| [Dialogue Forge for Unity](https://github.com/nikatopu/dialogue-forge-unity) | Unity 2022.3+, C# | Package Manager → Add package from git URL | [dialogueforge.org/guides/unity](https://dialogueforge.org/guides/unity) |
| [`dialogue-forge` on npm](./packages/dialogue-forge) | JavaScript and React 18+ | `npm install dialogue-forge` | [dialogueforge.org/guides/react](https://dialogueforge.org/guides/react) (with a live demo) |

All three follow one [runtime spec](./runtime-spec/README.md) and pass the same shared test cases in [`runtime-spec/cases`](./runtime-spec/cases), so a dialogue plays the same in each. The npm package is the reference runtime and lives in this repository; the engine plugins have their own repositories.

<br />

---

<br />

## Feature Overview

<br />

### Node-Based Visual Editing

Conversations are graphs. Dialogue Forge treats them that way.

| Node          | Purpose                                                    |
| ------------- | ---------------------------------------------------------- |
| **Start**     | Entry points — one per story branch, quest, NPC, or scene  |
| **Character** | A line spoken by a character from the library, with emotion and voice metadata |
| **Branch**    | The player's choices: each outgoing edge is one option. **Add a choice** on a line adds one with two replies |
| **Action**    | Jump links, Trigger events, Set Variable, or End markers   |

Every connection is a potential story path. Every branch is a traversable flow.

<br />

### The Full Editor Toolkit

```
Drag & drop canvas      Auto layout (Ctrl+L)      Live validation
Search nodes (Ctrl+F)   Copy / paste subgraphs    Undo / redo history
Multi-select editing    Import / Export JSON       Context menus
```

<br />

### Character Library

Build your cast once, use it everywhere. Each project keeps a library of characters: name, colour, description, tags, a default portrait plus one per emotion, voice actor and voice notes.

- Pick a line's speaker from the library, or create one inline
- Rename a character once and every line it speaks follows
- Portraits resolve per line: the line's own override, else the emotion portrait, else the default
- Voice-over line IDs and audio file references per line, with an optional "every line needs an ID" rule
- Validation flags deleted, unlinked or duplicate characters and repeated VO line IDs

Older projects convert automatically: every speaker name becomes a library entry.

<br />

### Multi-Entry Narratives

A single project can hold your entire game's dialogue. Each `START` node becomes its own independent flow:

```
┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐
│  START MainStory│   │  START Merchant │   │  START Tutorial │
│  ─────────────  │   │  ─────────────  │   │  ─────────────  │
│  Chapter 1...   │   │  Welcome to...  │   │  Press WASD...  │
└────────┬────────┘   └────────┬────────┘   └────────┬────────┘
         │                     │                     │
        ...                   ...                   ...
```

Each entry runs its own preview flow. All live inside one `.forge.json` file.

<br />

### Quests & Chapters

Track a quest through the whole project, and group your flows into chapters.

- A quest is an ordered list of stages, any of which can complete or fail it
- Set Variable nodes advance a quest or set its stage; choices check it with seven quest conditions
- The Quests panel lists every node and choice that uses a quest
- The **quest map** shows each stage with the nodes that move the quest there and the choices that check it, and flags Advance nodes that could run at any stage
- Chapters group start nodes; pick one in the sidebar to see only its part of the graph
- Preview sets each quest's starting stage and shows its progress as you play

<br />

### Runtime Event System

A Trigger node does exactly one thing: **emit a single named event** to your game engine, then auto-advance.

There is no fixed catalogue to pick from — you name the event, and Dialogue Forge passes it through untouched. Whatever your runtime already listens for is a valid event name.

| Field              | Purpose                                                        |
| ------------------ | -------------------------------------------------------------- |
| **Event Name**     | The identifier your engine handles — `QuestStarted`, `PlayMusic` |
| **Parameters**     | Optional flat `key=value` payload — string values, parsed by your runtime |
| **Execution Mode** | When it fires: Immediate · Before Next · After Next             |

```json
{
  "actionType": "trigger",
  "label": "Unlock Quest",
  "event": "QuestStarted",
  "params": { "questId": "shard_of_dawn" },
  "executionMode": "afterNext"
}
```

Anything that changes project state belongs on a **Set Variable** node instead — triggers only talk outward to your runtime.

<br />

### In-Editor Preview

Test every branch without leaving Dialogue Forge.

- Select any entry point and walk through the entire flow
- See each speaker's portrait, colour and VO line ID
- Traverse all branch choices interactively
- Inspect trigger event names, parameters, and execution timing
- Follow Jump links across the graph
- Switch between branches mid-preview

Ship dialogue you've actually seen play out.

<br />

### Timeline

Read any flow top to bottom, like a script. Every line in order, each choice numbered with its own lines indented under it, conditions shown inline, and loops shown as "continues at" links. Copy it as plain text for a writer, a voice script or a review, or jump from any line back to the canvas.

<br />

---

<br />

## Cloud Workspace

Work locally, sync globally — or stay local forever. Your choice.

```
Without an account          With an account (free)
────────────────────        ──────────────────────────────
✓ Full editor               ✓ Everything local, plus:
✓ Unlimited local files     ✓ Cloud autosave
✓ Import / Export           ✓ Up to 5 cloud projects
✓ All templates             ✓ Access from any device
✓ All themes                ✓ Local → cloud migration
                            ✓ Autosave status indicator
```

Sign in with **Google** or **GitHub**. Guests are never blocked.

<br />

---

<br />

## Production Templates

Start fast with templates built for real game scenarios.

| Template           | Description                                      |
| ------------------ | ------------------------------------------------ |
| NPC Conversation   | Greeting + multi-branch player responses         |
| Quest Giver        | Accept / decline with follow-up flows            |
| Merchant           | Shop greeting, haggle, and farewell paths        |
| Combat Encounter   | Pre-battle dialogue with outcome branches        |
| Companion Dialogue | Relationship tier system with emotional paths    |
| Tutorial Sequence  | Step-by-step guided onboarding flow              |
| Cutscene           | Cinematic narrative with timed triggers          |
| Multi-Entry RPG    | Full project starter with multiple story threads |
| Quest Chain        | One quest across three chapters, two endings     |

**Insert mode** — append a template into your existing graph without losing any work. IDs are remapped automatically, and the template uses any variable you already have with the same name.

**Replace mode** — load a template as a fresh workspace.

<br />

---

<br />

## Themes

Six dark variants. One accent color per theme, applied across every panel, node, badge, and graph element.

```
  ● Default    —  Indigo    #6366f1
  ● Ocean      —  Cyan      #06b6d4
  ● Forest     —  Green     #16a34a
  ● Midnight   —  Violet    #7c3aed
  ● Rose       —  Pink      #f43f5e
  ● Cyber      —  Lime      #84cc16
```

Preferences persist across sessions and sync to cloud accounts.

<br />

---

<br />

## Mobile & Tablet

Dialogue Forge is fully responsive and touch-first.

- Pinch to zoom the canvas
- Bottom sheets for node creation and inspection
- Floating action buttons
- Full preview on mobile
- Tablet layout with adaptive panels

Design dialogue on the train. Finish it at your desk.

<br />

---

<br />

## Tech Stack

```
Framework      Next.js 16         App Router, server + client components
Language       TypeScript 5       Strict, end-to-end typed
Styling        Tailwind CSS v4    CSS-first, no config file
Components     shadcn/ui          Radix primitives + custom design system
Graph Engine   React Flow v12     Nodes, edges, handles, minimap
State          Zustand            Persist middleware, per-slice stores
Animation      Framer Motion      Panel transitions, presence animations
Validation     Zod                Runtime schema validation
Icons          Lucide             Consistent icon set
Auth / DB      Supabase           Auth, Postgres, realtime, storage
Analytics      PostHog (EU)       Cookieless activation funnel, DNT-aware
```

<br />

---

<br />

## Getting Started

**1. Install and run**

```bash
git clone https://github.com/nikatopu/dialogue-forge.git
cd dialogue-forge
npm install
npm run dev
```

**2. Open the app**

```
http://localhost:3000            Landing page
http://localhost:3000/editor     The editor
http://localhost:3000/dev/analytics   Event capture view (dev only)
```

Returning users can skip the landing page entirely via **Settings → General → Skip the landing page**; `/?stay=1` reaches it again either way.

**3. Pick a template or start blank**

Load one of the built-in templates from the toolbar to hit the ground running, or start with an empty canvas.

**4. Check the export schema**

```bash
npm run check:schema
```

Validates the `.forge.json` JSON Schema in `public/schema/` against the export of every template and the demo, and against the sample files already published. It also checks that the schema rejects broken exports, and that there's a schema for the current graph format. Run it after changing the export format, a template or a schema.

**5. Check the runtimes**

```bash
npm run check:runtime
```

Checks that the generated parts of `runtime-spec/` (the condition, interpolation and operation tables, and the demo fixture) still match the editor's own code, then runs every shared case on `packages/dialogue-forge`. Run it after changing how the editor evaluates conditions, fills in `{variables}` or applies Set Variable, and after changing the runtime spec or the npm package. To refresh the generated files after a deliberate change: `npx tsx scripts/build-runtime-cases.ts`. The Godot and Unity repositories keep a copy of `runtime-spec/cases` and run it in their own CI.

<br />

---

<br />

## Cloud Setup (Optional)

The editor works fully offline without any credentials. To enable cloud sync:

**1. Copy the environment template**

```bash
cp .env.local.example .env.local
```

**2. Add your Supabase credentials**

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

**3. Run the database schema**

```
lib/supabase/schema.sql
```

**4. Enable OAuth providers in Supabase**

- Authentication → Providers → Google
- Authentication → Providers → GitHub

<br />

---

<br />

## Keyboard Shortcuts

| Shortcut       | Action           |
| -------------- | ---------------- |
| `Ctrl + Z`     | Undo             |
| `Ctrl + Y`     | Redo             |
| `Ctrl + D`     | Duplicate node   |
| `Ctrl + C`     | Copy node        |
| `Ctrl + V`     | Paste node       |
| `Ctrl + F`     | Search nodes     |
| `Ctrl + L`     | Auto layout      |
| `Ctrl + S`     | Export JSON      |
| `Del`          | Delete selected  |
| `Esc`          | Deselect / close |
| `Space + Drag` | Pan canvas       |
| `Shift`        | Multi-select     |

<br />

---

<br />

## Project Structure

```
dialogue-forge/
├── app/
│   ├── page.tsx              # Marketing landing page
│   ├── editor/               # The editor itself
│   ├── projects/             # Cloud project dashboard
│   ├── dev/analytics/        # Event capture view (development only)
│   ├── roadmap/              # Public roadmap
│   ├── how-to-use/           # Documentation
│   ├── compare/              # Compare 16 dialogue tools (data: lib/compare/tools.ts)
│   ├── guides/               # Engine guides: Godot, Unity, web and React (with a live demo)
│   ├── auth/                 # Auth callback
│   ├── pricing/              # Plans and prices (Pro and Premium: coming soon)
│   ├── privacy/              # Privacy policy
│   ├── refund-policy/        # Refund policy
│   ├── terms/                # Terms of service
│   ├── sitemap.ts            # sitemap.xml: every public page
│   └── robots.ts             # Host-aware robots.txt (production only is indexable)
│
├── components/
│   ├── nodes/                # Character, Action, Start node UIs
│   ├── layout/               # TopBar, Sidebar, EditorLayout
│   ├── settings/             # SettingsPanel (fullscreen)
│   ├── auth/                 # SignInModal
│   ├── dashboard/            # ProjectCard, DashboardPage
│   ├── modals/               # ConfirmModal, TemplateActionModal
│   └── preview/              # In-editor preview player
│
├── store/
│   ├── useGraphStore.ts      # Nodes, edges, undo/redo
│   ├── useEditorStore.ts     # UI state, theme, project ID
│   └── useProjectStore.ts    # Cloud projects, auth user
│
├── packages/
│   └── dialogue-forge/       # The npm runtime and React player (MIT), the reference runtime
│
├── runtime-spec/             # Runtime spec and shared test cases (MIT)
│
└── lib/
    ├── analytics.ts          # Typed activation-funnel wrapper (track)
    ├── analytics/            # Identity, attribution, transport, dev capture
    ├── supabase/             # Client, server, schema, types
    ├── templates.ts          # Built-in template definitions
    ├── quests.ts             # Quest stages, operators and where-used
    ├── questMap.ts           # Per-stage quest map analysis
    ├── timeline.ts           # Script-order walk of one flow
    ├── exportGraph.ts        # Serialization + JSON download
    ├── roadmap.ts            # Roadmap data
    ├── seo.ts                # Per-page metadata, canonical URLs, JSON-LD
    └── applyTheme.ts         # DOM theme application
```

<br />

---

<br />

## Local Storage

Dialogue Forge autosaves to the browser on every change.

```
dialogue-forge-graph          →  All nodes, edges and the character library
dialogue-forge-variables      →  The project's variables
dialogue-forge-ui             →  Theme, sidebar state, project name
dialogue-forge-launch-mode    →  Whether / opens the landing page or the editor
dialogue-forge-aid            →  Random anonymous analytics ID
dialogue-forge-attribution    →  First-touch UTM parameters
dialogue-forge-visits         →  Visit timestamps behind return_visit
dialogue-forge-analytics-*    →  Which funnel milestones have fired
```

Portraits uploaded to a local project are kept in the browser's IndexedDB (`dialogue-forge-assets`), since localStorage can't hold images; saving a `.forge.json` embeds them. Cloud projects store portraits in Supabase Storage.

Closing and reopening the browser restores your last session exactly. Use `Ctrl + S` to export a portable `.forge.json` backup.

<br />

---

<br />

## Product Analytics

Dialogue Forge tracks a single **activation funnel** — how far a new visitor gets, from landing on the site to exporting a file they can use. It is deliberately small: eight events, no page-by-page tracking, and nothing that could carry a person's writing.

### How it works

[PostHog](https://posthog.com) (EU-hosted) is the sink, wrapped by a typed façade at [`lib/analytics.ts`](lib/analytics.ts). Product code only ever calls `track()`:

```ts
import { track } from "@/lib/analytics";

track("export_clicked", { engine: "json", trigger: "menu", node_count: 12 });
```

Event names come from the `AnalyticsEventName` union and props are typed per event, so an unknown event name or a misspelled prop is a compile error rather than a silent gap in a dashboard.

Events tracked before PostHog has finished loading (the landing page and editor both fire on mount) are held in memory and sent with their original timestamps once it has. The PostHog dashboards built on these events are created by [`scripts/posthog-dashboards.mjs`](scripts/posthog-dashboards.mjs).

This runs **alongside** the older consent-gated Google Analytics / Clarity setup in [`lib/analytics/analyticsService.ts`](lib/analytics/analyticsService.ts), which still owns its own broader event catalogue. The two are independent; new funnel work belongs in `lib/analytics.ts`.

### Privacy properties

| Property | How it is enforced |
| --- | --- |
| **Cookieless** | PostHog runs with `persistence: "localStorage"`. Nothing is written to `document.cookie`, so the cookie banner does not gate it. |
| **Do-Not-Track honoured** | DNT and Global Privacy Control are both checked before the SDK is imported. If either is set, the script is never downloaded. |
| **Production only** | The transport requires `NEXT_PUBLIC_ANALYTICS_KEY` **and** a production build. Set `NEXT_PUBLIC_ANALYTICS_DEBUG=1` to override locally. |
| **No PII** | Props are typed as counts and fixed enums, then sanitised again at runtime: keys matching `email`, `name`, `dialogue`, `text`, `content`, … are dropped, as are non-primitives and strings over 64 characters. The single piece of typed text is `export_clicked.other_engine`, an engine name the user chooses to give; it is disclosed on the privacy page. |
| **No IP, no geo** | `$ip` is nulled in a `before_send` hook and sits in the `property_denylist`. The same hook sets `$geoip_disable: true`, because PostHog otherwise geolocates from the request's IP. |
| **No autocapture** | Autocapture, session recording, surveys and automatic pageviews are all off — autocapture in particular would collect the text of clicked elements, which here is the user's dialogue. |
| **Anonymous identity** | A random UUID in `localStorage` (`dialogue-forge-aid`). No `identify()` call is ever made, so the profile is never linked to an account. |

### The eight events

| Event | Fires when | Where | Props |
| --- | --- | --- | --- |
| `landing_view` | The marketing page at `/` mounts. | [`LandingPage/useLandingTracking.ts`](components/organisms/LandingPage/useLandingTracking.ts) | `referrer_host?` — host of the referring site, omitted for direct traffic<br />`skipped_to_editor` — whether this visitor is being redirected straight to `/editor` |
| `demo_loaded` | The editor is reached for the first time in a session, from `/editor` or a cloud project. Once per session. | [`EditorLayout/useActivationTracking.ts`](components/organisms/EditorLayout/useActivationTracking.ts) | `surface` — `"local"` or `"cloud"`<br />`node_count` — nodes already on the canvas |
| `project_created` | A new, non-demo graph is started. Loading the demo project never fires it. | Cloud: [`store/useProjectStore.ts`](store/useProjectStore.ts) · Import: [`TopBar/useTopBarActions.ts`](components/organisms/TopBar/useTopBarActions.ts) · Local: [`lib/analytics/funnel.ts`](lib/analytics/funnel.ts) | `source` — `"cloud"`, `"local"` or `"import"` |
| `first_node_added` | The visitor's very first node, on any project. Once per visitor, ever. | [`lib/analytics/funnel.ts`](lib/analytics/funnel.ts), called from the canvas drop handler and the mobile node sheet | `node_type` — `"character"`, `"action"` or `"start"` |
| `first_branch_created` | A Branch action node **the visitor built** first has **two or more** outgoing edges. Derived from the graph, so a drag, a paste or an undo all count; branches already on the canvas when the editor opens, or loaded with the demo, a template, an import or a cloud project, don't. Once per visitor, ever. | [`EditorLayout/useActivationTracking.ts`](components/organisms/EditorLayout/useActivationTracking.ts) via `qualifyingBranches()` | `outgoing_edges` — choices on the branch when it qualified<br />`via` — what built it: `"manual"`, `"add_choice"` (Add a choice on a line), `"add_option"` (Add option on a Branch) or `"connect_menu"` (a connection dropped on empty canvas) |
| `preview_run` | The in-editor preview is opened. | [`TopBar`](components/organisms/TopBar/index.tsx) and [`MobileToolbar`](components/organisms/MobileToolbar/index.tsx) | `surface` — `"toolbar"` or `"mobile"`<br />`node_count`<br />`branches`, `other_choice_points` — see `export_clicked` |
| `export_clicked` | A save or JSON export is triggered. | [`TopBar/useTopBarActions.ts`](components/organisms/TopBar/useTopBarActions.ts) | `engine` — the target picked in the engine popup: `"unity"`, `"godot"`, `"unreal"`, `"gamemaker"`, `"renpy"`, `"rpgmaker"`, `"defold"`, `"web"`, `"custom"` or `"other"` (before v1.4.5, `"other"` covered everything past Unreal)<br />`other_engine?` — only with `"other"`: the engine name typed in the popup's optional box, cleaned by `cleanOtherEngine()` (40 characters at most; dropped if it looks like an email, link or phone number)<br />`trigger` — `"menu"` or `"toolbar_save"`<br />`node_count`<br />`branches` — Branch nodes with two or more outgoing edges<br />`other_choice_points` — other nodes with two or more outgoing edges (Preview offers those as choices too, but they don't count as a branch) |
| `return_visit` | A page load starts a new session (30+ minutes since the last activity) for a visitor who has been here before. | [`lib/analytics.ts`](lib/analytics.ts) → `initAnalytics()` | `days_since_last` — whole days since the previous session<br />`visit_count` — 2 on the first return |

### Attribution

On the first visit that carries them, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` and the referring **host** are frozen into `localStorage` and attached to the anonymous profile with `$set_once`. Later visits never overwrite them, so a funnel answers "which campaign produced activated users", not "which link did they click most recently". Nothing else in the query string is read.

### Verifying it locally

Every `track()` call is recorded in the browser regardless of whether a transport is live, and rendered at **`/dev/analytics`** (development builds only; the route 404s in production).

```bash
npm run dev
# open http://localhost:3000/dev/analytics
```

The page shows transport status, the anonymous ID, stored attribution, a checklist of all eight events with instructions for triggering each, and a live log of everything captured. **Reset funnel state** clears the milestones, visit history and anonymous ID so the whole funnel can be walked again from scratch.

To exercise attribution, open the landing page as `/?utm_source=test&utm_campaign=demo` in a fresh browser profile.

### Configuration

```bash
NEXT_PUBLIC_ANALYTICS_KEY=phc_...              # required; unset means nothing loads
NEXT_PUBLIC_ANALYTICS_HOST=https://eu.i.posthog.com   # optional, defaults to PostHog EU
NEXT_PUBLIC_ANALYTICS_DEBUG=1                  # optional, loads the SDK outside production
```

<br />

---

<br />

## Variables & Conditions

### Variable Types

Declare variables in the Variables panel to represent gameplay state that your dialogue can read and react to.

| Type      | Description                        | Example Default         |
| --------- | ---------------------------------- | ----------------------- |
| `number`  | Integer value                      | `42`                    |
| `float`   | Decimal number                     | `3.14`                  |
| `boolean` | True/false flag                    | `true`                  |
| `string`  | Text value                         | `"Hero"`                |
| `list`    | Array of strings                   | `["sword", "shield"]`   |
| `object`  | Key-value pairs                    | `{"level": 5}`          |

<br />

### Dialogue Interpolation

Reference variables directly in Character node dialogue using `{variableName}` syntax:

- `{playerName}` — inserts the value of the `playerName` variable
- `{stats.level}` — traverses into an object variable's `level` property
- `{inventory.length}` — shows the number of items in a list variable

Tokens are replaced at preview/runtime — the stored dialogue text stays raw.
Type `{` in the dialogue editor to trigger autocomplete, or use the **Insert Variable** button.

<br />

### Conditions

Attach conditions to edges to gate which paths are available. An edge is traversable only when all conditions evaluate to `true`.

**Number & Float**

| Operator                          | Description                            |
| --------------------------------- | -------------------------------------- |
| `equals` / `notEquals`            | Exact match or mismatch                |
| `greaterThan` / `lessThan`        | Exclusive comparison                   |
| `greaterThanOrEqual` / `lessThanOrEqual` | Inclusive comparison            |
| `between` / `notBetween`          | Inclusive range check                  |

**Boolean**

| Operator  | Description          |
| --------- | -------------------- |
| `isTrue`  | Variable is true     |
| `isFalse` | Variable is false    |

**String**

| Operator                     | Description             |
| ---------------------------- | ----------------------- |
| `equals` / `notEquals`       | Case-sensitive match    |
| `contains` / `notContains`   | Substring presence      |
| `startsWith` / `endsWith`    | Prefix or suffix        |
| `isEmpty` / `isNotEmpty`     | Blank string check      |

**List**

| Operator                         | Description                              |
| -------------------------------- | ---------------------------------------- |
| `listContains`                   | List includes a specific string value    |
| `listIsEmpty` / `listIsNotEmpty` | Zero-length check on the list            |

**Object**

| Operator         | Description                         |
| ---------------- | ----------------------------------- |
| `hasProperty`    | Object has a given key              |
| `hasNoProperty`  | Object does not have a given key    |

**Quest**

| Operator                | Description                                            |
| ----------------------- | ------------------------------------------------------ |
| `questAtStage`          | The quest's current stage is this one                  |
| `questReachedStage`     | This stage or any stage after it                       |
| `questNotReachedStage`  | Not started, or at a stage before this one             |
| `questNotStarted`       | The quest hasn't started                               |
| `questActive`           | Started and not ended                                  |
| `questSucceeded`        | At a stage that completes the quest                    |
| `questFailed`           | At a stage that fails the quest                        |

<br />

---

<br />

## Roadmap

Dialogue Forge is growing into a full **narrative workflow platform**.

```
v1.4  Gameplay State System    Variables, conditions, conditional branches
v1.5  Narrative Database       Character library, portraits, voice metadata
v1.6  Quest & Scene Systems    Quest graphs, timeline view, story chapters
v1.7  Runtime Ecosystem        Godot and Unity plugins, React player
v1.8  Collaboration            Shared projects, comments, review mode
v1.9  Analytics & QA           Path analysis, validation reports, heatmaps
v2.0  Write It Your Way        Script view, Twine/ink/Yarn import, localization, VO export
```

Full details at [dialogueforge.org/roadmap](https://dialogueforge.org/roadmap)

<br />

---

<br />

## License

Dialogue Forge is source-available under the [Functional Source License, Version 1.1, MIT Future License](./LICENSE.md) (FSL-1.1-MIT).

- **You can** use, copy, modify and share the code for any purpose except a competing use. That includes your own internal use, teaching and research.
- **You can't** offer it to others as a commercial product or service that substitutes for Dialogue Forge or does substantially the same thing.
- **Two years after each release**, that version also becomes available under the MIT License.
- **Your work stays yours.** The license covers the editor's code, not the dialogue you write or the JSON you export. The `.forge.json` format is free to use in any project or runtime.
- **The name and logo** aren't covered by the license.
- **The runtimes are MIT now.** [`packages/dialogue-forge`](./packages/dialogue-forge) and [`runtime-spec`](./runtime-spec) carry their own MIT licence, like the [Godot](https://github.com/nikatopu/dialogue-forge-godot) and [Unity](https://github.com/nikatopu/dialogue-forge-unity) plugins, so you can ship them in any game.

This is a summary; [LICENSE.md](./LICENSE.md) is the license.

<br />

---

<br />

<div align="center">

Built with Next.js, TypeScript, React Flow, Supabase, and a lot of graph logic.

**If Dialogue Forge saves you time, a star on GitHub means a lot.**

[**Star on GitHub**](https://github.com/nikatopu/dialogue-forge) · [**Report an Issue**](https://github.com/nikatopu/dialogue-forge/issues) · [**nikatopu@gmail.com**](mailto:nikatopu@gmail.com)

<br />

</div>
