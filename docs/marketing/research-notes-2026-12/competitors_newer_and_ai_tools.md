# The wider field: smaller, newer and AI-native dialogue and narrative tools (as of 24 Dec 2026)

Scope: tools other than Twine, Ink, Ren'Py, Yarn Spinner, Arcweave, articy:draft X, Dialogic, Dialogue Manager, Pixel Crushers' Dialogue System and StoryFlow Editor. All pages were checked on 24 Dec 2026 unless a date is given. GitHub numbers come from the GitHub REST API (repo and search endpoints), checked 24 Dec 2026. Hacker News numbers come from the HN Algolia API, checked 24 Dec 2026.

Labels: **DATA** = measured or counted (stars, points, ratings, survey %); **EXPERT OPINION** = developer or press commentary; **VENDOR MARKETING** = a tool's own claims. **OLD (>24 months)** = published before 24 Dec 2024.

Access notes:
- **Reddit was not reachable.** WebSearch refused `reddit.com` ("domains are not accessible to our user agent"), so no Reddit threads were read. Reddit praise, complaints and launch numbers are a gap.
- **Product Hunt** was searched only through site-restricted web search plus one product page.
- GitHub's stargazer-timeline endpoint returned 404, so star growth over time could not be measured. Star counts are snapshots.

---

## Q1. Which tools are the most direct alternatives to Dialogue Forge today, and are any new ones growing fast?

### Takeaway
The closest direct alternative is the **2026 relaunch of ChatMapper as a browser app ("ChatMapper Cloud")**. It has a free tier, JSON/Yarn/Unity export and an "AI proposes, you decide" copilot. Its only numbers so far are its own claims. Among free, open tools the most-starred standalone editor is still **Arrow**: 1,397★, MIT, browser and desktop, but its last release was in July 2025. **Loreline**, a script language rather than a visual editor, is the fastest-growing newcomer: a 229-point HN front page and 316★ in under two years. A long tail of solo-built, browser-based JSON dialogue editors appeared in 2025–2026. Each has under 20★ or no ratings, and itch.io's "dialogue" tag is now crowded with small $1–$13 tools. **Two other itch.io tools also use the name "Dialogue Forge."**

### Cited Findings

#### A. Direct alternatives: standalone visual dialogue editors (engine-agnostic, mostly JSON)

| Tool | Positioning (their words) | Type / platform | Engines | Pricing | License | Status | Traction (one number) | Label |
|---|---|---|---|---|---|---|---|---|
| **ChatMapper / ChatMapper Cloud** — [chatmapper.com](https://www.chatmapper.com/) | "Design branching conversations. Prove they work. Ship anywhere." | Visual editor; now "in the browser", plus an offline "ChatMapper Desktop" link | Unity (native Dialogue System import), Yarn (Unity/Godot), Godot via Yarn/JSON, Unreal "via JSON today" (plugin "on the way") | Free $0 (1 editor, 3 projects, 300 nodes/project). Creator $19/mo (unlimited, AI copilot, localisation). Team $79/mo (3 editors, +$20/editor). Enterprise custom | Proprietary; public JSON spec with an MIT reference parser | Relaunched 2026 ([relaunch page](https://www.chatmapper.com/relaunch-2026/); comparison table "as of July 2026"); "part of Hyperspace" | "104,000+ creators" (self-reported, unaudited) | VENDOR MARKETING ([ChatMapper, checked 24 Dec 2026](https://www.chatmapper.com/)) |
| **Arrow** — [mhgolkar.github.io/Arrow](https://mhgolkar.github.io/Arrow/) | "The Narrative Design Tool" (repo: "Game Narrative Design Tool") | Visual editor; browser ("Arrow v3.x online") and desktop, built with Godot | No engine runtimes named. JSON project files, bundled HTML+JS player, CSV for i18n | "Free, with no strings attached" | MIT | Last release v3.1.0, 30 Jul 2025; last push 5 Sep 2025 | 1,397★, 84 forks ([GitHub API](https://github.com/mhgolkar/Arrow)) | DATA / VENDOR MARKETING ([Arrow site](https://mhgolkar.github.io/Arrow/)) |
| **Dialogue Designer** (radmatt) — [itch](https://radmatt.itch.io/dialogue-designer) / [Steam](https://store.steampowered.com/app/1273620/Dialogue_Designer/) | "An easy to use but powerful tool for creating branching dialogues for games." | Desktop visual editor (Win/macOS/Linux) | Unity, Unreal 4, Godot, Construct 3, GameMaker Studio 2 "and many more" (JSON) | itch: $9.99 list ($4.99 in a winter sale). Steam: $6.29 list ($3.14 on sale) | Not stated | Last devlog v3.2.4, 22 Jan 2022 (**dormant; OLD**) | itch 3.9/5 from 28 ratings, 116 comments. Steam "Mixed", 61% of 34 reviews | DATA |
| **Monologue** — [itch](https://atomic-junky.itch.io/monologue) / [GitHub](https://github.com/monologue-tool/monologue) | "Dialogue Editor for Narrative Games." | Desktop visual node editor (Win/macOS/Linux, Godot-built); projects stored as plain JSON (per [search snippet](https://github.com/monologue-tool/monologue)) | Engine-agnostic | Name your own price | MIT | v3.0.0-beta2, 25 Aug 2026 | 53★. itch 4.8/5 from 6 ratings, 10 comments | DATA |
| **NarrativeFlow** — [narrativeflow.dev](https://narrativeflow.dev/) | "Your players deserve a better story." / "You deserve a better tool." | Browser-based ("Runs locally in any modern browser") | "Engine-, language-, platform-agnostic": Unity, Unreal, Godot, GameMaker, custom (JSON plus a 6-function interpreter) | Core $9/mo (50 Experiences). Studio Solo $49/mo. Small Team $129/mo. Large Team $399/mo. 14-day trial; no free tier | Interpreter under "custom MIT-like" license | © 2026; roadmap listed | Not found | VENDOR MARKETING |
| **Drafft v2** — [drafft.dev](https://drafft.dev/) | "The ultimate editor for game developers." | Desktop all-in-one (dialogue trees, scripts, GDD); no browser version mentioned | "Any game engine" (JSON) | $39.90 one-time; 7-day trial. "Drafft Classic" free on itch | EULA (proprietary) | © 2026; [website repo](https://github.com/ajboni/drafft-website) pushed 16 Dec 2026 | AlternativeTo: 1 like ([AlternativeTo](https://alternativeto.net/software/arcweave/)) | VENDOR MARKETING |
| **Dialog Bench** — [dialogbench.com](https://dialogbench.com) / [GitHub](https://github.com/ctresb/dialogbench) | "Free visual dialogue editor for game developers and storytellers." | Visual block editor (web page); autosaves locally; JSON import | Not stated | Free | MIT | Created 17 Nov 2025; last push 15 Jun 2026 | 15★ | DATA |
| **Dialogue Tree Architect** (alga93) — [itch](https://alga93.itch.io/dialogue-tree-architect) | "a free browser-based visual tool for creating branching dialogue systems" | HTML5 browser tool | JSON, Yarn Spinner, Ink, "Godot-ready formats" | Free | Not stated | Date not on page (a search summary said "published 129 days ago"; unverified) | No ratings shown | DATA (page) |
| **Nexus Dialogue Forge** (suns0ft) — [itch](https://suns0ft.itch.io/free-interactive-dialogue-editor) | "a single-file, browser-based visual dialogue tree editor built for indie game developers" | HTML5 single file | JSON export | Free (donations) | Not stated | Not stated; tagged "AI Assisted" | No ratings shown | DATA (page) |
| **Dialogue Forge (Minoqi)** — [itch](https://minoqi.itch.io/dialogue-forge) | "A modular dialogue tool that supports any engine/framework that can read JSON files." | Desktop, text-based editor (Godot-built), Win/macOS/Linux | Any JSON reader; Godot/Unity parsers "in development" | $9.99 minimum | Not stated | v1.0 devlog 29 Jul 2024; last devlog 3 Aug 2024 (**OLD**) | 5.0/5 from 1 rating | DATA |
| **Corkboard** — [GitHub](https://github.com/SkyAphid/corkboard) | "An open source, web-based, node-based dialogue editor alternative for Arcweave, video games and more!" | Web visual editor | Not stated | Free | MIT | Last push 7 Oct 2025 | 15★ | DATA |
| **Unfurl** — [unfurl.ink](https://unfurl.ink) | "Branching dialogue editor: import Twee or Obsidian, edit the graph, export JSON for your game." | Visual editor | JSON | Not checked | None declared | v2.3.3, 25 Oct 2026 | 3★ ([GitHub](https://github.com/HitBox38/Unfurl)) | DATA |
| **Skein** — [skein-mocha.vercel.app](https://skein-mocha.vercel.app) | "Free, local-first narrative design editor for games. Write branching dialogue as flowcharts, test every path…" | Web flowchart editor | "Unity, Godot or…" (description truncated) | Free | Apache-2.0 | Created 10 Nov 2026; pushed 21 Dec 2026 | 4★ ([GitHub](https://github.com/charlfourie/skein)) | DATA |
| **Freewrite** (Loupystudio) — [site](https://loupystudio-software.github.io/Freewrite/) | "FOSS branching narrative editor & project planning tool, focused on real-time collaborative writing." | Editor | Not checked | Free | GPL-3.0 | v0.1.51, 21 Dec 2026 | 3★ ([GitHub](https://github.com/Loupystudio-software/Freewrite)) | DATA |
| **Mitory** — [mitory-web.vercel.app](https://mitory-web.vercel.app) | "Local-first node-based visual narrative studio for branching stories, interactive fiction, and game dialogues." | Desktop and web | Not checked | Not checked | MIT | Created 24 Oct 2026 | 4★ ([GitHub](https://github.com/staerput-creator/Mitory-desktop)) | DATA |
| **goflow** — [GitHub](https://github.com/goflowspace/goflow) | "Open-source platform for creating nonlinear narratives — interactive stories, branching dialogues, visual novels…" | Platform | Not checked | Free | AGPL-3.0 | Created 14 Feb 2026; last push 15 Feb 2026 | 19★ | DATA |
| **TaleNode** — [docs](https://talenode.readthedocs.io) | "a desktop node-based dialogue editor for game developers" | Desktop | Not checked | Free | MIT | Last push 27 Feb 2026 | 4★ ([GitHub](https://github.com/fognil/TaleNode)) | DATA |
| **Crochet** — [GitHub](https://github.com/FaultyFunctions/Crochet) | "An interactive dialogue editor for narrative designers." | Desktop | Not checked | Free | MIT | Last release 0.1.7, Nov 2021 (**OLD**); push Sep 2026 | 123★ | DATA |
| **Talkit** — [GitHub](https://github.com/ajboni/Talkit) | "Non-Linear Game Dialogue Editor" | Web | JSON | Free | MIT | Last push Feb 2025; no releases | 105★ | DATA |
| **Snake River Dialogue Editor** — [GitHub](https://github.com/ursacascadia/SnakeRiverDialogueEditor) | "impartial JSON dialogue editor" | Editor | JSON | Free | Not declared | v1.0.0-rc1, Jul 2025 | 17★ | DATA |
| **EasyDialogueEditor** — [GitHub](https://github.com/grfigueira/EasyDialogueEditor) | "A lightweight and platform agnostic dialogue tree editor for games." | Editor | Agnostic | Free | MIT | Last push Jun 2025 | 6★ | DATA |
| **Poetix** — third-party listings only ([positioniseverything](https://www.positioniseverything.net/tools/poetix/), [freedom251](https://freedom251.com/apps/poetix/)) | Visual branching editor with a simulator, browser sharing and Unity export (third-party description) | Browser | Unity | Conflicting listings: "from $149/mo" and a free tier | Not found | **Not verified**: poetix.app was not fetched | Not found | Unverified |

Other paid tools seen on itch.io's newest "dialogue" page (24 Dec 2026), each with no ratings shown: Branchwise ($8.99; Godot 4 and web players), Branchbay ($6.99), Dialogue & Quest Flow Studio ($4.99), DIALOGUE LAB (Neochi Lab; Windows; JSON/CSV/Unity/Godot 4), Dialogue Tree Editor (iD01t, $12.99), Dialogue Desk for Godot ($2), and a set of dialogue QA validators (QuestLink QA, Letterhook, QuestLoom QA, Linecheck) — [itch.io newest dialogue tools](https://itch.io/tools/newest/tag-dialogue); [DIALOGUE LAB devlog](https://neochi-lab.itch.io/dialoguelab/devlog/1861641/dialogue-lab-is-out-a-branching-dialogue-editor-for-any-engine) and [iD01t devlog](https://id01t.itch.io/dialogue-tree-editor/devlog/1580922/dialogue-tree-editor-no-more-broken-branching-conversations), both described from web-search snippets and not opened. DATA. The tag has **243 tools** ([itch.io](https://itch.io/tools/tag-dialogue), checked 24 Dec 2026).

#### B. Script languages and runtimes (not visual editors, but direct "write once, run in any engine" rivals)

| Tool | Positioning | Engines / targets | Pricing / license | Status | Traction | Label |
|---|---|---|---|---|---|---|
| **Loreline** — [loreline.app](https://www.loreline.app/en/) | "Tools for writing interactive fiction, video game dialogues and branching narratives." | Transpiled from Haxe to JS/TS, C# (Unity), Godot, Java, C++, Python, PHP, Lua, Haxe. Loreline Writer desktop app, browser Playground, VS Code extension | Free; MIT | v0.12.0, 8 Dec 2026; repo created 30 Dec 2024 | 316★ ([GitHub](https://github.com/jeremyfa/loreline)); HN 229 points / 53 comments ([HN 17 Jun 2026](https://news.ycombinator.com/item?id=48576395)) | DATA |
| **Patter** (Storyworlds, Ian Thomas) — [patterkit.dev](https://patterkit.dev) | "Write playable dialogue." | Patterpad desktop editor, laid out like a script. Runtimes: Unity, Unreal, Godot, JS | Free, "no server or account"; MIT | Repo created 3 Jul 2026; play-unreal v1.1.3 on 17 Dec 2026 | 25★ ([GitHub](https://github.com/patterkit/patter)) | DATA / VENDOR MARKETING |
| **Narrat** — [narrat.dev](https://narrat.dev) | "The game engine for narrative games" | Own engine; web and desktop export, Steam | Free (Patreon/Ko-fi); MIT | Narrat 4.1 (news post 3 Apr 2026); last push 9 Sep 2026 | 213★ ([GitHub](https://github.com/liana-p/narrat-engine)) | DATA |
| **Topiary** — [peartree.games/topiary](https://peartree.games/topiary) | "Dialogue Scripting Language" | Not checked | MIT | Last push Oct 2026 | 21★ ([GitHub](https://github.com/peartreegames/topiary)) | DATA |
| **Bobbin** — [GitHub](https://github.com/snowfrogdev/bobbin) | "A clean, fast narrative scripting language for branching dialogue and interactive stories." | Not checked | Not declared | Created Dec 2025 | 7★ | DATA |
| **Clyde** (Godot importer) — [GitHub](https://github.com/viniciusgerevini/godot-clyde-dialogue) | "Clyde Dialogue Language Importer and interpreter for Godot." | Godot | MIT | Pushed Nov 2026 | 151★ | DATA |
| **inklewriter (libre)** — [inklewriter.com](https://www.inklewriter.com/) | Logo only; links to source code | Web | Open source "in agreement with inklestudios" | Repo pushed 20 Dec 2026 | 140★ ([GitHub](https://github.com/inklewriter/freeinklewriter)) | DATA |

#### C. Engine plugins (adjacent: they lock users to one engine)
- Godot: **SproutyDialogs**, "A graph-based visual dialogue system plugin for Godot", 191★, v1.3.1 on 24 Nov 2026 ([GitHub](https://github.com/SproutyLabs/SproutyDialogs)). **Parley**, a graph-based plugin "designed to be used by game writers and developers alike", 86★, 2.1.0 on 1 Jun 2026 ([GitHub](https://github.com/bisterix-studio/parley)). **Rubonnek dialogue-engine**, 359★, v1.6.0 on 27 Feb 2026 ([GitHub](https://github.com/Rubonnek/dialogue-engine)). **Konado**, 152★ ([GitHub](https://github.com/godothub/konado)). **oasis-dialogue**, 19★ ([GitHub](https://github.com/thephilipquan/oasis-dialogue)). Paid itch add-ons include Godot Dialogue System 2 by radmatt ($6.99) and YADS ($10) ([itch](https://itch.io/tools/tag-dialogue)). DATA.
- Unity: **Fungus**, "An easy to use Unity 3D library for creating illustrated Interactive Fiction games", 1,966★, but its last release was v3.13.8 in May 2022 and its last push was 16 Jan 2025 (**effectively dormant**; [GitHub](https://github.com/snozbot/fungus)). **Ibralogue**, 143★ ([GitHub](https://github.com/Ibralogue/Ibralogue)). **Descant**, 28★ ([GitHub](https://github.com/Owmacohe/Descant)). **Naninovel**, "Writer-friendly storytelling engine", sold on the Unity Asset Store; claims "hundreds of titles" (price not found; [naninovel.com](https://naninovel.com/), VENDOR MARKETING). DATA.
- Unreal: **Mountea Dialogue System**, 396★, 3.0.5.58 on 27 Jun 2026, MPL-2.0 ([GitHub](https://github.com/Mountea-Framework/MounteaDialogueSystem)). **Joint**, 43★ ([GitHub](https://github.com/GGgRain/Unreal-Joint-Native)). Fab node-graph plugins include **Arete DiaQuest** (v1.5.0 added "a built-in MCP server that lets AI assistants help write dialogue and quests"), Voidcore Dialogue System, BDC Dialog Backend (staff pick), Advanced Dialogue Manager, Narrative, Talecraft and heyheythere. No sales, download or rating counts were visible ([search results, Fab/Unreal forums](https://forums.unrealengine.com/t/bdc-dialog-backend-professional-graph-based-dialogue-management-system/2692066)). DATA / VENDOR MARKETING.
- Bevy: **bevy_talks**, 72★ ([GitHub](https://github.com/giusdp/bevy_talks)). DATA.

#### D. Visual-novel engines and editors (adjacent)
- **WebGAL**, 4,079★, with its **WebGAL_Terre** editor, 672★ ("Galgame Editing. Redefined"; [GitHub](https://github.com/OpenWebGAL/WebGAL_Terre)). **Monogatari**, 904★. **Tuesday JS**, 713★, "simple web-based, free and open-source visual novel editor that can be used in a web browser" ([GitHub](https://github.com/Kirilllive/tuesday-js)). **pixi-vn**, 166★. **Shiden**, 108★, "The definitive Visual Novel Editor for Unreal Engine 5" ([GitHub](https://github.com/HANON-games/Shiden)). All from a [GitHub search](https://github.com/topics/visual-novel-engine). DATA.
- **RouteVN**, "making Visual Novels without any coding": Show HN on 1 Jul 2026, 2 points ([HN](https://news.ycombinator.com/item?id=48743452)). **Mnemosyne**, a Vue VN engine: Show HN, 3 points ([HN](https://news.ycombinator.com/item?id=49423605)). DATA.

#### E. AI-native narrative tools and AI NPC services (adjacent)
- **NPCs AI Studio** (repo `koronto11/ludo-npc-ai`). Its README begins "NPCs AI Studio turns a story outline into a visible authoring workspace". It is a local browser workbench (FastAPI service) where authors "review AI drafts" from a model of their choice, and it has an MCP adapter so Codex or Claude Code can submit revisions. It exports JSON, Markdown and CSV, with no engine exports yet. MIT, v0.1.0 preview. **91★ for a repo created 5 Oct 2026, with last push 11 Oct 2026** ([GitHub](https://github.com/koronto11/ludo-npc-ai)). DATA / VENDOR MARKETING.
- **Eposyne / LoreWeaver**. "Architect" is a free authoring environment that turns lore documents into branching narratives and exports for Unreal, Unity and JSON. "Director" is a runtime "AI Game Master" in hosted beta, paid by usage credits, then 1% of gross revenue above €100k. Source: the company's own roundup ([Eposyne, 3 Apr 2026, editor's notes Oct 2026](https://www.eposyne.com/insights/best-narrative-design-tools/)). VENDOR MARKETING.
- **Talebuddy**: "Ship the narrative. Skip the pipeline overhead." "The free AI runs on your device." Free forever, with upgrades for cloud sync and "deeper models". No visual dialogue-tree editor or engine export is described ([talebuddy.io](https://talebuddy.io/for-game-creators)). VENDOR MARKETING.
- **Yoroll**: "Build playable stories without a game engine". The AI assembles branching stories from a script, image or video. It carries a Product Hunt **#1 Product of the Day badge for 22 Nov 2026** and has 1 review (4.0); upvotes were not shown ([Product Hunt](https://www.producthunt.com/products/yoroll)). DATA.
- **Inworld AI**: the homepage now says "Inworld AI builds models and inference for consumer applications" (TTS, STT, speech-to-speech, inference). **Games and NPCs are not mentioned on the homepage**; listed use cases are companions, learning, social and entertainment ([inworld.ai](https://inworld.ai/)). A comparison site says Character Studio was ended ([tech-insider](https://tech-insider.org/inworld-ai-vs-convai-vs-nvidia-ace-2026/), secondary). Show HN posts: Inworld TTS, 24 points (26 Jun 2025, [HN](https://news.ycombinator.com/item?id=44389265)); Inworld Runtime, 7 points (13 Aug 2025, [HN](https://news.ycombinator.com/item?id=44890186)). DATA / VENDOR MARKETING.
- **Convai**: the headline is now "Expert AI for 3D environments", covering training on CAD models, digital twins, XR assistants and kiosks. SDKs: Unity, Unreal, NVIDIA Omniverse, three.js and web. "Rated #1 by Developers" is unsourced ([convai.com](https://convai.com/)). Its pricing page did not render; a competitor's roundup gives "$29 to $1,199/month" ([Eposyne](https://www.eposyne.com/insights/best-narrative-design-tools/), VENDOR MARKETING).
- **Charisma.ai**: `charisma.ai` now 301-redirects to **Charismatic Studios**, "Human creativity, accelerated by AI", an AI film and animation production studio with an "AI Story Engine" nav item. The page does not mention Charisma.ai ([charismatic.studio](https://charismatic.studio/)). DATA (redirect observed). The fate of the Charisma story platform is **unverified**.
- Small itch AI NPC kits: **LoreCore**, offline reactive AI NPCs for Unity/Godot/WebGL ($7.92). **LocalFolk**, Godot NPCs on a local LLM (free Lite). **LiveNPC**, an AI dialogue template for Ren'Py ($10.99) ([itch newest](https://itch.io/tools/newest/tag-dialogue), [itch top](https://itch.io/tools/tag-dialogue)). DATA.
- AI story Show HNs: **cinegraphs.ai**, story graphs from a fine-tuned Qwen, 101 points / 20 comments (8 Feb 2026, [HN](https://news.ycombinator.com/item?id=46933515)). **Yuanzai World**, LLM RPGs with branching world-lines, 31 points (10 Jan 2026, [HN](https://news.ycombinator.com/item?id=46565265)). **Talepad**, "AI Engine Turns Your Plot into a Playable Visual Novel", 2 points (14 Dec 2025, [HN](https://news.ycombinator.com/item?id=46263717)). DATA.

#### F. Candidates checked and dropped, or not verifiable
- **DialogueSmith** (a capped free demo with Yarn/Ink in a Pro tier, per a search snippet): its itch page returned **HTTP 404**. Not verified.
- **Poetix**: only third-party listing sites were read; the official site was not checked. Not verified.
- **Charisma.ai**: redirects to an AI production studio (above). Product status not verified.
- **Twine forks**: no notable maintained fork found. Unfurl imports Twee, but it is not a fork.
- **Ink-based third-party tools**: none with traction found. The only one seen was `gregf/InkNarrativeApi`, 2★ ([GitHub search](https://github.com/gregf/InkNarrativeApi)).
- **Jenova "Game Designer Assistant"** and **NVIDIA ACE**: seen only in search summaries. Not verified.
- **Fungus**: exists but dormant (above).
- **Dialogue Designer**: exists but dormant (above).

### Inferences
- The three closest "free, visual, browser, engine-agnostic JSON" rivals are ChatMapper Cloud, Arrow and NarrativeFlow. ChatMapper Cloud has a free tier but caps it at 3 projects and 300 nodes. Arrow is free and MIT, but its releases slowed after mid-2025. NarrativeFlow is browser-based but has no free tier. The newer tools that match the positioning exactly (Dialog Bench, Dialogue Tree Architect, Nexus Dialogue Forge, Skein, Corkboard, Unfurl) have no measurable traction yet (≤15★ or no ratings).
- Only Loreline shows fast, broad, organic growth among the newcomers, and it is a script language. NPCs AI Studio's 91★ within days is notable but unexplained (there were no commits after 11 Oct 2026). Treat it as a signal to watch, not as proof of adoption.
- Dialogue Designer's dormancy since 2022 left an opening. A third party now sells "Branchline — Dialogue Designer to Godot Converter" for $8.99 to bridge its JSON into Godot 4 / Dialogue Manager ([itch](https://itch.io/tools/newest/tag-dialogue)). That suggests there are still stranded Dialogue Designer users.
- The flood of small paid tools on itch.io in late 2026, plus a Godot dialogue editor whose launch post says it was written by "an AI agent (Claude)" ([dev.to, 4 Nov 2026](https://dev.to/mst9tools/dialogue-graph-a-node-based-dialogue-editor-dock-for-godot-4-free-lite-3f51)), suggests that building a basic dialogue editor is now cheap. Differentiation will come from trust, maintenance and distribution rather than from features.

### Gaps
- No user counts or growth data for ChatMapper Cloud beyond its own "104,000+ creators" claim, which likely includes legacy desktop users (unverified). No third-party coverage of the relaunch was found, and the relaunch date is not stated.
- Star growth over time was not measurable (the stargazer endpoint returned 404). Sales and download numbers for itch and Fab tools are not public.
- NarrativeFlow, Drafft and Poetix traction: not found.
- Naninovel price: not found on its homepage.

---

## Q2. How are solo-built dialogue editors launched (Show HN, Reddit, Product Hunt, itch), and how did those launches perform?

### Takeaway
**Show HN barely works for visual dialogue editors.** From 2024 to 2026, no Show HN for a visual dialogue editor reached more than a few points. The one breakout was **Loreline**. It went through several channels in sequence (Haxe forum → Show HN framed as a Haxe engineering story → itch app → an organic HN front page submitted by someone else). It reached 229 points and 53 comments and was then picked up by intfiction.org. **itch.io is the default channel**, but traction there is thin: newer editors have 0–6 ratings, and the most-rated older paid editor has 28. Product Hunt is used by AI-native story products (Yoroll: #1 of the day), not by dialogue editors.

### Cited Findings

**Hacker News (Algolia API, all Show HN posts since 1 Jan 2024 matching dialog/narrative/branching/IF/VN/story/NPC, checked 24 Dec 2026)**
- No Show HN for a standalone visual dialogue editor scored above 5 points in 2024–2026. Searches for "dialogue editor", "dialogue tree", "branching dialogue", "dialogbench", "Dialogue Designer", "chatmapper", "Monologue dialogue editor" and "Arrow narrative" returned no relevant launch posts ([HN Algolia](https://hn.algolia.com/api/v1/search?query=dialogue%20editor&tags=show_hn)). DATA.
- **Loreline launch sequence** (DATA):
  1. **27 Feb 2026**: the author announces v0.6.0 on the Haxe community forum: "It's a modern and open-source scripting language for writing interactive fiction." 8 replies ([Haxe forum](https://community.haxe.org/t/loreline-a-modern-and-open-source-scripting-language-for-writing-interactive-fiction/4780)).
  2. **28 Feb 2026**: an HN link post gets 5 points, 0 comments ([HN](https://news.ycombinator.com/item?id=47197815)).
  3. **28 Mar 2026**: "Show HN: Loreline, narrative language transpiled via Haxe: C++/C#/JS/Java/Py/Lua" gets **75 points, 20 comments**. The author deliberately linked the *technical overview* "because it shows how Haxe can be used…" ([HN](https://news.ycombinator.com/item?id=47555035)).
  4. **7 May 2026**: Loreline Writer is published on itch (name your price). It now has 4.5/5 from 4 ratings ([itch](https://jeremyfa.itch.io/loreline-writer)).
  5. **17 Jun 2026**: "Loreline – Tools for writing interactive fiction" is submitted by another user (smartmic) and gets **229 points, 53 comments** ([HN](https://news.ycombinator.com/item?id=48576395)). The same day an intfiction.org thread is started by a user "after seeing it on Hacker News", with about 13 replies ([intfiction.org](https://intfiction.org/t/loreline-like-ink-but-cleaner-syntax/80692)). The next day, 18 Jun 2026, the GitHub issues filled with feature requests (HTML-export undo, restart, saved state, text input) ([GitHub issues](https://github.com/jeremyfa/loreline/issues)).
  6. Today: 316★, v0.12.0 (8 Dec 2026) ([GitHub](https://github.com/jeremyfa/loreline)).
- Other narrative Show HNs, for comparison: Yarn Spinner's "Try Yarn Spinner … in a web browser" got 2 points (27 Mar 2022, **OLD**). Its April Fools Show HNs got 2 points each ([HN](https://news.ycombinator.com/item?id=30816832)). Arcweave's HN link posts got 4 points (2019, **OLD**), 1 point (2024, **OLD**) and 2 points (18 May 2026) ([HN](https://news.ycombinator.com/item?id=48176496)). A related HN success: "Bitsy" got 279 points on 11 Jun 2026 ([HN](https://news.ycombinator.com/item?id=48496290)). DATA.

**itch.io**
- The "dialogue" tools tag has 243 entries. On the most-popular page, nearly all paid entries are engine plugins (Yarn Spinner+, Godot Dialogue Manager, Gossip 2) or older editors (Dialogue Designer, Drafft Classic, Monologue) ([itch top](https://itch.io/tools/tag-dialogue)). DATA.
- Ratings for standalone editors are small: Dialogue Designer 28 ratings and 116 comments (since roughly 2020), Monologue 6, Loreline Writer 4, Dialogue Forge (Minoqi) 1. Dialogue Tree Architect and Nexus Dialogue Forge show none ([radmatt](https://radmatt.itch.io/dialogue-designer); [Monologue](https://atomic-junky.itch.io/monologue); [Loreline Writer](https://jeremyfa.itch.io/loreline-writer); [Minoqi](https://minoqi.itch.io/dialogue-forge); [alga93](https://alga93.itch.io/dialogue-tree-architect); [suns0ft](https://suns0ft.itch.io/free-interactive-dialogue-editor)). DATA.
- Common itch tactics: release-announcement forum threads (e.g., Dialogue Forge's own "free, browser-based editor" post, [itch forum](https://itch.io/t/7771565/dialogue-forge-a-free-browser-based-editor-for-branching-game-dialogue)); devlogs titled "X is out" ([DIALOGUE LAB devlog](https://neochi-lab.itch.io/dialoguelab/devlog/1861641/dialogue-lab-is-out-a-branching-dialogue-editor-for-any-engine)); bundles and sales (Dialogue Designer in the Winter Sale 2026 bundle). DATA.

**Steam**
- Dialogue Designer is the only standalone dialogue editor found on Steam. It was released 17 Apr 2020 and has 34 reviews (61% positive, "Mixed") ([Steam](https://store.steampowered.com/app/1273620/Dialogue_Designer/)). DATA.

**Product Hunt**
- Site-scoped search returned no dialogue-editor launches. Results were AI story builders and narrative libraries: Yoroll, Odyc.js, StoryLegend and eStory/Celestory ([Product Hunt search results](https://www.producthunt.com/products/odyc-js)). DATA (search-limited).
- Yoroll carries a "#1 Product of the Day, 22 Nov 2026" badge, with 1 review ([Product Hunt](https://www.producthunt.com/products/yoroll)). DATA.

**Other channels seen**
- Curated lists: Dialogue Forge's own PR to `ellisonleao/magictools` ([GitHub PR #638](https://github.com/ellisonleao/magictools/pull/638)). DATA.
- dev.to and engine forums: Dialogue Graph's launch post on dev.to got 1 reaction and 0 comments ([dev.to, 4 Nov 2026](https://dev.to/mst9tools/dialogue-graph-a-node-based-dialogue-editor-dock-for-godot-4-free-lite-3f51)). Simple Dialogue Toolkit was posted on the Godot Forum ([forum.godotengine.org](https://forum.godotengine.org/t/simple-dialogue-toolkit/142083)). DATA.
- AlternativeTo's Arcweave-alternatives page lists Drafft (1 like), Tuesday JS (12), Celtx (43), articy:draft (10), TalkerMaker Deluxe (5), Dialogue Designer (4), Chat Mapper (3) and others. It still lists Chat Mapper as Windows-only subscription software, which is stale after the relaunch ([AlternativeTo](https://alternativeto.net/software/arcweave/)). DATA.

#### Teardowns (3–5 most relevant or fastest-growing)

**1. ChatMapper Cloud (relaunch 2026): the most direct rival**
- Channels: its own site, a "ChatMapper in 2026" relaunch page, a comparison table against Arcweave, articy:draft and BranchTrack "as of July 2026", and import paths from Arcweave, Twine, articy and legacy .cmp files. Its parent is "Hyperspace". It also targets e-learning (SCORM/xAPI, LearnBrite 3D) ([chatmapper.com](https://www.chatmapper.com/); [relaunch page](https://www.chatmapper.com/relaunch-2026/)). VENDOR MARKETING.
- Traction: "104,000+ creators" and logos (Kaplan, USC, THQ) ([chatmapper.com](https://www.chatmapper.com/)). VENDOR MARKETING. No HN posts ([HN Algolia](https://hn.algolia.com/api/v1/search?query=chatmapper)) and no Product Hunt or press coverage found.
- Praise and complaints: none found (Reddit was blocked; no reviews on the site).
- AI talk: "AI proposes. You decide." The copilot "proposes structured, reviewable edits" and a revision is saved before any change lands. Users bring their own AI provider, and "AI and media costs are billed directly by your own provider." ([chatmapper.com](https://www.chatmapper.com/)). VENDOR MARKETING.

**2. Arrow: the most-starred free, open, browser-capable standalone editor**
- Channels: GitHub plus GitHub Pages, with a browser build ("Arrow v3.x online") and desktop downloads. No HN posts were found ([HN Algolia](https://hn.algolia.com/api/v1/search?query=mhgolkar)). Its stars come from GitHub discovery and topic lists ([Arrow](https://mhgolkar.github.io/Arrow/)).
- Traction: 1,397★ and 84 forks since March 2021. Last release v3.1.0 on 30 Jul 2025; no pushes since 5 Sep 2025 ([GitHub](https://github.com/mhgolkar/Arrow)). DATA.
- Complaints (the most-reacted GitHub issues, all March–April 2021, **OLD**): "It's easy to forget to click 'Update' and lose work" (8 reactions), "Godot integration?" (7), "Not clear where arrow stores files" (5), "Lots of clicks to make a new node" (4), "Export is very hidden" (3) ([GitHub issues](https://github.com/mhgolkar/Arrow/issues?q=sort%3Areactions-desc)). DATA.
- AI talk: none on its site.

**3. Loreline: the fastest-growing newcomer (a script language)**
- Channels and tactics: see the launch sequence above. Notable choices were a niche community first (Haxe), Show HN framed as an engineering story, a free itch app, a Godot plugin, a browser Playground, a VS Code extension, and MIT licensing.
- Traction: 229-point and 75-point HN threads, 316★, about 13 intfiction replies, and 4 itch ratings (sources above). DATA.
- Praise (EXPERT OPINION):
  - On HN: "I like how readable the script is!"; "The language looks clean which I can't say for some of the alternatives"; and one user said they registered on HN just to thank the author, citing the "MIT license" and "Special thanks for Godot plugin!" ([HN 48576395](https://news.ycombinator.com/item?id=48576395); [HN 47555035](https://news.ycombinator.com/item?id=47555035)).
  - On the Haxe forum: "Much cleaner than Ink and especially Yarn" ([Haxe forum](https://community.haxe.org/t/loreline-a-modern-and-open-source-scripting-language-for-writing-interactive-fiction/4780)).
  - On intfiction: "genuine improvements to things that have been pain points in Ink" ([intfiction.org](https://intfiction.org/t/loreline-like-ink-but-cleaner-syntax/80692)).
- Complaints (EXPERT OPINION):
  - "why'd they have to make it whitespace-sensitive"; and no out-of-the-box deploy target, compared with Ink's web export ([HN](https://news.ycombinator.com/item?id=48576395)).
  - Scaling playback to animations, lip sync and VFX triggers is hard ([HN](https://news.ycombinator.com/item?id=47555035)).
  - "The HTML leaves a lot to be desired, even compared to very basic Twine story formats"; the CLI was hard to install; no parameters for beats; "The API looks like callback hell"; localisation lacks gender/number variants ([intfiction.org](https://intfiction.org/t/loreline-like-ink-but-cleaner-syntax/80692)).
- AI talk: the itch page is tagged "AI Assisted" and "AI Code". The developer says the runtime was handwritten, that coding assistants were used for "unit tests, scaffolding, debugging, continuous integration", and that they reject AI-generated assets or content in their games ([itch](https://jeremyfa.itch.io/loreline-writer)). VENDOR MARKETING (self-disclosure).

**4. Dialogue Designer (radmatt): the closest paid "JSON for any engine" editor, now dormant**
- Channels: itch and Steam (17 Apr 2020), seasonal sales and bundles ([itch](https://radmatt.itch.io/dialogue-designer); [Steam](https://store.steampowered.com/app/1273620/Dialogue_Designer/)).
- Traction: itch 3.9/5 from 28 ratings and 116 comments; Steam 61% of 34 reviews ("Mixed"). DATA.
- Praise (EXPERT OPINION; mostly **OLD**): "very intuitive to build dialogue"; "very straight forward to implement in Construct 3". On Steam: "An excellent tool for building character dialogues."
- Complaints (EXPERT OPINION; mostly **OLD**): "this software is no longer maintained. It has serious bugs…"; "newer versions … can corrupt dialogue files"; M1 Mac failures; missing Steam keys; JSON "oddly wrapped in array brackets" (about 1 year ago); the newest question, "Godot 4.6?", went unanswered (about 245 days ago) ([itch comments](https://radmatt.itch.io/dialogue-designer/comments)).
- AI talk: none.

**5. Monologue: free, open source, engine-agnostic, and active**
- Channels: itch name-your-price and GitHub (MIT) ([itch](https://atomic-junky.itch.io/monologue); [GitHub](https://github.com/monologue-tool/monologue)).
- Traction: 53★; itch 4.8/5 from 6 ratings and 10 comments; v3.0.0-beta2 on 25 Aug 2026. DATA.
- Requests and complaints (GitHub issues): "[REQUEST] Add node search/filter" (open since Oct 2024); float variable type; integer range "too limited"; a test-mode crash on an invalid option ID (all 2024, **OLD**) ([GitHub issues](https://github.com/monologue-tool/monologue/issues)). DATA.
- AI talk: none found on the itch page.

### Inferences
- For a solo tool, the HN path that works is a **technical angle** (how it was built) plus a **niche community seeded first**. Loreline's first plain link got 5 points; the engineering-framed Show HN got 75; the front page came later from an organic resubmission. Generic "I made a dialogue editor" Show HNs did not appear at all in 2024–2026, so there is no evidence they work.
- itch.io gives presence but little proof. Even well-liked tools collect single-digit ratings, so itch ratings are a weak traction signal for this category.
- Users of these tools most often complain about the same few things: data safety (lost work, corruption), weak export or deploy paths, maintenance gaps, and engine-version support (Godot 4.x, Apple Silicon).

### Gaps
- **Reddit (r/gamedev, r/godot, r/Unity3D, r/IndieDev): blocked**, so there are no upvote or comment numbers for "I made a dialogue editor" posts. The only Reddit-related item found was an older r/godot thread via a mirror ([libredd.it](https://libredd.it/phxk8h), date unknown).
- No Product Hunt launch for a dialogue editor was found. Yoroll's upvote count was not shown.
- Arrow's and ChatMapper's launch histories (dates, posts) were not found.

---

## Q3. How do AI-native narrative tools position themselves, and what do game developers say about AI-written dialogue?

### Takeaway
AI-native tools now present AI as **reviewable assistance under author control** ("AI proposes. You decide."; "review AI drafts"; on-device models; bring your own key). They avoid "AI writes your game". The big AI NPC vendors (Inworld, Convai, Charisma) have **moved away from game NPCs** toward voice and inference, enterprise 3D/XR, and AI film production. Developer sentiment is strongly negative and getting worse. In GDC's November 2026 report, 55% of respondents say generative AI is hurting the industry. In January 2026, 63% of design and narrative respondents held negative views. Players punish undisclosed AI text (Suzerain's expansion went "Mostly Negative", Dec 2026). Meanwhile about half of new Steam releases now carry an AI disclosure.

### Cited Findings

**How AI-native and AI-adjacent tools position AI**
- ChatMapper: "AI proposes. You decide."; reviewable edits; a revision saved before any change; bring your own provider ([chatmapper.com](https://www.chatmapper.com/)). VENDOR MARKETING.
- NPCs AI Studio: generated text appears "as candidates that the author reviews before adoption"; manual authoring works offline without an API key ([GitHub](https://github.com/koronto11/ludo-npc-ai)). VENDOR MARKETING.
- Talebuddy: "The free AI runs on your device." ([talebuddy.io](https://talebuddy.io/for-game-creators)). VENDOR MARKETING.
- Eposyne: pitches "constraint-validated narrative decisions" and claims to be the only tool covering authoring through runtime "with on-device AI". Its own editor's note admits on-device Director "is not yet available" ([Eposyne](https://www.eposyne.com/insights/best-narrative-design-tools/)). VENDOR MARKETING.
- Arete DiaQuest (Unreal/Fab): a built-in MCP server "lets AI assistants help write dialogue and quests". This comes from a web-search summary of Fab listings; the listing itself was not opened, so it is lower confidence ([Fab search results](https://www.fab.com/listings/cf31df49-a1d4-4392-9d71-aeadb8de8308)). VENDOR MARKETING.
- Inworld now sells "models and inference for consumer applications", and the homepage does not mention games ([inworld.ai](https://inworld.ai/)). Convai: "Expert AI for 3D environments", with an enterprise training and XR focus ([convai.com](https://convai.com/)). Charisma.ai redirects to an AI production studio, "Human creativity, accelerated by AI" ([charismatic.studio](https://charismatic.studio/)). DATA (observed positioning).
- The opposite stance is advertised too. Dialogue Tree Architect states "No generative AI was used" ([itch](https://alga93.itch.io/dialogue-tree-architect)). Loreline's author uses AI for code but "reject[s] AI-generated assets or content" ([itch](https://jeremyfa.itch.io/loreline-writer)). itch.io shows "AI Disclosure" tags such as "AI Assisted" ([suns0ft](https://suns0ft.itch.io/free-interactive-dialogue-editor)). DATA.

**Developer surveys (DATA)**
- **GDC State of the Game Industry 2026 (January edition)**, more than 2,300 professionals:
  - 52% say generative AI is having a negative impact, up from 30% the year before and 18% the year before that. About 7% say positive (13% in 2025).
  - 36% use generative AI at work: 30% at studios, 58% at publishing, support and marketing firms.
  - Negative views by discipline: visual and technical art 64%, **game design and narrative 63%**, programming 59%.
  - Uses among AI users: research/brainstorming 81%, daily tasks such as email 47%, code 47%, prototyping 35%. No figure for creative writing.
  - [GDC, Beth Elderkin, 2026](https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/).
- **GDC State of the Game Industry: November 2026**:
  - 40% use generative AI (36% last year); 57% of adopters use it daily.
  - **55% negative** ("54% last year"), 35% mixed, 8% positive. QA and community support are 76% negative.
  - "There remains large opposition to using generative AI tools for creative or player-facing features."
  - The GDC page gives no sample size; TheClick reports "more than 2,600 respondents" ([GDC](https://gdconf.com/state-of-the-game-industry-november-2026/); [TheClick, 15 Nov 2026](https://www.theclick.gg/gdc-2026-ai-survey-game-developers/); [PC Gamer, 14 Nov 2026](https://www.pcgamer.com/software/ai/40-percent-of-game-developers-use-generative-ai-according-to-a-new-report-but-more-than-half-reckon-the-technology-has-a-negative-impact-on-the-games-industry/)).
  - **Conflict:** the November report calls last year's figure 54%, but the January report published 52%. The two editions may use different bases; this is unresolved.

**Steam disclosure trend (DATA, third-party analyses of SteamDB, not Valve figures)**
- 49.9% of new Steam releases in October 2026 disclosed AI content, up from 1.7% in January 2024 ([GadgetReview](https://www.gadgetreview.com/49-9-of-all-new-games-released-on-steam-in-october-disclosed-using-ai-content-up-from-1-7-of-games-in-january-2024); originally shared by a Reddit user, ~63,600 games analysed).
- About 1 in 5 Steam games released in 2025 used generative AI: 7,818 titles, 7% of the library ([Tom's Hardware](https://www.tomshardware.com/video-games/pc-gaming/1-in-5-steam-games-released-in-2025-use-generative-ai-up-nearly-700-percent-year-on-year-7-818-titles-disclose-genai-asset-usage-7-percent-of-entire-steam-library)).

**Backlash cases tied to AI-written narrative (EXPERT OPINION / reporting)**
- **Suzerain: The Neutral Lens** (released 3 Dec 2026). The expansion became "Mostly Negative" after reviewers objected to undisclosed generative AI used for "supplementary narrative content". The director apologised: "I am sorry that the experience fell short of those standards." He said core dialogue was human-written but some AI material shipped without proper review ([GamingOnLinux, 8 Dec 2026](https://www.gamingonlinux.com/2026/12/after-complaints-about-ai-the-game-director-for-suzerain-apologises-and-confirms-its-use/)).
- **Saber Interactive's Rideshare Stimulator** (Aug 2026). A former lead writer said on Bluesky that she was replaced by ChatGPT. Saber said "Neither Saber nor Unigine have replaced any writers with AI", but acknowledged AI use for its "infinite" passengers. The CEO later apologised privately for publicly insulting her ([PC Gamer](https://www.pcgamer.com/software/ai/saber-interactive-denies-replacing-writer-with-chatgpt-on-its-new-driving-game-but-says-it-will-use-ai-as-the-number-of-passengers-in-the-game-is-infinite/); [VGC](https://www.videogameschronicle.com/news/saber-ceo-privately-apologies-to-ex-writer-after-publicly-insulting-her-as-studios-ai-disclosure-is-added-to-steam/)).

### Inferences
- In this category, "AI writes your dialogue" is a liability with the core audience of designers and narrative writers (63% negative). The positioning that is spreading is human-in-control: optional, reviewable, local or bring-your-own-key AI, plus visible disclosure. Tools also signal "No generative AI" as a selling point.
- The retreat of the AI NPC vendors from games leaves deterministic, authored dialogue tools (Dialogue Forge's category) less exposed to "AI will replace this" competition than they looked in 2023–2024. AI shows up instead as a feature inside editors (ChatMapper copilot, MCP servers in plugins).
- Usage keeps rising (36% → 40%; about half of new Steam releases disclose AI) while sentiment falls. So a meaningful minority will want AI help even though the vocal community is hostile. That favours opt-in AI rather than either default-on AI or a flat refusal.

#### Implications for Dialogue Forge
- **Name collision:** two other itch.io tools use "Dialogue Forge": Minoqi's paid $9.99 desktop tool (2024) and suns0ft's free "nexus dialogue forge" ([Minoqi](https://minoqi.itch.io/dialogue-forge); [suns0ft](https://suns0ft.itch.io/free-interactive-dialogue-editor)). This affects search, itch discoverability and brand clarity.
- **ChatMapper Cloud is now the nearest well-resourced rival.** It is browser-based, has a free tier capped at 3 projects and 300 nodes, imports from rival tools, and has an AI copilot. Dialogue Forge's "no account, free, plain JSON" message contrasts directly with ChatMapper's caps and subscriptions.
- **Arrow and Dialogue Designer are both stalled** (no Arrow release since July 2025; Dialogue Designer dormant since 2022, with stranded users buying converters). Their users are a reachable audience if Dialogue Forge offers imports or migration guides.
- **Launch channels:** the only proven HN pattern in this category is a technical "how it's built" Show HN after seeding a niche community. itch ratings will stay small, so they make weak social proof.
- **Recurring user pain to answer:** data safety (lost work, corruption), clear export and deploy paths, Godot 4.x and Apple Silicon support, and visible maintenance.
- **AI stance:** if any AI is added, opt-in, reviewable and bring-your-own-key matches market norms. Explicit "no AI-generated content" disclosures are also a recognised trust signal. Either choice is a pricing/upkeep question under project rules.

### Gaps
- One secondary source claims narrative design ranked last (1%) when respondents were asked which disciplines see value in AI. The original source was not identified, so this is **unverified** and excluded above.
- A claim that AI-disclosed games make up about 40% of 2026 Steam releases but only about 12% of reviews came from a search summary and was not verified at source.
- No survey isolates attitudes to **AI-written dialogue** specifically. The GDC questions cover generative AI broadly.
- No developer comments on ChatMapper's AI copilot or NPCs AI Studio were found. Reddit, where such comments would likely appear, was blocked.
