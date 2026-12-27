/** One grouped bullet list inside a release's detail body, e.g. "Light mode" → its bullets. */
export interface ChangelogSection {
  heading: string;
  items: string[];
}

/** A shipped release, rendered as a blog-style card on the roadmap page. */
export interface ChangelogRelease {
  version: string;
  /** The tag immediately before this one, for a "Full changelog: vX...vY" compare link. */
  previousVersion?: string;
  title: string;
  /** Short human date, e.g. "Aug 4, 2026". */
  date: string;
  summary: string;
  sections: ChangelogSection[];
}

/** Every shipped release, newest first. Mirrors the GitHub release notes. */
export const CHANGELOG: ChangelogRelease[] = [
  {
    version: "v1.7.0",
    previousVersion: "v1.6.5",
    title: "Runtime Ecosystem",
    date: "Dec 25, 2026",
    summary:
      "Your dialogue now plays in your engine. Free, MIT-licensed runtimes for Godot 4, Unity and JavaScript and React play an export as you wrote it: lines, choices with their conditions, variables, quests and triggers. All three follow one runtime spec and pass the same shared test cases. Adding a first choice is quicker too, and the editor responds faster in big projects.",
    sections: [
      {
        heading: "Play it in your engine",
        items: [
          "Dialogue Forge for Godot: a GDScript addon for Godot 4.3 and later. A DialogueForgeRunner node plays a .forge.json and emits signals for lines, choices, triggers, variables and quests",
          "Dialogue Forge for Unity: a Package Manager package for Unity 2022.3 and later, with a Dialogue Forge Player component and a plain C# runner that raise C# events",
          "dialogue-forge on npm: a runner for JavaScript with no dependencies, plus a useDialogue hook and a ready-made player for React",
          "Each one handles choices whose conditions fail (listed, so you can show them locked), trigger timing, {variable} text, jumps, several Start nodes, and saving and loading the dialogue's state with your game",
          "None of them draws a dialogue box: your game shows the line and the choices however it likes. The Godot and Unity sample scenes play the demo project",
          "New engine guides at /guides, with the code for Godot, Unity and React, and a live player on the React guide that can play your own export without uploading it",
        ],
      },
      {
        heading: "One set of rules",
        items: [
          "A written runtime spec says exactly how a graph plays: which edges are choices, what happens when every choice is locked, when a trigger fires, and how values compare",
          "367 shared test cases, some generated from the editor's own code, so the editor and the runtimes can't quietly disagree. All three runtimes run them in their CI",
          "The runtimes and the spec are MIT, so you can ship and change them in any game. The editor stays FSL-1.1-MIT",
        ],
      },
      {
        heading: "Export format",
        items: [
          "A JSON Schema for the export format (1.6.0), published at dialogueforge.org/schema, with how to use it in VS Code in How to use",
          "How to use's runtime section now points to the runtimes, replacing the old copy-paste runner, which ignored conditions",
        ],
      },
      {
        heading: "Your first choice",
        items: [
          "Branch is in the desktop node list",
          "Add a choice on a line or a Start node makes it a choice point with two replies in one step, and Add option adds a reply to a Branch. Both are in the inspector and the right-click menu, and undo in one step",
          "Dropping a connection on empty canvas opens a menu to add the next node, already connected",
        ],
      },
      {
        heading: "A faster editor",
        items: [
          "Selecting a node and typing respond faster in big projects: edges and panels no longer redraw on every change. With 300 nodes, selecting a node takes about a third less time",
        ],
      },
      {
        heading: "Site",
        items: [
          "The home page shows the real editor, a Runs in your engine section with GDScript and C#, and who makes Dialogue Forge, with the source and licence",
          "An Engines link in the top bar, the YouTube channel in the footer, and GitHub Discussions for questions and showing what you made, linked from Support",
          "The compare page and the answers for Godot and Unity users now cover the runtimes",
        ],
      },
    ],
  },
  {
    version: "v1.6.5",
    previousVersion: "v1.6.4",
    title: "Lines You Can Click",
    date: "Dec 28, 2026",
    summary:
      "The lines between nodes now do what you'd expect. Click one to open it in the inspector, or double-click anywhere along it to type its choice text. Before, only a small label in the middle of the line responded, and on a line without text that label was invisible.",
    sections: [
      {
        heading: "Connections",
        items: [
          "Clicking a line between two nodes opens it in the inspector, where you set its choice text and conditions. Before, the line lit up but nothing opened",
          "Double-click anywhere along a line to type its choice text right on the canvas. Enter saves, Escape cancels",
          "Hover a line without text and a “+ Add choice text” tag appears in its middle. One click on it starts typing",
          "Lines are a little easier to hit: a click just beside one still counts",
          "Clicking a selected line again keeps it selected instead of deselecting it, so a double-click no longer selects and deselects it at once. Click the canvas, click a node or press Escape to let go of it",
          "A line stays highlighted while you hover its label or have it open in the inspector",
        ],
      },
    ],
  },
  {
    version: "v1.6.4",
    previousVersion: "v1.6.3",
    title: "Runs Without a Backend",
    date: "Dec 24, 2026",
    summary:
      "Your own copy of Dialogue Forge runs without any cloud setup, as the README promises, and the site no longer records where you click. The compare page is rebuilt: 16 tools, checked again, with search and comparisons you pick yourself.",
    sections: [
      {
        heading: "Running your own copy",
        items: [
          "A copy run without Supabase keys (a fresh clone with no .env.local) opens the editor in local mode instead of crashing. Thanks to TheProletarian for the report and the fix (issue #1)",
          "Sign in on such a copy explains that cloud projects need the Supabase keys, instead of failing silently",
        ],
      },
      {
        heading: "Privacy",
        items: [
          "Analytics no longer records where you click or move the mouse (PostHog heatmaps)",
        ],
      },
      {
        heading: "Compare tools",
        items: [
          "The compare page is rebuilt. It opens with a short table of the four differences that decide most choices, then compares 16 tools in depth: Twine, Ink, Yarn Spinner, Arcweave, articy:draft X, ChatMapper, StoryFlow, Dialogic, Dialogue Manager, Dialogue System for Unity, Ren'Py, Loreline, NarrativeFlow, Arrow and Dialogue Designer",
          "Every fact was checked again on each tool's own site on Dec 24, with sources listed",
          "Search the tools, filter by kind, free commercial use or running in a browser, and tick up to four to see them side by side. The link to a comparison can be shared",
          "Who should pick which tool, where Dialogue Forge is the weaker choice, and answers for Godot, Unity and Arcweave users",
          "The comparison is also available as data at /compare/data.json",
          "A Compare link in the top bar, and a short pointer to the comparison on the home, pricing, guide and support pages",
        ],
      },
    ],
  },
  {
    version: "v1.6.3",
    previousVersion: "v1.6.2",
    title: "Safer Drafts, Lighter Site",
    date: "Dec 24, 2026",
    summary:
      "Your local draft is safe when you open a cloud project, a project that's too big to save now tells you so, and the site does far less work for every visit. A full test pass also fixed selection, redo, the demo's jump and a set of phone and accessibility issues. Godot and Unity plugins move up to be the next release.",
    sections: [
      {
        heading: "Your local draft stays put",
        items: [
          "Opening a cloud project no longer replaces your local draft. Leave the project and the draft is back, exactly as you left it, name and variables included",
          "Leaving a cloud project before it has finished loading can't load it into your draft any more",
          "Signed out, Projects now lists your local draft instead of only counting it",
        ],
      },
      {
        heading: "Saving",
        items: [
          "A cloud project too large to save (over 5 MB) now says so, with its size, instead of “Autosave failed. Check your connection”",
          "Ctrl+S (Cmd+S on Mac) now saves, as the tooltip always said, instead of opening the browser's Save Page dialog",
        ],
      },
      {
        heading: "Editor",
        items: [
          "Delete and Copy act on the node shown in the inspector, also after you pick one from search, the quest map or the issues list. Escape clears the selection",
          "Cmd+Shift+Z redoes on Mac instead of undoing a second time, and Ctrl+Shift+Z redoes on Windows and Linux",
          "The demo's “Loop: Back to Start” jump loops again instead of ending the conversation. Older files that stored a jump the old way get their link back when opened",
          "A condition with no variable picked is flagged, instead of silently locking the choice in Preview",
          "Jump To shows the start of each line, so three “Hero” lines can be told apart, and no longer offers Start nodes, which can't be jumped to",
          "Clear workspace also resets the project name, and Settings now lists everything it deletes",
          "The action type list says “Set Variable”, as the canvas does",
          "The What's New popup no longer shows on your very first visit, and Escape closes it",
        ],
      },
      {
        heading: "On your phone",
        items: [
          "The editor opens with the sidebar closed, so you see the canvas first",
          "The Inspector, Characters and Quests sheets sit at the bottom at full width again, instead of a narrow card with the last field cut off",
          "Projects has a back arrow to the editor",
        ],
      },
      {
        heading: "Accessibility",
        items: [
          "Footer text now meets the WCAG contrast minimum, and its dots no longer dangle when the links wrap",
          "The home page has a Skip to content link, and focus moves into the trailer player when you press play",
          "The What's New popup takes keyboard focus when it opens",
        ],
      },
      {
        heading: "A lighter site",
        items: [
          "Public pages, robots.txt and the sitemap are served straight from the cache, and the sign-in check only runs on the editor and project pages when you're signed in, never for link prefetches",
          "SEO-tool crawlers that bring no visitors are asked to stay away; search engines and AI assistants are still welcome",
          "Opening a project link while signed out no longer asks the database for it",
          "Links to the editor show a preview picture on Discord, X and Reddit, and the 404 page's title no longer says “Dialogue Forge” twice",
          "Basic security headers on every page, and /favicon.ico serves the site icon instead of a 404",
        ],
      },
      {
        heading: "Roadmap",
        items: [
          "Runtime Ecosystem is now v1.7, the next release: Godot and Unity plugins that play your export, and a React player for the web",
          "Collaboration Workspace moves to v1.8",
        ],
      },
    ],
  },
  {
    version: "v1.6.2",
    previousVersion: "v1.6.1",
    title: "Source Available",
    date: "Dec 16, 2026",
    summary:
      "Dialogue Forge's source code now has a clear license. Anyone can read, run and change it for anything except a competing commercial product, and every version becomes MIT-licensed two years after it ships. Nothing changes for your projects: your dialogue and your exports were always yours.",
    sections: [
      {
        heading: "License",
        items: [
          "The code on GitHub is now under the Functional Source License (FSL-1.1-MIT). The README's old MIT badge never had a license file behind it",
          "You can use, copy, change and share it for any purpose except offering it as a commercial product or service that competes with Dialogue Forge. Your studio's own internal use, teaching and research are all fine",
          "Each version also becomes available under the MIT License two years after its release",
          "Your dialogue, your projects and the JSON you export stay yours, and the .forge.json format stays free to use in any project or runtime",
        ],
      },
      {
        heading: "Terms of Service",
        items: [
          "The Intellectual property section now describes the license. The Dialogue Forge name and logo stay reserved",
          "Removed the rule against looking at the source code, now that it's public",
        ],
      },
    ],
  },
  {
    version: "v1.6.1",
    previousVersion: "v1.6.0",
    title: "Easier to Find, Easier to Compare",
    date: "Dec 12, 2026",
    summary:
      "Dialogue Forge is easier to find and easier to weigh up. A new page compares it side by side with Twine, Ink, Yarn Spinner and Arcweave, the home page answers the questions people ask before they start, and search engines can now see every page on its own.",
    sections: [
      {
        heading: "Compare tools",
        items: [
          "A new Compare page: Dialogue Forge, Twine, Ink, Yarn Spinner and Arcweave side by side, covering how you write, price, commercial use, engines and what you get, with when to pick each",
          "It says where Dialogue Forge is the weaker choice too, and links each tool's own site as the source",
        ],
      },
      {
        heading: "Answers up front",
        items: [
          "The home page answers the common questions: is it free, can I use it commercially, do I need an account, which engines, where my projects are stored, and whether a team can share a project",
          "Every answer on the Support page can now be read by search engines and AI assistants, not just the questions",
          "The footer links to How to use, Compare tools and the Roadmap from every page",
        ],
      },
      {
        heading: "Fixes",
        items: [
          "Fixed every page telling search engines it was a copy of the home page, which could keep the guide, pricing, roadmap and support pages out of search results",
          "Page titles no longer repeat “Dialogue Forge” twice",
          "Added a sitemap, so search engines find every public page",
          "Link previews now show each page's own title and address instead of the home page's",
        ],
      },
    ],
  },
  {
    version: "v1.6.0",
    previousVersion: "v1.5.0",
    title: "Quests & Chapters",
    date: "Dec 10, 2026",
    summary:
      "Track quests from start to finish and organise your story into chapters. Quests move through stages you define, choices can check how far a quest has got, a quest map shows what moves each stage, and a new Timeline reads any flow top to bottom like a script. There's also a Pricing page for the paid plans that are coming soon.",
    sections: [
      {
        heading: "Quests",
        items: [
          "A Quests panel (Quests on mobile) for each project: create a quest, list its stages in story order, and mark the stages that complete or fail it",
          "Set Variable nodes advance a quest to its next stage or set it to a given stage",
          "Choices check a quest with seven conditions: at a stage, reached a stage, not reached it, not started, in progress, completed and failed",
          "The panel lists every node and choice that uses a quest. Click one to jump to it",
        ],
      },
      {
        heading: "Quest map",
        items: [
          "One view per quest: each stage, the nodes that move the quest there, and the choices that check it",
          "Advance nodes that could run at any stage are flagged, with a hint on how to tie them to one",
          "Click anything on the map to select it on the canvas",
        ],
      },
      {
        heading: "Chapters",
        items: [
          "A Chapters section in the sidebar: add, rename, describe, reorder and delete chapters",
          "Each Start node picks a chapter, and shows it on the canvas",
          "Pick a chapter to see only its part of the graph. Nothing is hidden for good: Show all brings everything back",
        ],
      },
      {
        heading: "Timeline",
        items: [
          "Read any flow top to bottom, like a script: lines in order, choices numbered with their conditions, and the lines after each choice indented under it",
          "Loops and repeated lines show as a link back to where they first appear",
          "Copy a flow as plain text, or jump from any line to the canvas",
          "Open it from More options, the Timeline button on phones, or Read as a script on a Start node",
        ],
      },
      {
        heading: "Preview & checks",
        items: [
          "Preview asks for each quest's starting stage, shows progress in the state panel and follows quest changes as you play",
          "The validation bar flags quests with no stages or no ending, quests that can never end, stages nothing reaches, links to deleted quests or stages, and empty chapters",
        ],
      },
      {
        heading: "Templates, export & older projects",
        items: [
          "New Quest Chain template: one quest across three chapters, with a good and a bad ending",
          "Templates now bring their quests and chapters along, whether you insert or replace",
          "Exports gain quests and chapters arrays, documented in the How to Use guide",
          "Projects made before v1.6 open unchanged, with no quests or chapters",
        ],
      },
      {
        heading: "Plans & policies",
        items: [
          "A Pricing page. Free keeps the whole editor; Pro and Premium are coming soon at the prices shown, and Notify me emails you when they open",
          "Settings → Account shows your plan",
          "A new Refund Policy (a full refund within 14 days of any payment), plus updated Terms of Service and Privacy Policy ahead of paid plans",
        ],
      },
      {
        heading: "Fixes",
        items: [
          "Preview now checks every condition type. Before, choices with true/false, range, list or object conditions could stay locked",
          "Start nodes in templates now show their names instead of Unnamed",
          "Inserting a template into a project that already has a variable with the same name now uses that variable. Before, the template's nodes pointed at one that didn't exist",
          "Icon buttons in the top bar now have names for screen readers",
        ],
      },
    ],
  },
  {
    version: "v1.5.0",
    previousVersion: "v1.4.5",
    title: "Character Library",
    date: "Dec 7, 2026",
    summary:
      "Build your cast once and use it everywhere. Each project now has a character library with portraits per emotion and voice-over details, every line picks its speaker from it, and new checks keep names and VO line IDs consistent.",
    sections: [
      {
        heading: "Character library",
        items: [
          "A Characters panel (Cast on mobile) for each project: name, colour, description, tags and voice notes for every character",
          "Search by name, tag or description. Deleting asks first and tells you how many lines it affects, and every change can be undone",
        ],
      },
      {
        heading: "Pick who speaks",
        items: [
          "Character nodes pick their speaker from the library, or create a new character without leaving the inspector",
          "Rename a character once and every line it speaks follows",
        ],
      },
      {
        heading: "Portraits",
        items: [
          "A default portrait per character, plus one per emotion. A single line can still use its own",
          "Upload an image (resized to 512 px) or paste a link. Cloud projects store uploads with the project; local projects keep them in your browser and embed them when you save the file",
          "Portraits show on the canvas and in Preview",
        ],
      },
      {
        heading: "Voice-over",
        items: [
          "Voice actor and notes per character; a VO line ID and audio file per line, with a Suggest button for the next free ID",
          "Optional rule: require a VO line ID on every line",
        ],
      },
      {
        heading: "New checks",
        items: [
          "The validation bar flags lines whose character was deleted, names missing from the library, lines with no character, duplicate names and repeated VO line IDs",
          "Clicking an issue now jumps to the line on the canvas",
        ],
      },
      {
        heading: "Templates, export & older projects",
        items: [
          "Every template and the demo project come with a ready-made cast",
          "Exports gain a characters array, and lines keep their name, so existing importers still work. The How to Use guide documents the new fields",
          "Projects made before v1.5 convert automatically: each speaker name becomes a character, and per-line portraits move onto it",
        ],
      },
      {
        heading: "Fixes",
        items: [
          "Cloud projects now save their variables. Before, a cloud project showed whatever variables your browser last had",
          "Inserting a template into a project now brings its variables along",
          "Clearing the workspace from Settings now clears variables too",
          "Local drafts saved by an older version now upgrade correctly when they open",
        ],
      },
    ],
  },

  {
    version: "v1.4.5",
    previousVersion: "v1.4.4",
    title: "Sign-in & Tracking Fixes",
    date: "Dec 6, 2026",
    summary:
      "Sign-in works reliably again, you can choose to hear about new releases by email, and the landing page and cloud projects respond faster. Under the hood, the usage numbers we plan with are now counted correctly, and more privately.",
    sections: [
      {
        heading: "Sign-in fix",
        items: [
          "Fixed an error that could stop Google and GitHub sign-in from completing (live since Nov 1, now in the changelog)",
        ],
      },
      {
        heading: "Release emails, only if you want them",
        items: [
          "Signed-in users can choose to get an email when a release ships, plus the occasional request for feedback. It's off unless you turn it on",
          "You're asked once in the app, and can change your answer any time in Settings → Account",
          "The Privacy Policy now describes it",
        ],
      },
      {
        heading: "More engines in the export popup",
        items: [
          "“Which engine is this for?” now lists GameMaker, Ren'Py, RPG Maker, Defold, Web / JavaScript and “My own engine”, so we can see which engine guides and runtimes to build first",
          "Pick “Something else” and you can type which engine you use, if you want to",
        ],
      },
      {
        heading: "Faster pages",
        items: [
          "The landing page headline shows straight away instead of fading in once the page has loaded",
          "Dragging nodes in a cloud project no longer re-renders the editor on every frame, so clicks respond faster",
        ],
      },
      {
        heading: "Under the hood: analytics fixes",
        items: [
          "Usage events fired before analytics finished loading were being lost; they're now held and sent once it's ready",
          "Loading the demo or a template no longer counts as building your first branch",
          "Analytics no longer works out an approximate location from your IP address, as the Privacy Policy promises",
          "The harmless “ResizeObserver loop” browser warning is no longer reported as an error",
        ],
      },
    ],
  },

  {
    version: "v1.4.4",
    previousVersion: "v1.4.3",
    title: "Easier Node Placement & Smoother First Steps",
    date: "Oct 6, 2026",
    summary:
      "Getting started is smoother: dropping nodes onto an empty canvas works everywhere, nodes can be added with one click, and the demo project opens right in view.",
    sections: [
      {
        heading: "One-click node adding & reliable drag-and-drop",
        items: [
          "Every node in the sidebar now has a green + button — click it to drop that node into the middle of your view, no dragging needed",
          "Repeated clicks stack new nodes neatly in a column instead of piling them on top of each other",
          "Fixed: dragging a node onto the empty-canvas message or the Load demo project button did nothing — drops now work anywhere on the canvas",
          "Your first node no longer zooms in to fill the whole screen",
        ],
      },
      {
        heading: "Demo opens in view, clearer Preview buttons",
        items: [
          "Fixed: Load demo project could open the demo out of view, leaving the canvas looking empty — it now zooms to fit the whole graph",
          "Choice and Continue buttons in Preview are now bold, primary buttons, so the next step is obvious",
        ],
      },
      {
        heading: "Faster projects dashboard & sign-in fixes",
        items: [
          "Signing in now returns you to the page you started from instead of the landing page",
          "Fixed sign-in redirects failing on www.dialogueforge.org",
          "The projects dashboard loads faster, fetching project details only when you open one",
          "Projects too large to save now show a clear message instead of a raw database error",
          "Fixed background project reloads piling up the longer a session stayed open",
        ],
      },
      {
        heading: "Follow us: social links in the footer",
        items: [
          "Follow Dialogue Forge on Instagram, X, and Bluesky — links are now in the site footer",
          "New site icon, and feedback emails now go to hello@dialogueforge.org",
        ],
      },
    ],
  },

  {
    version: "v1.4.3",
    previousVersion: "v1.4.2",
    title: "Landing Page Relaunch & Visitor Analytics",
    date: "Aug 25, 2026",
    summary:
      "The public site gets a real value proposition, an SEO pass, and a proper changelog — and under the hood, the app can now see which engines people actually export for.",
    sections: [
      {
        heading: "New landing page",
        items: [
          'Hero rewritten around a clear value prop, with a no-signup "Open the editor" CTA and an in-page "See how it works" link',
          "Three trust chips: no account needed, free including commercial use, exports to any engine",
          "The hero graph visual now shows the full loop, ending in a dialogue.json export card",
          "Smooth page-to-page transitions and staggered entrance animations across the marketing pages and the editor",
        ],
      },
      {
        heading: "Better SEO",
        items: [
          "New title, description, and a real 1200×630 Open Graph / Twitter card image",
          "staging.dialogueforge.org is now excluded from indexing — a noindex header plus a host-aware robots.txt keep search engines on production only",
        ],
      },
      {
        heading: "Release notes & What's New",
        items: [
          "The roadmap page is now a real changelog: past releases as expandable detailed cards, upcoming work as a simple planned/future list",
          'Returning visitors get a one-time "What\'s New" popup summarizing the latest release, with Support and How-to-use links',
        ],
      },
      {
        heading: "Visitor & activation analytics",
        items: [
          "Anonymous, cookieless visit tracking across the whole activation funnel — landing, first node, first branch, first export",
          "First-touch campaign attribution (UTM parameters and referrer), and a dev-only live capture view at /dev/analytics",
        ],
      },
      {
        heading: "Engine export tracking",
        items: [
          "A one-time picker asks which engine (Unity, Godot, Unreal, or other) a save or export is for, and remembers the answer",
          "Exports are now tagged by engine, so we can see what people are actually building for",
        ],
      },
    ],
  },

  {
    version: "v1.4.2",
    previousVersion: "v1.4.1",
    title: "Light Mode & Reworked Workspace",
    date: "Aug 4, 2026",
    summary:
      "The editor gets a new look and a workspace that stays out of your way: full light mode, a reorganized panel layout, and a simpler trigger model.",
    sections: [
      {
        heading: "Light mode",
        items: [
          "Full light theme across the entire editor",
          "Consistent theming for the canvas, panels, and node styling",
        ],
      },
      {
        heading: "Reworked workspace layout",
        items: [
          "Sidebar, inspector, and variable toggles moved to the edges of the screen",
          "Open-panel indicators so you always know what's expanded",
          "More usable canvas space at every window size",
        ],
      },
      {
        heading: "Triggers rework",
        items: [
          "Trigger categories removed entirely",
          "Triggers now expose emittable functions, easier to wire into your game",
          "Simpler, flatter trigger configuration in the inspector",
        ],
      },
      {
        heading: "Support & site improvements",
        items: [
          "New support page with direct email messaging, powered by Resend",
          "Analytics enabled only after cookie consent is given",
          "Corrected metadata for the new site URL",
        ],
      },
      {
        heading: "Under the hood",
        items: [
          "Large components split into smaller, focused subcomponents",
          "Cleaner separation of concerns across the editor",
        ],
      },
    ],
  },

  {
    version: "v1.4.1",
    previousVersion: "v1.4.0",
    title: "Dynamic Dialogue & Advanced Variables",
    date: "Jul 9, 2026",
    summary:
      "Dialogue can now react directly to your game state — variables can be used inside dialogue text, making conversations more dynamic and personal.",
    sections: [
      {
        heading: "What's new",
        items: [
          'Use variables directly in dialogue text, e.g. "So we finally meet, {playerName}."',
          "Player name and custom text variable support",
          "Dynamic text replacement during preview and at runtime",
          "New variable types and advanced condition operators",
          "Improved variable editor with a live preview of variable values",
          "A runtime interpolation engine, and better validation for variable references and conditions",
        ],
      },
    ],
  },

  {
    version: "v1.4.0",
    previousVersion: "v1.3.3",
    title: "Variables, Conditions & State Systems",
    date: "Jun 9, 2026",
    summary:
      "The biggest update yet. Dialogue is no longer limited to static trees — variables, conditions, and runtime logic make it possible to build RPG dialogue systems, quest chains, merchants, and companion relationships.",
    sections: [
      {
        heading: "Variables & actions",
        items: [
          "Project-wide variables: number, boolean, and string",
          "Set Variable action with set / add / subtract / multiply / divide / toggle",
        ],
      },
      {
        heading: "Conditions",
        items: [
          "Branches can now be gated by conditions, e.g. gold >= 5",
          "Condition groups combine multiple checks with AND / OR, built visually with no scripting",
        ],
      },
      {
        heading: "State-aware preview",
        items: [
          "Simulate gameplay state before starting a preview",
          "A live state panel showing current variables, recent changes, and triggered events",
        ],
      },
      {
        heading: "Validation & templates",
        items: [
          "New validation for missing variables, invalid references, and broken conditions",
          "Built-in templates upgraded to use variables and conditions",
          "Export format now includes variables, conditions, and actions — fully backward compatible",
        ],
      },
    ],
  },

  {
    version: "v1.3.3",
    previousVersion: "v1.3.2",
    title: "UI Architecture Refactor",
    date: "May 29, 2026",
    summary:
      "An internal frontend refactor with no new user-facing features — it lays the foundation for everything that shipped after it.",
    sections: [
      {
        heading: "What changed",
        items: [
          "Refactored the UI to follow Atomic Design (Atoms, Molecules, Organisms)",
          "Standardized component structure and migrated styling to modular SCSS",
          "Reduced duplicated UI and styling code",
          "Improved responsive styling organization",
          "Shared component conventions for future development",
        ],
      },
    ],
  },

  {
    version: "v1.3.2",
    previousVersion: "v1.3.1",
    title: "Project Migration & Self-Healing Data",
    date: "May 29, 2026",
    summary:
      "A migration and repair system that automatically updates projects to the latest format whenever they're loaded, for local and cloud projects alike.",
    sections: [
      {
        heading: "Migration & repair",
        items: [
          "Projects carry version metadata and are checked, repaired, and validated on open",
          "Self-healing for missing node fields, action properties, and metadata",
          "A backup is taken before any migration runs",
        ],
      },
      {
        heading: "Cloud & local",
        items: [
          "Cloud projects are migrated and re-saved transparently",
          "Local projects upgrade automatically — no prompts required",
        ],
      },
    ],
  },

  {
    version: "v1.3.1",
    previousVersion: "v1.3.0",
    title: "Local → Cloud Migration",
    date: "May 27, 2026",
    summary:
      "Completes the cloud migration workflow — existing local projects can now move into the cloud without losing any data.",
    sections: [
      {
        heading: "Migration",
        items: [
          "Import Local Projects, with Import All or Import Selected",
          "Preserves graph data, project metadata, theme preferences, and names",
          "First-login prompt to import existing local projects into the cloud",
        ],
      },
      {
        heading: "Project management",
        items: [
          'Per-project "Move to Cloud", with the option to keep a local copy',
          "Dashboard views for All, Recent, Cloud, and Local",
          "Immediate dashboard refresh and correct project counts",
        ],
      },
    ],
  },

  {
    version: "v1.3.0",
    previousVersion: "v1.2.0",
    title: "Cloud Workspace & Product Experience",
    date: "May 26, 2026",
    summary:
      "Dialogue Forge evolves from a local editor into a cloud-backed narrative workspace: accounts, cloud projects, a public roadmap, and a redesigned project experience.",
    sections: [
      {
        heading: "Cloud workspace",
        items: [
          "Google and GitHub authentication",
          "Cloud project storage with an autosave workflow",
          "A project dashboard with search, sorting, and duplicate / delete",
        ],
      },
      {
        heading: "Roadmap & templates",
        items: [
          "A public /roadmap page",
          "Insert-template workflow that preserves the current graph",
          "New production templates: Merchant, Quest Giver, Combat Encounter, and more",
        ],
      },
      {
        heading: "UX & themes",
        items: [
          "Redesigned header with fewer icons and overflow menus",
          "Fullscreen settings overlay in place of modal dialogs",
          "Six color themes: Default, Ocean, Forest, Midnight, Rose, Cyber",
        ],
      },
    ],
  },

  {
    version: "v1.2.0",
    previousVersion: "v1.1.0",
    title: "Mobile Support & Touch Editing",
    date: "May 24, 2026",
    summary:
      "Dialogue Forge is now fully usable on phones and tablets, with responsive layouts and touch-first interactions alongside the unchanged desktop experience.",
    sections: [
      {
        heading: "Touch editing",
        items: [
          "Pinch to zoom, two-finger pan, and touch node selection and dragging",
          "Double tap to open the inspector, plus long-press interactions",
        ],
      },
      {
        heading: "Mobile layout",
        items: [
          "Fullscreen canvas with a sidebar drawer, bottom-sheet inspector, and floating toolbar",
          "Node creation without drag-and-drop",
        ],
      },
      {
        heading: "Mobile preview & docs",
        items: [
          "Fullscreen preview with larger touch targets",
          "Responsive /how-to-use page with a mobile table of contents",
        ],
      },
    ],
  },

  {
    version: "v1.1.0",
    previousVersion: "v1.0.1",
    title: "Entry Points & Event System Expansion",
    date: "May 24, 2026",
    summary:
      "Multi-entry dialogue flows, an expanded event system, and chained runtime behavior.",
    sections: [
      {
        heading: "Start events",
        items: [
          "A dedicated Start node type for multiple independent dialogue roots — Main Story, Merchant, Combat, and more",
          "Entry selection during preview, with auto-layout clustering each root separately",
        ],
      },
      {
        heading: "Trigger events",
        items: [
          "Categories for Game, Variables, Audio, Animation, UI, and Custom events",
          "Chained execution timing: Immediate, Before Next, After Next",
        ],
      },
      {
        heading: "Templates & validation",
        items: [
          "Expanded template library: Multi Branch Story, Combat Encounter, and more",
          "Validation for isolated starts, empty branches, and misconfigured triggers",
        ],
      },
    ],
  },

  {
    version: "v1.0.1",
    title: "Branch Editor Improvements",
    date: "May 20, 2026",
    summary:
      "A patch release focused on dialogue authoring workflow improvements.",
    sections: [
      {
        heading: "Fixed",
        items: [
          "Branch nodes now allow custom branch names and player answer labels, instead of default placeholders",
        ],
      },
      {
        heading: "Added",
        items: [
          "Character name suggestions — reuse existing character names while editing, for consistency across a project",
        ],
      },
    ],
  },
];

export type RoadmapStatus = "planned" | "future";

/** What's coming next — deliberately just a title and a status, no detail yet. */
export interface RoadmapItem {
  version: string;
  title: string;
  status: RoadmapStatus;
}

export const ROADMAP: RoadmapItem[] = [
  { version: "v1.8", title: "Collaboration Workspace", status: "planned" },
  { version: "v1.9", title: "Analytics & QA", status: "planned" },
  { version: "v2.0", title: "Write It Your Way", status: "future" },
  { version: "Future", title: "Narrative Platform", status: "future" },
];

export const STATUS_LABELS: Record<RoadmapStatus, string> = {
  planned: "Planned",
  future: "Future",
};
