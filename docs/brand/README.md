# Brand

The full guide is [brand-guide.pdf](brand-guide.pdf) (7 pages, Aug 2026). This page is the same rules as text, plus the asset files and ready-to-paste copy.

## The short version

|                |                                                              |
| -------------- | ------------------------------------------------------------ |
| **Name**       | Dialogue Forge: two words                                     |
| **One-liner**  | Free, zero-setup visual dialogue editor for game developers. |
| **Tagline**    | Branching dialogue, forged in your browser.                  |
| **Proof line** | Free · No signup · Exports to any engine                     |
| **Site**       | [dialogueforge.org](https://dialogueforge.org)               |

## Logo

There are two marks. Both are current, and the difference is on purpose:

- **App icon**: the node mark (one node branching to two) on an indigo rounded square. Use it for the app icon, social avatars and anywhere the brand stands alone.
- **Product lockup**: a simpler workflow glyph next to the "Dialogue Forge" wordmark. Use it in the top bar and navigation.

Rules:

- **Clear space**: keep space equal to half the mark's height on every side.
- **Minimum size**: never render the mark below 16 px. The detail is lost.
- Both marks work on dark and light backgrounds.

### Files

| File | Size | Use |
| --- | --- | --- |
| [app-icon-1080.png](app-icon-1080.png) | 1080 × 1080 | Rounded-square icon on the dark background (`#0C0D13`). Store listings, slides, press. |
| [icon-round-1080.png](icon-round-1080.png) | 1080 × 1080 | Circular icon, transparent corners. Avatars on platforms that don't crop. |
| [profile-picture-1080.png](profile-picture-1080.png) | 1080 × 1080 | Full-bleed indigo square. Avatars on platforms that apply their own circle mask (X, Bluesky, Instagram). |
| [banner-x-1500x500.png](banner-x-1500x500.png) | 1500 × 500 | X header. |
| [banner-bluesky-1500x500.png](banner-bluesky-1500x500.png) | 1500 × 500 | Bluesky header. Currently the same image as the X banner. |
| [brand-guide.pdf](brand-guide.pdf) | 7 pages | The source guide. |

The site's own icon and social card live in `app/icon.png` and `public/og-image.png`.

## Color

### Default palette (from the guide)

**Dark** is the primary brand surface.

| Token | Dark | Light |
| --- | --- | --- |
| Background | `#0C0D13` | `#FCFCFC` |
| Card | `#14151D` | `#F5F5F6` |
| Primary / accent | `#6366F1` | `#4F46E5` |
| Foreground | `#EEEEF2` | `#232430` |
| Border | white at 7% | light grey |

> **The code and the guide disagree.** The app defines its colors in OKLCH in [`app/global-css/theme.css`](../../app/global-css/theme.css), and the default theme doesn't match the hex values above:
>
> - Dark primary is `oklch(0.585 0.233 260)`. That is hue 260, bluer than the guide's indigo `#6366F1`, which is about `oklch(0.585 0.204 277)`.
> - Dark background is `oklch(0.094 0.013 265)`. That is darker than `#0C0D13`, which is about `oklch(0.161 0.013 277)`.
>
> Pick one as the source of truth and update the other. The app icon and banners use the guide's indigo.

### Theme family

Five more palettes ship alongside Default, each in light and dark. Primary colors as defined in `theme.css`:

| Theme | Dark primary | Light primary |
| --- | --- | --- |
| Ocean | `oklch(0.68 0.18 220)` | `oklch(0.52 0.145 232)` |
| Forest | `oklch(0.72 0.16 155)` | `oklch(0.48 0.125 158)` |
| Midnight | `oklch(0.68 0.22 295)` | `oklch(0.51 0.215 295)` |
| Rose | `oklch(0.72 0.22 355)` | `oklch(0.535 0.205 358)` |
| Cyber | `oklch(0.8 0.24 125)` | `oklch(0.5 0.155 132)` |

The theme hex values in the root README (for example Ocean `#06b6d4`) don't match these tokens.

### Semantic accents

The canvas uses a separate set of accents to color-code nodes, actions and variables: indigo, blue, teal, green, amber, orange, red, rose, violet and magenta. They're the `--accent-*` tokens in `theme.css`. Use them on the canvas only, not for brand surfaces.

## Shape

The radius scale has a 10 px base (`--radius: 0.625rem`):

| sm | md | lg | xl | 2xl | 3xl | 4xl |
| --- | --- | --- | --- | --- | --- | --- |
| 6 | 8 | 10 | 14 | 18 | 22 | 26 |

## Typography

- **Geist Sans** for UI, headings and body.
- **Geist Mono** for code, JSON and data.
- No serif anywhere. The look is clean, technical and geometric.

| Style | Weight · size (px) |
| --- | --- |
| Heading 1 | 700 · 40 |
| Heading 2 | 600 · 28 |
| Heading 3 | 600 · 19 |
| Body | 400 · 16 |
| LABEL / CAPTION (uppercase) | 600 · 13 |

## Voice

**Plain and confident. Short sentences. No hype words.**

From the guide:

> The canvas is where you will spend hours. Pick a palette that does not fight you.

> Local first, cloud optional. No lock-in.

The four ideas the voice keeps coming back to: **local-first · engine-agnostic · no lock-in · zero setup**.

| Do | Don't |
| --- | --- |
| Say what it does: "Exports JSON your engine can read." | Hype words: revolutionary, game-changing, seamless, supercharge. |
| Show the graph, the export, the game running. | "Figma for dialogue": it implies real-time collaboration that doesn't exist yet. |
| Be honest about scope: "Official engine plugins are on the roadmap." | Claim "platform" before accounts, collaboration and runtimes all exist. |
| Write builder to builder. | Corporate tone, or slang that dates fast. |

## Ready-to-paste copy

**Short (under 160 characters):**

> Free visual editor for branching game dialogue. Build conversations as a node graph and export JSON for Unity, Godot, Unreal or any engine.

**Medium:**

> Dialogue Forge is a free, zero-setup visual editor for branching game dialogue. Build conversations as a node graph, preview every branch without leaving the editor, and export structured JSON for Unity, Godot, Unreal or your own runtime. No account needed. Sign in only if you want cloud saves.

**Long:**

> Dialogue Forge is a free visual dialogue editor for game developers, narrative designers and interactive-fiction writers. It runs in the browser with nothing to install and no signup.
>
> Conversations are built as graphs: Start nodes for each entry point, Character nodes for lines, and Action nodes for player choices, jumps, events and variable changes. Variables and conditions gate branches on game state ("only if gold ≥ 5"), and `{playerName}`-style tokens make lines react to it. The built-in preview plays any branch end to end, and live validation catches broken links before they ship.
>
> Projects save locally by default. An optional Google or GitHub account adds cloud saves for up to five projects. Exports are plain JSON, free for commercial use, with no lock-in.

## Links and handles

| Where | Handle / link |
| --- | --- |
| Website | [dialogueforge.org](https://dialogueforge.org) |
| X | [@ForgeDialogue](https://x.com/ForgeDialogue) |
| Bluesky | [@dialogueforge.bsky.social](https://bsky.app/profile/dialogueforge.bsky.social) |
| Instagram | [@dialogue.forge](https://www.instagram.com/dialogue.forge/) |
| YouTube | [@DialogueForgeTool](https://www.youtube.com/@DialogueForgeTool) (`@DialogueForge` is taken by someone else) |
| GitHub | [nikatopu/dialogue-forge](https://github.com/nikatopu/dialogue-forge): the editor, plus the npm package and the runtime spec |
| GitHub Discussions | [nikatopu/dialogue-forge/discussions](https://github.com/nikatopu/dialogue-forge/discussions): questions and showcase |
| Godot addon | **Dialogue Forge for Godot**: [nikatopu/dialogue-forge-godot](https://github.com/nikatopu/dialogue-forge-godot) |
| Unity package | **Dialogue Forge for Unity**: [nikatopu/dialogue-forge-unity](https://github.com/nikatopu/dialogue-forge-unity), package `org.dialogueforge.unity` |
| npm | [`dialogue-forge`](https://www.npmjs.com/package/dialogue-forge) (unscoped; `@magicborn/dialogue-forge` is an unrelated package) |
| Support | hello@dialogueforge.org |
| LinkedIn | Not created yet. Add the URL to [`lib/socialLinks.ts`](../../lib/socialLinks.ts) when it exists. |

### Names (MK-38)

Other things are called Dialogue Forge too: two itch.io tools, an npm package under another scope and an arXiv paper. So:

- **In listings, bios and store pages, write "Dialogue Forge (dialogueforge.org)"** the first time, so the name always comes with the site.
- **Plugins pair the brand and the engine:** "Dialogue Forge for Godot", "Dialogue Forge for Unity". Never just "Dialogue Forge" for a plugin.
- **The npm package is `dialogue-forge`**, described as "Play Dialogue Forge exports in JavaScript and React", so it reads as the runtime, not the editor.
