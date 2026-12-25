# Listings: GitHub lists, AlternativeTo, itch.io, engine stores

**Updated:** 25 Dec 2026 · **Tracking:** MK-30 (listings), MK-17 (itch.io), B-11 (license), 1.8-08 (engine stores, §6–8), MK-38 (names) in [release-roadmap.xlsx](../planning/release-roadmap.xlsx)

Ready-to-paste text for each listing, plus each site's rules (checked 16 Dec 2026). The copy restates what the site already says: change [the landing FAQ](../../components/organisms/LandingPage/landingContent.ts) or [/compare](../../app/compare/page.tsx) first if a fact changes.

**License: FSL-1.1-MIT since v1.6.2** (B-11, decided 16 Dec 2026). It's source-available, not open source: anyone can use and change the code for anything except a competing commercial product, and each version becomes MIT two years after release. Say "source-available", never "open source", in listings, and skip lists that only take open-source tools.

| Where | Reach | Fits today? | Effort |
| --- | --- | --- | --- |
| [ellisonleao/magictools](https://github.com/ellisonleao/magictools) | 18k stars; PRs merged within a day or two | Yes | 1 pull request |
| [tajmone/awesome-interactive-fiction](https://github.com/tajmone/awesome-interactive-fiction) | 232 stars, active | Yes | 1 issue |
| [Roobyx/awesome-game-design](https://github.com/Roobyx/awesome-game-design) | 737 stars, active | **No.** Its rules say "Free and open-source tools only", and FSL isn't open source. Revisit if a version turns MIT | — |
| [AlternativeTo](https://alternativeto.net/faq) | Large directory | Yes | 20 min form; review queue of "several thousand apps", no date given |
| [itch.io](https://itch.io/docs/creators/getting-started) | Large indie audience | Yes, but link-only pages aren't indexed (see below) | 1–2 h |

Lists checked and skipped: Calinou/awesome-gamedev (free and open-source software only, no narrative section), FronkonGames/Awesome-Gamedev (articles, not tools), everestpipkin/tools-list (inactive since Aug 2024), sergree/awesome-visual-novels (a personal reading list).

---

## 1. magictools (pull request)

Rules ([README](https://github.com/ellisonleao/magictools#submission-rules)): game dev only, HTTPS, alphabetical order, a license tag at the start. Repos need 100+ stars, so link the website, not the repo.

**Where:** `README.md` → *Code* → *Engines and Frameworks* (where Ink and Twine are), between `DEM Net Elevation API C#` and `Diligent Engine`.

**Line to add:**

```markdown
- :free: [Dialogue Forge](https://dialogueforge.org/?utm_source=magictools&utm_medium=referral) - Browser-based visual editor for branching game dialogue: variables, conditions, quests and in-editor preview, exporting plain JSON for Unity, Godot, Unreal or any engine. No account needed; commercial use included.
```

`:free:` is accurate while everyone is on Free. Once Pro opens, `:money_with_wings:` (Partially Free) is the matching tag.

**Pull request title:** `Add Dialogue Forge to Code > Engines and Frameworks`

**Pull request body** (their template's two questions):

```markdown
**Why do you think the link is worth adding on this list?**
Dialogue Forge is a free, browser-based editor for branching game dialogue. You build conversations as a node graph with variables, conditions and quests, play them in the editor, and export one plain JSON file that Unity, Godot, Unreal or a custom engine can read, with no runtime library to adopt. This section already lists narrative tools such as Ink and Twine; this adds a visual, engine-agnostic dialogue editor. Disclosure: I make it.

**Does this project has any License?**
Yes: the Functional Source License 1.1 with an MIT future license (FSL-1.1-MIT, https://github.com/nikatopu/dialogue-forge/blob/main/LICENSE.md). It's source-available: the code can be used and changed for anything except a competing commercial product, and each version becomes MIT two years after release. The hosted editor is free to use, including for commercial games.
```

## 2. awesome-interactive-fiction (issue)

The maintainer accepts suggestions as issues ("The repository issues can be freely used to propose new links"). The list is built from AsciiDoc, so an issue is simpler than a pull request.

**Issue title:** `Suggestion: Dialogue Forge for IF Authoring Tools`

**Issue body:**

````markdown
Dialogue Forge (https://dialogueforge.org/) is a free, browser-based visual editor for branching dialogue in games and interactive fiction. Writers build conversations as a node graph with variables, conditions and quests, play them in the editor, and export plain JSON that any engine or runtime can read. No account is needed.

It might fit IF Authoring Tools, between Dialog and Hugo:

```asciidoc
== Dialogue Forge

* https://dialogueforge.org/[dialogueforge.org^]

Free, browser-based visual editor for branching dialogue: build conversations as a node graph with variables and conditions, play them in the editor, and export plain JSON for any game engine.
```

Disclosure: I make Dialogue Forge. Thanks for maintaining the list.
````

## 3. awesome-game-design (not eligible with FSL)

Kept for reference. With FSL-1.1-MIT the code isn't open source, so this list's rules exclude it. Versions turn MIT two years after release; resubmit then, or if the license changes.

Rules ([contribution guidelines](https://github.com/Roobyx/awesome-game-design/blob/master/.github/CONTRIBUTING.md)): "Free and open-source tools only. No paid products or promotional content." One entry per pull request, added at the **bottom** of the section, in the format `- [Title](link) - Short description.`, kept short and neutral.

**Where:** `README.md` → *Narrative Design Tools*, last line.

```markdown
- [Dialogue Forge](https://dialogueforge.org/) - Browser-based node editor for branching game dialogue that exports plain JSON.
```

**Pull request title:** `Add Dialogue Forge to Narrative Design Tools`, then tick their checklist.

## 4. AlternativeTo

How it works ([FAQ](https://alternativeto.net/faq)):
1. Sign up and verify your email.
2. Top-right menu → **Suggest new application**.
3. Fill in the fields below and submit.

Submitting is free. The queue holds "several thousand apps" with no date given. A paid priority review takes 1–2 business days, and paying doesn't buy approval. Once approved, you can request developer access to edit the page directly. Descriptions may not contain links or email addresses: the website goes in its own field.

| Field | Value |
| --- | --- |
| Name | Dialogue Forge |
| Website | https://dialogueforge.org/ |
| Platforms | Online / Web |
| License | Free + Proprietary (FSL is source-available, not open source). Switch to Freemium when Pro opens |
| Alternative to | Twine, articy:draft, Arcweave, Yarn Spinner, Ink (whichever exist on the site) |
| Tags | dialogue-editor, branching-narrative, narrative-design, game-development, interactive-fiction, visual-novel, node-editor, game-writing |
| Icon | `docs/brand/icon-round-1080.png` (square, transparent; they suggest 280×280 or bigger) |
| Screenshots | `docs/brand/screenshots/` (01, 02, 04 and 06 cover the most ground) |

**Short description:**

> Free, browser-based visual editor for branching game dialogue that exports plain JSON for any engine.

**Description:**

> Dialogue Forge is a free visual editor for branching game dialogue that runs in the browser. Build conversations as a node graph: character lines, player choices, conditions and variables, quests with stages, and chapters. Play any conversation in the editor to test every path, let the validator catch dead ends and broken conditions, then export one plain JSON file that Unity, Godot, Unreal or your own engine can read, with no runtime library to adopt.
>
> No account is needed: projects are saved in your browser, and signing in with Google or GitHub adds cloud projects that sync between devices. The free plan includes commercial use, and you keep full ownership of your dialogue.
>
> Features: node-based branching editor; typed variables (numbers, booleans, strings, lists and objects) with a visual condition builder and variables inside dialogue text; a character library with portraits per emotion and voice-over line IDs; quests, chapters and a script-style Timeline view; in-editor preview and validation; six themes, light and dark; works on desktop, tablet and phone.

## 5. itch.io

**Read this first.** itch.io staff say a page that only links to another website is allowed, but "you may not get indexed in our search and browse pages" ([admin reply](https://itch.io/t/708156/on-itchio-is-it-okay-to-post-a-game-that-is-primarily-a-link-to-an-external-site)). The [quality guidelines](https://itch.io/docs/creators/quality-guidelines) also ask creators not to upload only a link. To appear in itch's Tools listings, give the page something to download:

- **Now:** a `dialogue-forge-sample-projects.zip`. In the editor, open the Visual Novel Example demo and each of the nine templates (NPC Conversation, Quest Giver, Merchant, Combat Encounter, Companion Dialogue, Tutorial Sequence, Cutscene, Multi-Entry RPG, Quest Chain), choose Export JSON for each, zip the `.forge.json` files, and add a short `README.txt` saying what they are and linking the guide. **Made 16 Dec 2026 from v1.6.2:** [`docs/marketing/itch/dialogue-forge-sample-projects.zip`](itch/dialogue-forge-sample-projects.zip) (17 KB). Its README links to the editor and the guide's JSON section, tagged `utm_source=itch&utm_campaign=sample-projects`. Remake it when a release changes a template or the export format.
- **Later (B-12):** a playable HTML5 build of the editor, so people can try it on itch. That needs a separate local-only build, which is engineering work.

**Steps:**
1. itch.io → Dashboard → **Create new project**.
2. Fill in the fields below.
3. Save as **Draft**, check the page, then set it to **Public**.

| Field | Value |
| --- | --- |
| Title | Dialogue Forge |
| Project URL | https://nicolaeus.itch.io/dialogue-forge (live since 16 Dec 2026) |
| Short description or tagline | Free visual editor for branching game dialogue. Export clean JSON to Unity, Godot, Unreal or any engine. |
| Classification | Tools |
| Kind of project | Downloadable (the sample-projects zip) |
| Release status | Released |
| Pricing | No payments |
| Uploads | `docs/marketing/itch/dialogue-forge-sample-projects.zip`, display name "Sample projects (.forge.json)", type **Other**, no platform boxes ticked (it isn't a program) |
| Cover image | `docs/brand/itch-cover-1260x1000.png` (630×500 ratio, 2× size) |
| Screenshots | `docs/brand/screenshots/01`–`05` (see below) |
| Tags | Pick from itch's suggestions, up to 10: dialogue, narrative, branching, visual-novel, interactive-fiction, godot, unity, unreal-engine, json, game-development |
| Links | Website https://dialogueforge.org/?utm_source=itch&utm_medium=referral&utm_campaign=listing · Guide https://dialogueforge.org/how-to-use · Roadmap https://dialogueforge.org/roadmap |

**Screenshots:** in [`docs/brand/screenshots/`](../brand/screenshots/), 2880×1620 (16:9), taken from v1.6.2 on 16 Dec 2026. Upload them in this order; itch recommends 3–5, so 06 is optional:

| File | Shows |
| --- | --- |
| `01-editor.png` | The Visual Novel Example demo on the canvas, with a line open in the Inspector (dialogue, emotion, portrait, voice) |
| `02-preview.png` | Preview at a choice: variables and quest state on top, one choice locked with its reason |
| `03-conditions.png` | Quest Chain filtered to chapter 3, with a choice's quest condition in the Inspector |
| `04-quest-map.png` | The quest map for Mara's Ring: stages, what moves the quest, which choices check it |
| `05-timeline.png` | The Timeline reading a flow like a script, with each choice's condition |
| `06-characters.png` | The character library: portrait, colour, tags, emotion portraits, voice |

To retake them after the interface changes, capture at a 1440×810 window at 2× pixel density, with analytics off (a local build with `NEXT_PUBLIC_ANALYTICS_KEY` empty). `public/preview.jpg` predates v1.6, so don't reuse it.

**Description:**

> **Branching dialogue, forged in your browser.**
>
> Dialogue Forge is a free visual editor for branching game dialogue. Build conversations as a node graph, test every path in the editor, and export one plain JSON file your engine can read: Unity, Godot, Unreal or your own.
>
> **[Open the editor](https://dialogueforge.org/editor?utm_source=itch&utm_medium=referral&utm_campaign=listing)**: no account, no install.
>
> **What you get**
> - Character, Branch, Trigger, Set Variable, Jump and End nodes on an infinite canvas
> - Variables (numbers, booleans, strings, lists, objects) with a visual condition builder, and `{variables}` inside dialogue text
> - A character library with portraits per emotion and voice-over line IDs
> - Quests with stages, chapters, and a Timeline that reads any flow like a script
> - Preview any conversation, watch variables change, and let the validator catch dead ends
> - One engine-agnostic JSON file with no runtime library, documented in the [guide](https://dialogueforge.org/how-to-use)
>
> **Free, commercial use included.** You own your dialogue. Projects stay in your browser; sign in with Google or GitHub for cloud projects across devices.
>
> **In this download:** the demo project and the nine built-in templates as `.forge.json` files, to open in the editor or read from your engine.
>
> Not sure it's the right tool? Here's an honest [comparison with Twine, Ink, Yarn Spinner and Arcweave](https://dialogueforge.org/compare).

### Page theme (Edit theme)

Colours are the site's dark theme (`app/global-css/theme.css`) converted to hex, so the page looks like the editor people click through to.

| Setting | Value | Why |
| --- | --- | --- |
| BG | `#020306` | The app's dark background |
| BG 2 | `#03050b` | The app's card colour; almost the same, so the page reads as one dark surface |
| Text | `#e8ebf1` | The app's foreground (17:1 on BG 2) |
| Link | `#438aff` | The theme's lighter brand blue for dark backgrounds (about 6:1 on BG 2); the main blue `#0a70ff` only just passes 4.5:1 |
| More options: button colours, if offered | `#0a70ff` background, `#fafafa` text | The app's primary button |
| Font | Inter if the list has it (closest to the site's Geist); otherwise keep Lato | |
| Size | Large | |
| Screenshots | Auto | |
| Banner | `docs/brand/itch-banner-1920x480.png` | 960×240 at 2×, made for itch's 960 px column |
| Background | None | The solid BG is enough |

### Release Announcements post (once the page is public)

Board: [Release Announcements](https://itch.io/board/10022/release-announcements). The board's rules: each topic needs a link to the itch.io page, a quick summary and at least one embedded image or video. Low-effort or link-only posts are locked and removed, self-promotion should stay "reasonable" (post this once and don't bump it), and asking for votes gets you banned. Treat it as a conversation: reply to every comment.

**Title:** `Dialogue Forge: a free, browser-based editor for branching game dialogue`

**Body** (embed images with the editor's image button, not as links):

> Hi! I've been building Dialogue Forge, a free editor for branching game dialogue that runs in your browser, and it now has a page here: https://nicolaeus.itch.io/dialogue-forge
>
> *[embed `docs/brand/itch-cover-1260x1000.png`]*
>
> You lay out conversations as a node graph, test them in the editor, and export one plain JSON file that your engine reads like any other data. There's no runtime library to adopt.
>
> **What you can do with it**
> - Write character lines, player choices, triggers for your game, variable changes and jumps on an infinite canvas
> - Gate choices behind variables or quest stages, then play the conversation in the editor. Locked choices show why they're locked
> - Keep a cast: portraits per emotion, voice-over line IDs and voice notes
> - Track quests through stages, split long stories into chapters, and read any flow top to bottom in the Timeline
> - Export JSON documented in the guide, with notes for Unity, Godot and Unreal
>
> *[embed `docs/brand/screenshots/02-preview.png`]*
>
> **In the download:** the demo project and the 9 built-in templates as `.forge.json` files, so you can see the format before you try the editor, or open them in it.
>
> **Free, commercial use included.** No account needed: projects stay in your browser, and you only sign in (Google or GitHub) if you want them on more than one device. The source is on GitHub under FSL, and each version becomes MIT two years after release.
>
> **What it doesn't do yet:** real-time collaboration (it's on the roadmap), and there are no engine plugins, so you write a small loader for the JSON. If either is a deal-breaker for you, I'd like to know.
>
> **A question for you:** how do you handle branching dialogue in your current project: a tool, a spreadsheet, or straight in code? It's a small project, so the roadmap follows what people actually need.
>
> Try it in the browser: https://dialogueforge.org/editor?utm_source=itch&utm_medium=community&utm_campaign=release-announcement

---

## 6. Godot Asset Store (Dialogue Forge for Godot)

**Where:** [store.godotengine.org](https://store.godotengine.org), signed in as the publisher. It replaces the old Asset Library, which goes read-only (research §4.8). **Submit after v1.7.0 is on production**, so every link in the README works.

**The store's rules** ([guidelines](https://store.godotengine.org/guidelines/), checked 24 Dec 2026), and how the listing meets them:

| Rule | This listing |
| --- | --- |
| The licence matches and ships inside the download, with a copyright line | `addons/dialogue_forge/LICENSE`: MIT, "Copyright (c) 2026 Nikoloz Topuridze" |
| The description is more than a URL | The text below |
| Tags aren't the asset's name | `dialogue`, `branching-dialogue`, `dialogue-system`, `narrative`, `visual-novel`, `rpg` |
| A 16:9 thumbnail, not dominated by text | [store/godot-thumbnail-1920x1080.png](store/godot-thumbnail-1920x1080.png): the editor, and the sample scene playing it. Source: [store/godot-thumbnail.html](store/godot-thumbnail.html) |

**Before submitting:**
1. Tag the release in the plugin repository, so the download is a fixed version: `git tag v0.1.0 && git push origin v0.1.0`, then a GitHub release named "0.1.0".
2. The release ZIP leaves out `tests/`, `.github/`, `docs/` and `project.godot` (`.gitattributes` export-ignore), so it holds `addons/dialogue_forge`, the sample and the licence.

**Name:** Dialogue Forge for Godot

**Short description:**

```text
Play branching dialogue written in the free Dialogue Forge editor: lines, choices with conditions, variables, quests and triggers, with signals for your own UI.
```

**Description:**

```text
Dialogue Forge for Godot plays dialogue written in Dialogue Forge (dialogueforge.org), a free visual editor for branching game dialogue that runs in the browser.

Write the conversation as a graph, test it in the editor's Preview, export a .forge.json and drop it into your project. Add a DialogueForgeRunner node, set its Dialogue property to the file and connect its signals: line_shown gives you the speaker, the text and the choices, and your scene draws them however you like.

What it plays:
- Lines, with speakers, emotions, colours and portraits from the character library
- Choices, with their conditions (locked choices are listed, so you can show them greyed out)
- Variables, {variable} interpolation in text, and Set Variable nodes
- Quests and their stages
- Jumps and several entry points (Start nodes)
- Triggers for music, animation and game events, at their timing: immediate, before the next line, or after it

Pure GDScript, no dependencies, Godot 4.3 and later. Save and load the dialogue state with your game. A sample scene plays the editor's demo project.

It follows the Dialogue Forge runtime spec and passes the same 367 shared test cases as the Unity package and the npm package, so a dialogue plays the same in each.

Guide: https://dialogueforge.org/guides/godot
Source and issues: https://github.com/nikatopu/dialogue-forge-godot
MIT licence.
```

**Category:** Tools (or Scripts, if the store has no Tools category for addons). **Godot version:** 4.3 and later.

---

## 7. OpenUPM (Dialogue Forge for Unity)

**Where:** [openupm.com/packages/add](https://openupm.com/packages/add/). OpenUPM requires "The package must be open-source and hosted on GitHub" ([docs](https://openupm.com/docs/adding-upm-package.html)): MIT on GitHub qualifies. It builds a version from each Git tag, so **tag first**: `git tag v0.1.0 && git push origin v0.1.0` in the Unity repository. Submit after v1.7.0 is on production.

| Field | Value |
| --- | --- |
| Repository | `https://github.com/nikatopu/dialogue-forge-unity` |
| Package name | `org.dialogueforge.unity` (read from `package.json`) |
| Display name | Dialogue Forge for Unity |
| Licence | MIT |
| Topics | Utilities, Scripting (whichever OpenUPM lists for runtime tools) |
| Hunter | Nikoloz Topuridze |

**Description** (OpenUPM shows the `package.json` description, then the README):

```text
Play branching dialogue written in Dialogue Forge (dialogueforge.org): lines, choices, conditions, variables, quests and triggers. Load a .forge.json export as a TextAsset and subscribe to C# events. Passes the Dialogue Forge runtime spec's shared test cases.
```

Once it's live, add the OpenUPM install line to the Unity README and /guides/unity:

```text
openupm add org.dialogueforge.unity
```

No Unity Asset Store listing for now (1.8-08 note): it requires Unity's standard EULA instead of MIT.

---

## 8. npm (dialogue-forge)

**Where:** npm, from `packages/dialogue-forge` in this repository. The unscoped name `dialogue-forge` was free on 25 Dec 2026 (`npm view dialogue-forge` → 404); `@magicborn/dialogue-forge` is someone else's package (MK-38).

**Publish** (after v1.7.0 is on production, so the README's links to `blob/main` work):

```bash
npm login                      # once, as the owner
cd packages/dialogue-forge
npm test                       # the 367 shared cases
npm publish --access public    # runs the build first (prepublishOnly)
```

The listing is the package's own `package.json` and README:

| Field | Value |
| --- | --- |
| Name | `dialogue-forge` |
| Description | Play Dialogue Forge exports (.forge.json) in JavaScript and React: lines, choices, conditions, variables, quests and triggers. |
| Keywords | dialogue, dialogue-system, branching-dialogue, visual-novel, game-dev, react, interactive-fiction, dialogue-forge |
| Homepage | https://dialogueforge.org/guides/react |
| Repository | github.com/nikatopu/dialogue-forge, directory `packages/dialogue-forge` |
| Licence | MIT |

