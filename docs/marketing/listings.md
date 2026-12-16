# Listings: GitHub lists, AlternativeTo, itch.io

**Updated:** 16 Dec 2026 · **Tracking:** MK-30 (listings), MK-17 (itch.io), B-11 (license) in [release-roadmap.xlsx](../planning/release-roadmap.xlsx)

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
| Screenshots | The 3–5 from the itch.io section |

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

- **Now:** a `dialogue-forge-sample-projects.zip`. In the editor, open the Visual Novel Example demo and each of the nine templates (NPC Conversation, Quest Giver, Merchant, Combat Encounter, Companion Dialogue, Tutorial Sequence, Cutscene, Multi-Entry RPG, Quest Chain), choose Export JSON for each, zip the `.forge.json` files, and add a short `README.txt` saying what they are and linking the guide.
- **Later (B-12):** a playable HTML5 build of the editor, so people can try it on itch. That needs a separate local-only build, which is engineering work.

**Steps:**
1. itch.io → Dashboard → **Create new project**.
2. Fill in the fields below.
3. Save as **Draft**, check the page, then set it to **Public**.

| Field | Value |
| --- | --- |
| Title | Dialogue Forge |
| Project URL | `<your-itch-name>.itch.io/dialogue-forge` |
| Short description or tagline | Free visual editor for branching game dialogue. Export clean JSON to Unity, Godot, Unreal or any engine. |
| Classification | Tools |
| Kind of project | Downloadable (the sample-projects zip) |
| Release status | Released |
| Pricing | No payments |
| Uploads | `dialogue-forge-sample-projects.zip` |
| Cover image | `docs/brand/itch-cover-1260x1000.png` (630×500 ratio, 2× size) |
| Screenshots | 3–5 (see below) |
| Tags | Pick from itch's suggestions, up to 10: dialogue, narrative, branching, visual-novel, interactive-fiction, godot, unity, unreal-engine, json, game-development |
| Links | Website https://dialogueforge.org/?utm_source=itch&utm_medium=referral&utm_campaign=listing · Guide https://dialogueforge.org/how-to-use · Roadmap https://dialogueforge.org/roadmap |

**Screenshots** (1280×720 or larger; close the cookie banner first; `public/preview.jpg` predates v1.6, so don't reuse it):
1. A project on the canvas: the Visual Novel Example demo, or the Quest Chain or Multi-Entry RPG template.
2. Preview mid-conversation, with a choice locked by a condition.
3. The character library with portraits.
4. The quest map or the Timeline.
5. The export, showing the JSON.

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

### Release Announcements post (once the page is public)

Board: [Release Announcements](https://itch.io/board/10022/release-announcements). Each topic must include a link to the itch.io page, a quick summary, and at least one embedded image or video. Low-effort or link-only posts are removed.

**Title:** `Dialogue Forge: a free visual editor for branching game dialogue`

**Body:**

> Hi! I made Dialogue Forge, a free browser-based editor for branching dialogue: <itch page link>
>
> You build conversations as a node graph (lines, choices, conditions, variables, quests), play them in the editor to test every path, and export one plain JSON file your engine reads, whether that's Unity, Godot, Unreal or your own. No account, and commercial use is free.
>
> The download has the demo and the built-in templates as JSON, so you can see the format before you try it.
>
> <embed the cover or a screenshot>
>
> I'd love feedback from anyone writing branching dialogue right now: what's missing for your project?
