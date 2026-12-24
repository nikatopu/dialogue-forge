# Engine stores and tutorials beat social feeds

**Dialogue Forge marketing research · prepared 24 Dec 2026 for Nikoloz · contains Dialogue Forge's own analytics (aggregate counts, no personal data)**

The notes behind this report, with every source, are in [research-notes-2026-12/](research-notes-2026-12/). The strategy built on it is [marketing-strategy.md](marketing-strategy.md).

**How to read this report.** It keeps the evidence labels from the research notes. **[DATA]** means measured, either by the source or by a researcher through a public page or API. **[EXPERT OPINION]** means a named practitioner, analyst, journalist or roundup. **[VENDOR]** is a company's claims about its own product (VENDOR MARKETING), and that includes competitors' blogs. **[PLATFORM]** is a platform describing how it works. **[USER QUOTE]** is one user's opinion. **[OLD]** marks anything published before 24 Dec 2024. "Checked 24 Dec 2026" means a researcher read the page or API that day. The owner's analytics are cited as *(owner data)*: they are DATA from Dialogue Forge's own accounts, and nobody outside can check them. Where the notes say "not found", so does this report.

---

## Executive summary

**Dialogue Forge has a working product and a site that crawlers can read. What it lacks is outside proof, and in this category outside proof comes from engine ecosystems, not from social feeds.**

- **Your numbers.** The first clean month of analytics after the v1.4.5 tracking fix counts 142 people and 8 activated users. 30 people created a project, but only 11 built a branch *(owner data)*.
- **Your public footprint is small.** The tool has 5 GitHub stars, 4 Bluesky followers, a trailer with 13 views, and an itch.io page with no ratings or comments. The only third-party write-ups found are one awesome list and one aggregator, iTechGuides, which ranks it 23rd of 27 and gets some facts wrong (§1).
- **The tools that became default answers did it inside one engine.** Dialogue Manager, built by one person, has 63 reviews on the new Godot Asset Store, all positive, and ranks #2 of 1,871 assets there ([Godot Asset Store, checked 24 Dec 2026](https://store.godotengine.org/search/?sort=reviews_desc)). Its maker's beginner tutorial has 146,615 views ([YouTube, checked 24 Dec 2026](https://www.youtube.com/watch?v=UhPFk8FSbd8)).
- **Launch sites and short clips give small, short spikes.** Dialogue tools have scored 1–4 points on Hacker News, and the median Show HN gets 2. The same solo maker's Shorts get 1,513–3,704 views, against 20K–146K for his tutorials (§4).
- **Your lane is still open, but it is narrowing.** No tool combines free, visual, in the browser, engine-ready JSON and permissive runtimes. But StoryFlow (paid, desktop, MIT plugins) and the relaunched ChatMapper Cloud (browser, capped free tier) now hold parts of it. At least two other itch.io tools are also called "Dialogue Forge".

| # | Finding | Strongest evidence | Label |
| --- | --- | --- | --- |
| 1 | The site is ready, but the proof isn't there | Every page returns HTTP 200 and has canonicals, schema and llms.txt. The landing page has no UI screenshot, no engine code, no maker identity and no GitHub link ([dialogueforge.org, checked 24 Dec 2026](https://dialogueforge.org/)) | DATA |
| 2 | Engine catalogs decide which tool is the default | Dialogue Manager: 63 of 63 reviews positive, #2 store-wide. Dialogic 2 isn't listed in either Godot catalog. The next visual dialogue tools have 11 reviews each ([Godot Asset Store, checked 24 Dec 2026](https://store.godotengine.org/search/?query=dialogue&sort=reviews_desc)) | DATA |
| 3 | Godot is where a free visual tool faces the weakest incumbents | Yarn Spinner's GDScript runtime is alpha, paid and under a restrictive licence (YSPL) ([GitHub, checked 24 Dec 2026](https://github.com/YarnSpinnerTool/YarnSpinner-Godot-GDScript)). Dialogic has been alpha since Aug 2022 ([GitHub](https://github.com/dialogic-godot/dialogic/releases)). Godot made 47% of GMTK 2026 jam entries ([Game World Observer, 29 Jul 2026](https://gameworldobserver.com/2026/07/29/unity-is-no-longer-the-leader-godot-has-become-the-most-popular-engine-at-gmtk-game-jam-2026)) | DATA |
| 4 | Makers' own tutorials outperform posts and launches | Nathan Hoad's tutorials get 20K–146K views and his Shorts 1.5K–3.7K ([YouTube, checked 24 Dec 2026](https://www.youtube.com/channel/UCZrNPqjLoBUY66z1hPm8Qug/videos)). The median Show HN gets 2 points ([Daniel King, 23 Apr 2026](https://danfking.github.io/blog/2026/04/23/show-hn-by-the-numbers/)) | DATA |
| 5 | Other tools share the name | Minoqi's paid "Dialogue Forge" is #20 on itch's "dialogue" tag. junoworks' browser "Dialogue Forge" is #14 on "branching". There's an npm package `@magicborn/dialogue-forge`. An arXiv paper leads "dialogue forge" in one search index (§1.9) | DATA |
| 6 | The core audience is hostile to generative AI | 63% of design and narrative respondents view generative AI negatively ([GDC, Jan 2026](https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/)). Suzerain's expansion went "Mostly Negative" over undisclosed AI text ([GamingOnLinux, 8 Dec 2026](https://www.gamingonlinux.com/2026/12/after-complaints-about-ai-the-game-director-for-suzerain-apologises-and-confirms-its-use/)) | DATA |

**Two checks were not done:** AI-assistant answers weren't tested, and no researcher could read Reddit.

---

## 1. Our own presence

### 1.1 Your data shows the biggest drop at the branch step

Everything in this subsection is the owner's data from the research brief, for the 30 days to 24 Dec 2026 unless stated *(owner data)*.

**This is the first clean activation count.** Since v1.4.5 (6 Dec), loading the demo no longer counts as building a branch. The 6 Dec baseline (92 people, 13 activated, ChatGPT 42% of new people) was inflated.

**The public figures that overlap match your numbers.** The trailer shows 13 public views. The repo has 5 stars and 0 forks. magictools PR #638 is open. Sources: [YouTube, checked 24 Dec 2026](https://www.youtube.com/watch?v=VaOwvNIz1xo); [GitHub API, checked 24 Dec 2026](https://api.github.com/repos/nikatopu/dialogue-forge); [GitHub API, checked 24 Dec 2026](https://api.github.com/repos/ellisonleao/magictools/pulls/638).

**One claim doesn't match.** The only itch.io Release Announcements topic found is dated 16 Dec, not 24 Dec, and it has 0 replies ([itch.io, checked 24 Dec 2026](https://itch.io/t/7771565/dialogue-forge-a-free-browser-based-editor-for-branching-game-dialogue)). The board's feed of the 50 most recent topics, all created on 24 Dec, has none from Dialogue Forge ([itch.io RSS, checked 24 Dec 2026](https://itch.io/board/10022/release-announcements.rss)).

| Funnel step (PostHog, cookieless) | People |
| --- | --- |
| All people | 142 |
| Saw the landing page | 89 |
| Played the trailer | 1 |
| Opened the editor | 64 |
| Created a project | 30 |
| Added a first node | 28 |
| Built a first branch | 11 |
| Previewed | 22 |
| Exported | 12 |
| **Activated** (built a branch, and previewed or exported) | **8** (7 strict: they also added a node themselves) |
| Came back at least once | 42 |
| Came back after 7+ days | 8 |

**The steepest drop is between creating a project (30) and building a branch (11).** More people previewed (22) than built a branch, so a preview doesn't mean someone wrote anything.

| Source of first session (131 new people) | New | Opened editor | Created project | Activated | Back after 7+ days |
| --- | --- | --- | --- | --- | --- |
| Direct or unknown | 57 | 26 | 7 | 2 | 1 |
| ChatGPT (`utm_source=chatgpt.com`) | 34 | 15 | 11 | 1 | 0 |
| Google | 22 | 11 | 9 | 3 | 0 |
| Bing | 3 | 3 | 1 | 1 | 0 |
| Telegram | 2 | 0 | 0 | 0 | 0 |
| Facebook mobile | 2 | 0 | 0 | 0 | 0 |
| GitHub | 1 | 1 | 0 | 1 | 0 |
| LinkedIn | 1 | 0 | 0 | 0 | 0 |
| DuckDuckGo 2 (0 activated); Qwant, Gemini, Yahoo, aocr.org 1 each; own domain (internal) 3 | | | | | |

**Where each source lands.** ChatGPT links land on `/` (30) and `/editor` (4). Google lands on `/` (21) and `/how-to-use` (1). Bing lands on `/` (2) and `/compare` (1). Direct visits land on `/` (42) and `/editor` (15).

**Weekly trend, since tracking began on 25 Aug 2026:**

- **AI assistants:** about 2 new people a week in early Sep, rising to 13–16 a week in the weeks of 19 and 26 Oct. Then 5–10 a week through Nov–Dec, and 4 in the partial week from 21 Dec.
- **Search:** 2–7 a week, rising to 11 in the partial week from 21 Dec.
- **Direct:** spiked to 34 in the week of 14 Dec, with 0 activations. These were possibly bots. Around then the site sat behind a Vercel bot checkpoint, which also answered 429 to robots.txt and llms.txt on 24 Dec before it was fixed.

**Engine picked by people who exported:** other 4, Godot 3, Unity 3, custom 2, web 1.

| Channel | Your numbers |
| --- | --- |
| Google Search Console, 11–22 Dec (12 days) | **Overall:** 12 clicks, 204 impressions.<br>**By device:** desktop 12 clicks / 106 impressions at average position 3.3; mobile 0 / 96 at position 17.8.<br>**Queries:** "dialogue forge" 5 clicks / 14 impressions at position 1.6. Everything else is negligible (e.g. "dialogue designer": 1 impression, position 24).<br>**Pages:** `dialogueforge.org/` 7 / 128; `www.dialogueforge.org/` 4 / 34 (www duplicates still indexed); `/how-to-use` 1 / 59 at 4.4; `/projects` 0 / 36 (meant to be noindex); `/roadmap` 0 / 11.<br>**Indexing:** 7 pages indexed, 6 not (3 reasons). |
| YouTube trailer (published 12 Dec, 2:07) | 13 views, 5 unique viewers, 9 thumbnail impressions, thumbnail CTR 44%. Average view 0:24 (19%). 0 likes, 1 share, 1 comment. Views by source: direct/unknown 5, browse 3, channel pages 3, YouTube search 2. The two from search averaged 1:56. |
| GitHub, 14 days to 22 Dec | 44 views from 8 unique visitors. Referrers: github.com 2, Google 2, chatgpt.com 1. 125 clones from 74 unique cloners (likely automated). 5 stars, 0 forks. |
| Bluesky `@dialogueforge.bsky.social` | 4 followers, 11 posts, all with an image and a link. **The 5 posts of 28 Aug–2 Sep carried 4–6 hashtags each and got 4–10 likes and 1–3 reposts each. The 6 posts of 7–24 Dec carried no hashtags and got 0 likes and 0 reposts.** |
| X and Instagram | 0 tracked visits from 5 posts (as of 6 Dec). |
| itch.io, Reddit, lists | itch.io page live since 16 Dec; a Release Announcements post on 24 Dec (see the mismatch above). One Reddit community post for v1.6 on 24 Dec (not verified). Listed in tajmone/awesome-interactive-fiction since 20 Dec. magictools PR #638 open. |
| AI-assistant answer checks | **Not done.** |

### 1.2 The website is crawlable and clear, but short on proof

**Every public page loaded for automated clients during the check.** Between about 16:50 and 17:20 UTC on 24 Dec, `/`, `/editor`, `/how-to-use`, `/compare`, `/roadmap`, `/pricing`, `/support`, `/llms.txt`, `/robots.txt` and `/sitemap.xml` all returned **HTTP 200** with no Vercel checkpoint. That held for generic, AI-crawler and search-crawler user agents. The caveat: these were spoofed user agents from one IP. www, http and `dialogue-forge.vercel.app` all 308-redirect to the apex [DATA] ([dialogueforge.org, curl, checked 24 Dec 2026](https://dialogueforge.org/)).

**The technical basics are in place:**
- titles and per-page canonicals;
- a 9-URL sitemap without `lastmod`;
- a 3,054-byte llms.txt that states price, commercial use, the free cloud limits and what's "Not available yet";
- JSON-LD on `/`, `/compare` and `/support`.

Sources: [dialogueforge.org/sitemap.xml](https://dialogueforge.org/sitemap.xml); [dialogueforge.org/llms.txt](https://dialogueforge.org/llms.txt) (both checked 24 Dec 2026).

**robots.txt blocks AhrefsBot, MJ12bot, SemrushBot and DotBot.** So third-party SEO tools will show little or nothing for the site ([dialogueforge.org/robots.txt, checked 24 Dec 2026](https://dialogueforge.org/robots.txt)).

**The recent risk is availability, not markup.** On 20 Dec the awesome-interactive-fiction maintainer found that the site's link "leads to the following message: This deployment is temporarily paused". The owner replied that Vercel had silently paused the projects "due to some usage limit" ([GitHub, tajmone/awesome-interactive-fiction issue #32, 20 Dec 2026](https://github.com/tajmone/awesome-interactive-fiction/issues/32)).

**The offer is stated the same way everywhere** [VENDOR content]: title, meta description, H1 ("The free, zero‑setup visual dialogue editor"), CTA ("Open the editor — no signup"), trust chips and FAQ.

**What the landing page lacks is proof** [DATA] ([dialogueforge.org HTML, checked 24 Dec 2026](https://dialogueforge.org/)):
- **No product screenshot.** The page's only image is the trailer poster. That's a live-action frame of a person at a laptop with the subtitle "Fine, you win, I'll check the tool out.", and no UI or product name visible. It's byte-identical to the YouTube thumbnail.
- **No social proof:** no testimonials, usage numbers or ratings.
- **No source signals:** no GitHub link, and no licence or source-available mention.
- **No itch.io or YouTube link.**
- **No statement of who makes the tool.**

Across `/`, `/compare`, `/support`, `/pricing` and `/how-to-use`, none links to GitHub. Only `/roadmap` links the repo.

**The export is explained in prose, not engine code.** The landing page shows no sample of the file. `/how-to-use` has 13 code blocks, but its runtime code is TypeScript only (a 71-line interface, a loader and a 52-line runner). Each engine gets one prose line, e.g. "Godot (GDScript) — use JSON.parse_string()…" ([dialogueforge.org/how-to-use, checked 24 Dec 2026](https://dialogueforge.org/how-to-use)).

**The best content page is underused.** `/how-to-use` is the longest page (~3,774 words) and already has Search Console impressions. Yet it has no structured data and its H1 is just "Dialogue Forge".

**The homepage Organization schema is incomplete.** Its `sameAs` lists Instagram, X and Bluesky, but not GitHub, YouTube or itch.io ([dialogueforge.org JSON-LD, checked 24 Dec 2026](https://dialogueforge.org/)).

**/compare is candid** [VENDOR, self-critical]. It lists its own weaknesses ("No real-time collaboration yet", "No engine plugin", "Browser only", "Newer and smaller") and says its facts were "checked on 12 December 2026" ([dialogueforge.org/compare, checked 24 Dec 2026](https://dialogueforge.org/compare)).

### 1.3 The itch.io page is complete but invisible on the big tags

**The page is complete** [DATA] ([itch.io, nicolaeus.itch.io/dialogue-forge, checked 24 Dec 2026](https://nicolaeus.itch.io/dialogue-forge)).
- **Basics:** "Dialogue Forge by topu", published 16 Dec 2026, status Released, category Tool.
- **Media and download:** an embedded trailer, 6 screenshots, and a 16 kB sample-projects zip.
- **Tags:** 8 tags (branching, dialogue, game-development, Godot, json, Narrative, Unity, Unreal Engine), plus Interactive Fiction and Visual Novel as genres.
- **AI tag:** "No generative AI was used".
- **What's missing:** no ratings, 0 comments, and no "Links" row in the info panel (the links are only in the description).

The zip worked: the page appears in browse views, which a link-only page might not.

| itch.io browse page (first page = 36 items) | Tools in tag | Your position | Who is nearby |
| --- | --- | --- | --- |
| [Tools › "dialogue" (popular)](https://itch.io/tools/tag-dialogue) | 243 | Not in the first 36 | **#20 is "Dialogue Forge" by Minoqi.** The top 5 are Yarn Spinner+ for Unity, Drafft Classic, Dialogue Designer, Monologue and Godot Dialogue System 2 |
| [Tools › newest › "dialogue"](https://itch.io/tools/newest/tag-dialogue) | 243 | Not in the first 36 | 36+ dialogue tools published after 16 Dec pushed it off page 1 within 8 days |
| [Tools › "branching" (popular)](https://itch.io/tools/tag-branching) | 23 | **#17** | **#14 is "Dialogue Forge" by junoworks**; #5 is "Dialogue & Quest Forge" |
| [Tools › newest › "branching"](https://itch.io/tools/newest/tag-branching) | 23 | **#8** | junoworks' page at #16 |
| [Tools › "narrative" (popular)](https://itch.io/tools/tag-narrative) | 286 | Not in the first 36 | Yarn Spinner+, Dialogue Designer, articy:draft X FREE |
| [Tools › newest › "narrative"](https://itch.io/tools/newest/tag-narrative) | 286 | **#24** | #33 "DialogForge & Quest Graph Studio" |

All positions: DATA, checked 24 Dec 2026. itch.io search itself wasn't checked, because robots.txt disallows `/search` ([itch.io/robots.txt](https://itch.io/robots.txt)). Downloads and views for the page are visible only to the owner.

### 1.4 GitHub: steady releases, and a README written for coders

**The repo looks active, but its public signals are small** [DATA] ([GitHub API, checked 24 Dec 2026](https://api.github.com/repos/nikatopu/dialogue-forge); [releases](https://api.github.com/repos/nikatopu/dialogue-forge/releases)).
- **Releases and topics:** 20 releases, from v1.0.0 (20 May 2026) to v1.6.4 (24 Dec 2026), and 14 topics.
- **Signals:** 5 stars, 0 forks and 0 watchers.
- **Issues:** one ever. An outside user opened it on 18 Dec, and the roadmap thanks them "for the report and the fix" ([issues](https://api.github.com/repos/nikatopu/dialogue-forge/issues?state=all); [dialogueforge.org/roadmap](https://dialogueforge.org/roadmap)).
- **Homepage field:** points to the **www** host.
- **Licence detection:** GitHub reads FSL-1.1-MIT as `NOASSERTION` ("Other") ([license API](https://api.github.com/repos/nikatopu/dialogue-forge/license)).

**The README's first screen sells the code, not the tool** ([README, checked 24 Dec 2026](https://github.com/nikatopu/dialogue-forge)).
- **What's on it:** an ASCII-art logo, stack badges, a link row starting with "Live Demo", then `public/preview.jpg`. The owner's own listings doc says that image "predates v1.6, so don't reuse it".
- **"Free" barely appears:** twice in 3,770 words.
- **Missing links:** no YouTube or itch.io link.
- **A small inconsistency:** the README says "Six dark variants" for themes, while the site says "Six themes, light and dark".

**Traffic** *(owner data)*: 44 views from 8 unique visitors in 14 days.

### 1.5 YouTube: one video, and no link to click

**The channel has one video, and its metadata works against it** [DATA] ([YouTube watch page, checked 24 Dec 2026](https://www.youtube.com/watch?v=VaOwvNIz1xo); [channel](https://www.youtube.com/@DialogueForgeTool/videos)).
- **The video:** the trailer, published 12 Dec 2026, titled "Dialogue Forge Trailer (Free Visual Editor)". It has 13 public views and 0 likes.
- **Metadata:** category People & Blogs, no tags, English auto-captions only, no chapters.
- **No clickable link:** the description ends "Try it free: Link in bio." with no URL.
- **Channel link:** points to the www host.
- **Thumbnail:** the live-action frame described above.

Viewers from YouTube search watched nearly the whole video (1:56). Most others left at about 0:24 *(owner data)*.

**The obvious handle is taken.** `@DialogueForge` belongs to an unrelated channel: 11 subscribers and two Oct 2024 "fake text story" Shorts ([YouTube RSS, checked 24 Dec 2026](https://www.youtube.com/feeds/videos.xml?channel_id=UCCsz_TnnaRXHxiH4S1yet8g)).

The video's opening seconds weren't watched, so whether the UI appears in the first 5–10 seconds is unverified.

### 1.6 Google knows the brand; another search index doesn't

**On Google, the brand query works:** "dialogue forge" sits at position 1.6, but almost nothing else ranks *(owner data, §1.1)*.

**In the research team's web search tool, the site barely exists.** The tool is US-only and is not Google, and each query ran once. dialogueforge.org **did not appear for any of 12 queries**, including "dialogue forge" [DATA] ([own_presence audit, web search tool, 24 Dec 2026](https://dialogueforge.org/)).
- **Brand query:** led by an arXiv paper, "DialogueForge: LLM Simulation of Human-Chatbot Dialogue" ([arXiv, Jul 2025](https://arxiv.org/abs/2507.15752v1)), and by Minoqi's itch.io "Dialogue Forge".
- **"free dialogue editor":** the only hit was a third-party iTechGuides listing of the tool.
- **Exact homepage title, extended mode:** the homepage came last, under `www.dialogueforge.org`.
- **Generic queries** ("godot dialogue editor", "unity dialogue system free", "twine alternative for game dialogue") were filled by itch.io pages, Godot Asset Library and Store entries, Unity Asset Store packages, AlternativeTo and aggregator lists.
- **Russian query** "редактор диалогов для игр": no Dialogue Forge result.

Google and Bing results weren't collected directly.

### 1.7 AI assistants: not tested, and iTechGuides is the only outside description found

**ChatGPT, Perplexity, Google AI Overviews and claude.ai answers were not tested** (the owner couldn't run them). What follows are the pages an assistant is likely to draw on.

**iTechGuides is the only third-party site found that describes Dialogue Forge** [EXPERT OPINION, aggregator; it discloses sponsored placements].
- **Product page:** scores the editor 7.2/10. "Where it wins: Free editor with unlimited local files and no account required."
  - **Errors:** its FAQ says it runs "in the cloud and self-hosted", it lists "All 1 Dialogue Forge plans", and it doesn't mention the 5 free cloud projects.
  - **Freshness:** "Facts checked 21 Sep 2026", updated 14 Nov 2026 ([iTechGuides, updated 14 Nov 2026](https://www.itechguides.com/products/dialogue-forge/)).
- **"The Best Game Dialogue Editors in 2026":** ranks Dialogue Forge **#23 of 27 at 6.0**, "Best for: Free lightweight browser dialogue prototyping". ink and Inky are #1 at 9.3. The method is "80% our editors' ranking, 20% the facts we verified" ([iTechGuides, Nov 2026](https://www.itechguides.com/best/game-dialogue-editors/)).
- **"Best Game Narrative Design Software in 2026":** ranks it **#14 of 25 at 7.2**, "Best for: Free teams needing dialogue and quest templates" ([iTechGuides, Nov 2026](https://www.itechguides.com/best/game-narrative-design-software/)).

**Dialogue Forge is absent from the other 2026 roundups checked:**
- GamineAI's "Top 12 Free Narrative and Dialogue Tools… 2026" (undated) ([GamineAI](https://gamineai.com/blog/top-12-free-narrative-and-dialogue-tools-for-indie-games-2026-edition));
- Storyflow's "best tools for game narrative teams 2026" [VENDOR] ([Storyflow, 11 Aug 2026](https://storyflow.so/blog/best-tools-game-narrative-teams-2026));
- Gitnux "Best Game Writing Software" ([Gitnux, updated 9 Dec 2026](https://gitnux.org/best/game-writing-software/));
- StoryFlow Editor's "Best Godot Dialogue Systems in 2026" [VENDOR] ([StoryFlow, 10 Aug 2026](https://storyflow-editor.com/blog/best-godot-dialogue-systems/)).

**It's also missing from AlternativeTo.** `alternativeto.net/software/dialogue-forge/` returns **404**. Dialogue Forge isn't among the visible alternatives to Arcweave, Twine, articy:draft or Yarn Spinner ([AlternativeTo, checked 24 Dec 2026](https://alternativeto.net/software/arcweave/)). AlternativeTo's robots.txt invites AI use ("ai-input=yes") ([AlternativeTo robots.txt, checked 24 Dec 2026](https://alternativeto.net/robots.txt)).

Other roundups surfaced but weren't opened: lilachbullock.com, abratabia.com, wifitalents.com, Arcweave's "Top 10 tools for narrative design", gamedeveloper.com's free narrative tools list, and a Medium compendium.

### 1.8 Third-party mentions and listings

**Confirmed third-party mentions are two: one awesome list and iTechGuides.**
- **tajmone/awesome-interactive-fiction** (231 stars) has listed Dialogue Forge since 20 Dec, with links to both the site and the repo [DATA] ([README.adoc, checked 24 Dec 2026](https://github.com/tajmone/awesome-interactive-fiction/blob/master/README.adoc)). The maintainer added the repo link because the site showed "deployment paused" at the time.
- **ellisonleao/magictools** (18,111 stars): **PR #638 is still open** after 8 days, with only a bot comment ([GitHub API, checked 24 Dec 2026](https://api.github.com/repos/ellisonleao/magictools/pulls/638)). The repo has **89 open PRs** and merges in batches; the last batch was 11 Dec ([GitHub API, checked 24 Dec 2026](https://api.github.com/repos/ellisonleao/magictools)).
- **Forums, blogs and Reddit:** no mentions found. Reddit itself couldn't be read.
- **A stray link:** another party's repo, MagicbornStudios/dialogue-forge, lists `dialogue-forge.vercel.app` as its homepage, and that address now redirects to dialogueforge.org ([GitHub, checked 24 Dec 2026](https://github.com/MagicbornStudios/dialogue-forge)).

### 1.9 There are other "Dialogue Forge"s

| Namesake | What it is | Where it shows up |
| --- | --- | --- |
| **Dialogue Forge by Minoqi** | Paid desktop tool, $9.99 or more, made with Godot. "Supports any engine/framework that can read JSON files"; "Parser addons for Godot and Unity are also in the works". Rated 5.0 from 1 rating. Devlogs Jul–Aug 2024 **[OLD]**. Its docs domain, dialogueforge.dev, no longer resolves | #20 on itch's popular "dialogue" tools; appears for "dialogue forge" and "visual dialogue editor json export" in the search tool ([itch.io, checked 24 Dec 2026](https://minoqi.itch.io/dialogue-forge)) |
| **Dialogue Forge by junoworks** | Browser editor: "Write branching dialogue without the spreadsheet — drag nodes, wire choices and conditions, playtest live." Exports JSON, Yarn Spinner, Ink, Ren'Py and a translations CSV. AI disclosure "AI Assisted, Code, Text" [VENDOR] | #14 on itch's "branching" tag, three places above yours ([itch.io, checked 24 Dec 2026](https://junoworks.itch.io/dialogue-forge)) |
| **DialogForge & Quest Graph Studio** (Fabroq) | Published 15 Dec 2026. The browser demo caps projects at 8 nodes; a paid ZIP unlocks exports including "Godot 4 JSON with a GDScript loader" [VENDOR] | itch.io newest "narrative" #33 ([itch.io, checked 24 Dec 2026](https://loaitayem.itch.io/dialogforge-quest-studio)) |
| **Dialogue & Quest Forge** (FriedSpin) | $14.99 (on sale at $2.99); Godot 4 runtime; "no install, no account, no internet" [VENDOR] | itch.io "branching" #5 ([itch.io, checked 24 Dec 2026](https://friedspin.itch.io/dialogue-quest-forge)) |
| **Nexus Dialogue Forge** (suns0ft) | Free single-file browser editor, tagged "AI Assisted" | itch.io ([itch.io, checked 24 Dec 2026](https://suns0ft.itch.io/free-interactive-dialogue-editor)) |
| **`@magicborn/dialogue-forge`** | npm package for "A visual node-based dialogue editor with Yarn Spinner support"; **423 downloads** from 24 Nov to 23 Dec 2026 | npm and GitHub ([npm downloads API, checked 24 Dec 2026](https://api.npmjs.org/downloads/point/last-month/@magicborn/dialogue-forge)) |
| **arXiv 2507.15752 "DialogueForge"** | Paper on LLM simulation of chatbot dialogue (Jul 2025) | First result for "dialogue forge" in the search tool ([arXiv](https://arxiv.org/abs/2507.15752v1)) |
| **YouTube `@DialogueForge`** | Unrelated channel | YouTube (§1.5) |

**Domains and package names** [DATA] ([npm registry, checked 24 Dec 2026](https://registry.npmjs.org/dialogue-forge); [GitHub search API, checked 24 Dec 2026](https://api.github.com/search/repositories?q=dialogue-forge+OR+dialogueforge+in:name)):
- `dialogueforge.com` is parked.
- The unscoped npm names `dialogue-forge` and `dialogueforge` are **unregistered**.
- 12 GitHub repos use the name. All but yours have 0 stars.

The trademark situation was not researched.

### 1.10 What was not checked

- **AI-assistant answers:** not tested (ChatGPT, Perplexity, Google AI Overviews, claude.ai).
- **Reddit:** no researcher could read it. Reddit's robots.txt is `User-agent: * Disallow: /`, and the search tool refuses reddit.com ([reddit.com/robots.txt, checked 24 Dec 2026](https://www.reddit.com/robots.txt)).
- **Other searches:** itch.io search (blocked by robots.txt), direct Google and Bing results, and GitHub's own search ranking (rate limit) were not checked.
- **Site checks:** the site wasn't rendered in a real browser, and IP-verified crawlers weren't tested.
- **Not researched:** trademark status, directories beyond iTechGuides (SaaSHub, Product Hunt, There's An AI For That), and backlinks (the site blocks the crawlers that measure them).
- **Owner-only data:** itch.io downloads and views.

---

## 2. Competitors and adjacent tools

**The pattern across the field.** The incumbents get their reach from installed base, engine catalogs and third-party tutorials, not from their own marketing. None of the ten named tools combines everything Dialogue Forge aims at: free with commercial use, no account, visual graph, plain documented JSON, and first-party permissive runtimes for Godot, Unity and web.

### 2.1 Per-tool findings

**Twine** is the biggest hobbyist and classroom tool, and it has no engine story.
- **What it is:** free, GPL-3.0, desktop and browser. It "publishes directly to HTML" [VENDOR] ([twinery.org, checked 24 Dec 2026](https://twinery.org/)).
- **Reach** [DATA]: Discord about **10,557** members ([Discord invite API, checked 24 Dec 2026](https://discord.com/api/v10/invites/n5dJvPp?with_counts=true)). **24,884** itch.io games "made with Twine" ([itch.io, checked 24 Dec 2026](https://itch.io/games/made-with-twine)). About **293.6K** site visits in Nov 2026, with Canvas LMS a top referrer ([Similarweb, Nov 2026](https://www.similarweb.com/website/twinery.org/)).
- **Engine path:** none. It has no official social account, ships about two feature releases a year, and exports HTML, Twee and archives with no native JSON. Third-party JSON paths are stale: Twison last pushed Dec 2022 and Cradle Aug 2021, both **[OLD]** ([GitHub](https://github.com/lazerwalker/twison); [GitHub](https://github.com/daterre/Cradle)).
- **Complaints:**
  - browser data loss: "if you clear your browser's storage… you will lose all of your work" [VENDOR] ([Twine Reference](https://twinery.org/reference/en/print.html));
  - large projects "bog down" [EXPERT OPINION] ([HN, 21 Feb 2025](https://news.ycombinator.com/item?id=43133258));
  - no multi-person editing [VENDOR] ([Twine Reference](https://twinery.org/reference/en/print.html)).

**Ink and Inky (inkle)** are the writer-first middleware for shipped games, with slow tooling.
- **What it is:** "A narrative scripting language for games… Conceived as middleware." MIT [VENDOR] ([inklestudios.com, checked 24 Dec 2026](https://www.inklestudios.com/ink/)).
- **Reach** [DATA]: ink has 5,172 stars, but **Inky had 0 commits in 90 days** ([GitHub API, checked 24 Dec 2026](https://github.com/inkle/inky)). The Discord has about 9,258 members. inkle's Bluesky has 7,032 followers, but only 10 of its 216 top-level posts in the past year mention ink or Inky ([Bluesky, checked 24 Dec 2026](https://bsky.app/profile/inkle.co)).
- **Engine path:** the Unity plugin 2.0.0 shipped 7 Jul 2026 with "Apologies for the (very) long delay". The Asset Store listing still shows 1.1.8 from 2023 ([GitHub](https://github.com/inkle/ink-unity-integration/releases/tag/1.3.0); [Unity Asset Store, checked 24 Dec 2026](https://assetstore.unity.com/packages/tools/integration/ink-integration-for-unity-60055)). GodotInk's last tag is Feb 2024 **[OLD]** ([GitHub](https://github.com/paulloz/godot-ink)). inkjs, the web runtime, gets 398,634 npm downloads a month ([npm API, checked 24 Dec 2026](https://api.npmjs.org/downloads/point/last-month/inkjs)).
- **Praise:** "Unity just worked with it" [EXPERT OPINION] ([Unity blog, 17 Mar 2026](https://unity.com/blog/interactive-writing-challenges-for-nonlinear-rpg-design)). A writer felt "like I'm writing instead of managing a flowchart/database" [EXPERT OPINION] ([intfiction.org, 30 Jun 2026](https://intfiction.org/t/ink-inky/80845)).
- **Complaints:** QA by playtesting (about 704 errors fixed for one patch) ([Unity blog, 17 Mar 2026](https://unity.com/blog/interactive-writing-challenges-for-nonlinear-rpg-design)), and no visual map, so third parties build graph plugins ([Obsidian Ink Graph](https://community.obsidian.md/plugins/ink-graph)).

**Ren'Py** is a full visual-novel engine and mostly outside Dialogue Forge's scope.
- **Reach** [DATA]: about **23,886** Discord members, about **568.2K** site visits in Nov 2026, 548 commits in 90 days and 13,067 itch.io games ([Discord API](https://discord.com/api/v10/invites/6ckxWYm?with_counts=true); [Similarweb, Nov 2026](https://www.similarweb.com/website/renpy.org/); [GitHub API](https://github.com/renpy/renpy); all checked 24 Dec 2026).
- **Engine path:** none. It doesn't export to other engines.
- **Complaints:** "Pseudo-python", "No real debugger" [EXPERT OPINION] ([HN, 22 Feb 2025](https://news.ycombinator.com/item?id=43137220)).
- **Values moved users in 2026.** After the lead developer disclosed using coding agents, some developers left or froze versions [EXPERT OPINION]: one is trying Light.VN "as the creator is openly against AI" ([itch.io blog, 10 Jun 2026](https://itch.io/blog/1549435/general-june-update-dropping-renpy)); another stays on 8.5.2 ([nomnomblogging, 10 Jun 2026](https://nomnomnami.pika.page/posts/the-great-renpy-schism-of-2026)).

**Yarn Spinner** has the strongest community voice of the dialogue-runtime makers.
- **Business** [VENDOR]: a 4-person Australian studio with no outside funding found. Free MIT core; paid "Yarn Spinner+": $60 minimum on itch.io, $75 list on the Unity Asset Store; Godot GDScript $30+ on sale. Consulting under "Mates' Rates" at US$5,000 a month ([yarnspinner.itch.io, checked 24 Dec 2026](https://yarnspinner.itch.io/); [Unity Asset Store](https://assetstore.unity.com/packages/tools/behavior-ai/yarn-spinner-for-unity-267061); [Mates' Rates](https://www.yarnspinner.dev/mates-rates/)).
- **Restrictive new licence:** its newer Godot GDScript and Unreal runtimes are alpha or pre-release under the **YSPL**, which bans building "dialogue tree or conversation editors" with that code ([LICENSE, checked 24 Dec 2026](https://github.com/YarnSpinnerTool/YarnSpinner-Godot-GDScript/blob/main/LICENSE.md)). Its stated reason: the project costs about 3× what it earns in a good month ([yarnspinner.dev/yspl](https://yarnspinner.dev/yspl)).
- **Reach** [DATA]: Bluesky **2,978** followers and 306 posts in 90 days, 178 of them replies. Discord about 2,987. OpenUPM **1,491** downloads a month ([Bluesky](https://bsky.app/profile/yarnspinner.dev); [OpenUPM](https://package.openupm.com/downloads/point/last-month/dev.yarnspinner.unity); checked 24 Dec 2026).
- **What gets engagement:** personality and values, not releases.
  - a humour post: **803 likes** ([Bluesky, 20 Dec 2026](https://bsky.app/profile/yarnspinner.dev/post/3n52splzkgs2e));
  - Mates' Rates: 267 likes ([Bluesky, 23 Oct 2026](https://bsky.app/profile/yarnspinner.dev/post/3myjy76h4g22x));
  - "Why we don't use AI": **114 HN points**, 80 comments ([HN, 13 Jan 2026](https://news.ycombinator.com/item?id=46609279));
  - releases: 135–150 likes.
- **Complaints:** visible friction is Godot access "without having to write C#" ([GitHub #85](https://github.com/YarnSpinnerTool/YarnSpinner-Godot/issues/85)) and Unreal being "pre-release".

**Arcweave** is the closest analogue: a browser-based, collaborative, VC-backed tool.
- **Funding and claims:** a seed of "over $850,000" (Dec 2023, **[OLD]**) ([GamesBeat](https://gamesbeat.com/arcweave-raises-850k-to-build-ai-powered-game-creation-tools)). Claims "41,000+ creators" [VENDOR] ([arcweave.com, checked 24 Dec 2026](https://arcweave.com/)).
- **Free tier:** 3 projects of 200 items each, 25 AI credits, and **no commercial use** [DATA] ([arcweave.com/pricing, checked 24 Dec 2026](https://arcweave.com/pricing)).
- **Paid tiers:** Pro $15 per member a month billed yearly ($18 monthly); Team $25 ($30), which adds the REST API and MCP server.
- **Engine path:** MIT plugins for Unity, Godot and Unreal, all re-released 27 Nov 2026, with 6, 17 and 8 stars ([GitHub, checked 24 Dec 2026](https://github.com/arcweave)).
- **Social reach is small** [DATA]: Bluesky 345 (best post in 90 days: 11 likes), Discord about 1,131, YouTube 950 subscribers with recent videos at 12–229 views.
- **What works:** its owned events. Arcjam drew **119** entries in 2025, co-hosted with the IGDA Game Writing SIG, and **105** in 2026 ([itch.io](https://itch.io/jam/game-writing-sig-arcjam-2025); [itch.io](https://itch.io/jam/game-writing-sig-arcjam-2026)). A 2025 jam it ran alone drew 11 ([Arcweave](https://arcweave.com/arcjams)).
- **User voices are thin:** G2 has 2 reviews, averaging 3.8 ([G2](https://www.g2.com/products/arcweave/reviews)).

**articy:draft X** is the professional desktop incumbent, with old grievances.
- **Price** [DATA]: single user €6.99 a month or €69.99 a year. The free version allows 700 objects per project and commercial use, but needs registration ([articy, checked 24 Dec 2026](https://www.articy.com/shop/pricing/single-user/); [articy free](https://www.articy.com/en/articydraft/free/)). Teams from €56 a month for 2 users; productions of €10M or more pay 0.4% of budget ([articy team bundles](https://www.articy.com/shop/pricing/team-bundles/)).
- **Engines:** Unity and Unreal importers. No Godot integration.
- **Reach** [DATA]: Bluesky 79, an *unofficial* Discord of about 625, YouTube 4.14K subscribers. "Now on Mac!" has 234,142 views, far above the channel's other videos; why wasn't checked ([YouTube](https://www.youtube.com/watch?v=o0hdUIofpLs)).
- **Complaints:** 8 of the 10 top-rated Steam reviews of the predecessor are negative, mostly **[OLD]** but 3 from 2025. They cite the subscription move, cut-off upgrade paths and a closed forum [USER QUOTE] ([Steam reviews](https://steamcommunity.com/app/570090/reviews/?browsefilter=toprated)).

**Dialogic (Godot)** is still the best-known visual Godot addon, on momentum.
- **Reach** [DATA]: 6,271 stars and a 3,058-member Discord.
- **Status:** Dialogic 2 has been "alpha" since Aug 2022, with 2 releases in the last 12 months ([GitHub releases](https://github.com/dialogic-godot/dialogic/releases)). It is **not listed for Godot 4 in either official catalog** ([Godot Asset Store search, checked 24 Dec 2026](https://store.godotengine.org/search/?query=dialogic&sort=reviews_desc)).
- **How it got here:** the creator's 2020–2022 devlogs ("Getting Started With Dialogic": 57,435 views, **[OLD]**) ([YouTube](https://www.youtube.com/watch?v=sYjgDIgD7AY)). The creator is now the Godot Foundation's Executive Director ([Godot Foundation](https://godot.foundation/team)).
- **Complaints:** recent help requests cluster on portraits, layout and "nothing shows" ([Godot Forum](https://forum.godotengine.org/t/dialogic-portrait-not-appearing-anywhere/135291)). "Dialogic is alpha software. I couldn't get it to work" [USER QUOTE] ([Godot Asset Store review, 3 Jul 2025](https://store.godotengine.org/asset/nathanhoad/dialogue-manager/)).

**Dialogue Manager (Godot, Nathan Hoad)** is the best model of a solo maker becoming the default.
- **What it is:** free, MIT, a text script with a "stateless runtime" [VENDOR] ([Godot Asset Store, checked 24 Dec 2026](https://store.godotengine.org/asset/nathanhoad/dialogue-manager/)).
- **Store standing** [DATA]: **63 reviews, all positive, #2 of 1,871 assets.** Reviewers mention ease 19 times, updates 10 and support or Discord 8.
- **Release habit** [DATA]: about 15 releases in 2026, 2 open issues, 4,069 stars. Each major version gets a walkthrough video within 1–2 days: v3 got **78,889 views** (Jan 2025) and v4 **26,239** (Aug 2026) ([YouTube](https://www.youtube.com/watch?v=Ydzj1bT_pC8); [YouTube](https://www.youtube.com/watch?v=G48CuExqNGM)).
- **Gaps users hit:** a beginner asked "how do i make a google doc into a .json?" ([Godot Forum, 10 Feb 2026](https://forum.godotengine.org/t/dialogue-manager-3-problems/133060)). The maker declines ports to other engines ([GitHub #1367, 19 Nov 2026](https://github.com/nathanhoad/godot_dialogue_manager/issues/1367)).

**Pixel Crushers' Dialogue System for Unity** is the paid Unity incumbent.
- **Price and standing** [DATA]: $95 list, often 50% off; **853 ratings** and 12,028 favourites ([Unity Asset Store, checked 24 Dec 2026](https://assetstore.unity.com/packages/tools/behavior-ai/dialogue-system-for-unity-11672)). Prestige customers: Disco Elysium and Suzerain [VENDOR].
- **Marketing:** Asset Store sales, a long integration list, and 4–5 Bluesky posts a week that get 11–13 likes at best.
- **Praise:** "Customer support is the best I've ever seen" [USER QUOTE].
- **Complaint:** "This is too cumbersome to use, might as well make your own Dialogue system" [USER QUOTE] ([Asset Store reviews](https://assetstore.unity.com/packages/tools/behavior-ai/dialogue-system-for-unity-11672/reviews)).

**StoryFlow Editor** is the closest analogue to Dialogue Forge's v1.7 shape.
- **What it is:** a standalone visual editor with free **MIT plugins for Unreal, Unity and Godot**. $29.99 one-time on Steam; Early Access 6 Nov 2025, full release 11 Dec 2026; "Positive (94% of 37)" ([Steam, checked 24 Dec 2026](https://store.steampowered.com/app/4088380/StoryFlow_Editor/)).
- **Same promises as Dialogue Forge** [VENDOR]: "No account required", "Git-Friendly: All project files are text-based JSON". v2.0 added a Text tab and Yarn and ink support ([YouTube](https://www.youtube.com/watch?v=QtKJyEeya-8)).
- **The plugins drew almost no discovery** [DATA]: 15, 8 and 4 stars; Discord about 373; Bluesky 56 ([GitHub](https://github.com/storyflow-editor)).
- **What gets views:** "I spent N years building this" videos (9,858–10,078) and a gamedev essay (63,861). The v2.0 release trailer got 397 ([YouTube, checked 24 Dec 2026](https://www.youtube.com/@soulstices/videos)).

**ChatMapper Cloud** is the newest well-resourced direct rival.
- **What it is:** the 2026 browser relaunch of ChatMapper, "Design branching conversations. Prove they work. Ship anywhere." [VENDOR] ([chatmapper.com, checked 24 Dec 2026](https://www.chatmapper.com/)).
- **Free tier:** 1 editor, 3 projects, 300 nodes per project. Creator $19 a month, Team $79.
- **Pitch:** JSON, Yarn and Unity export; an "AI proposes. You decide." copilot where users bring their own AI provider; imports from Arcweave, Twine and articy.
- **Traction:** only its own "104,000+ creators" claim (unaudited). No HN, Product Hunt or press coverage found.

### 2.2 One comparison table

Every cell restates findings cited in §2.1 and in the research notes (checked 24 Dec 2026). Dialogue Forge is included for reference.

| Tool | Positioning (own words) | Price | License | Engines | Visual or script | Community size | Main channels | Top praise | Top complaint |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Dialogue Forge** | "free, zero‑setup visual dialogue editor" | Free; Pro and Premium "Coming soon" | FSL-1.1-MIT editor; plugins planned MIT | Any, via JSON; no plugin yet | Visual graph (plus Timeline) | 5★; Bluesky 4 | Own site; ChatGPT referrals *(owner data)* | "Free editor with unlimited local files and no account required" (iTechGuides) | None public; /compare names no collaboration and no plugin |
| **Twine** | "open-source tool for telling interactive, nonlinear stories" | Free | GPL-3.0 | None native (HTML, Twee); stale third-party JSON | Visual story map | Discord ~10.6K; 3.0K★; 24,884 itch games | IF forum, Discord, third-party YouTube and HN posts | No code; publishes to HTML | Browser data loss; slows at scale; no co-editing |
| **Ink / Inky** | "A narrative scripting language for games… middleware" | Free | MIT | Unity (official), Unreal (Inkpot), web (inkjs), Godot (GodotInk, last tag 2024) | Script plus play pane; no graph | Discord ~9.3K; 5.2K★; studio Bluesky 7,032 | Third-party tutorials, community ink jam, studio posts | "Unity just worked" | No visual map; QA by playtesting |
| **Ren'Py** | "a visual novel engine" | Free | Open source, free for commercial use | It is the engine; no export | Script | Discord ~23.9K; 7.2K★ | Discord, Lemma Soft, third-party YouTube | Feature-complete VN engine | "Pseudo-python", no debugger; 2026 AI backlash |
| **Yarn Spinner** | "Write your game's dialogue. Run it in Unity, Godot or Unreal." | Core free; YS+ $60 (itch) / $75 (Asset Store); GDScript $30+ | MIT core; YSPL for GDScript and Unreal | Unity (mature); Godot C#; GDScript (alpha, paid); Unreal (pre-release) | Script (VS Code graph view) | Discord ~3.0K; Bluesky 2,978; 2.9K★ | Daily Bluesky, ~90-game showcase, values posts, stores | Values; shipped-game showcase | Godot without C#; Unreal maturity |
| **Arcweave** | "Build interactive stories at the speed of thought" | Free: 3 projects × 200 items, no commercial use; Pro $15/member/mo | Proprietary SaaS; MIT plugins | Unity, Godot, Unreal plugins | Visual, collaborative, browser | Discord ~1.1K; Bluesky 345; YT 950 | Blog, Discord webinars, Arcjam, education, AI/MCP | "super intuitive… clean layout" (own testimonials) | Cost rises with users (G2, n=2) |
| **articy:draft X** | "Narrative design for interactive projects" | Free 700 objects/project; €6.99/mo; teams from €56/mo; 0.4% of budget at €10M+ | Proprietary desktop | Unity and Unreal importers; no Godot | Visual database and flow | Unofficial Discord ~625; Bluesky 79; YT 4.14K | Prestige games, YouTube, events | Organisation, templates, exports (Steam, mostly OLD) | Subscriptions, lost upgrades, closed forum |
| **Dialogic** | "easily create in-game dialogs or fully fledged Visual Novels with Godot" | Free (Patreon) | MIT | Godot 4.5+ | Visual timeline (event blocks) | Discord ~3.1K; 6.3K★ | GitHub releases, old maker devlogs, roundups | Visual; "polish fast" (competitor blog) | Alpha since 2022; portrait and layout problems |
| **Dialogue Manager** | "A powerful branching dialogue editor and runtime for Godot" | Free; $10 on itch; $5 example projects | MIT | Godot 4.6+ (v4) | Text script; stateless runtime | Discord ~1.9K; 4.1K★; 63 store reviews | Godot Asset Store, maker YouTube, Bluesky release posts | Easy; maintained; support | Text-only; no import path from docs |
| **Pixel Crushers DS** | "Everything necessary to quickly and easily add polished interactive dialogue" | $95 list (sales at −50%) | Asset Store EULA | Unity | Visual node and outline editor; imports Ink, Yarn, Twine, articy | Discord ~1.2K; 853 ratings; Bluesky 600 | Asset Store sales, integrations, showcase posts | Support | "too cumbersome… might as well make your own" |
| **StoryFlow Editor** | "narrative design tool… visual scripting… free plugins" | $29.99 one-time | Proprietary editor; MIT plugins | Unreal 5, Unity, Godot 4 | Node graph plus Text tab (v2.0) | Discord ~373; Bluesky 56; plugins 15/8/4★ | Steam, "I spent N years" videos, SEO comparisons | 94% of 37 Steam reviews positive (text unread) | Not found |
| **ChatMapper Cloud** | "Design branching conversations. Prove they work. Ship anywhere." | Free 3 projects / 300 nodes; $19 and $79/mo | Proprietary; MIT reference parser | Unity (via Dialogue System), Yarn, Godot via Yarn/JSON, Unreal "via JSON today" | Visual, browser | "104,000+ creators" (vendor, unaudited) | Own site, relaunch and comparison pages | Not found | Not found |

### 2.3 Newer and AI-native tools (for the owner to confirm)

These came up in the research but have thin or self-reported traction. Each needs a look before you treat it as a competitor.

| Tool | What it is | Price / licence | Traction | Why it matters |
| --- | --- | --- | --- | --- |
| Arrow | Visual narrative tool, browser and desktop, JSON plus HTML player | Free, MIT | 1,397★; last release v3.1.0, 30 Jul 2025 ([GitHub API](https://github.com/mhgolkar/Arrow)) | Most-starred free standalone editor, but stalled |
| Loreline | Script language transpiled to many runtimes; Godot plugin; desktop Writer app | Free, MIT | 316★; HN **229 points** ([HN, 17 Jun 2026](https://news.ycombinator.com/item?id=48576395)) | Fastest-growing newcomer |
| Patter | Script-style desktop editor plus Unity, Unreal, Godot and JS runtimes; "no server or account" | Free, MIT | 25★, repo created Jul 2026 ([GitHub](https://github.com/patterkit/patter)) | Same "write once, run anywhere" pitch |
| Monologue | Desktop node editor; plain JSON | Name your own price, MIT | 53★; itch.io 4.8 from 6 ([itch.io](https://atomic-junky.itch.io/monologue)) | Active free alternative |
| NarrativeFlow | Browser editor, engine-agnostic JSON | From $9/mo; no free tier [VENDOR] ([narrativeflow.dev](https://narrativeflow.dev/)) | Not found | Browser rival without a free tier |
| Dialogue Designer (radmatt) | Desktop JSON editor | $9.99 itch.io / $6.29 Steam | Dormant since 2022 **[OLD]**; a third party sells a converter to Godot ([itch.io](https://itch.io/tools/newest/tag-dialogue)) | Possible stranded users |
| SproutyDialogs | Graph-based Godot plugin | Free | 191★ ([GitHub](https://github.com/SproutyLabs/SproutyDialogs)); 11 store reviews | Holds the visual slot on the Godot store |
| Small free browser JSON editors (Dialog Bench, Dialogue Tree Architect, Skein, Unfurl, Corkboard, Mitory) | Browser editors exporting JSON | Free, mostly MIT/Apache | ≤15★ or no ratings | The crowding behind you on itch.io and GitHub |
| Paid itch.io tools from late 2026 (Branchwise $8.99 with Godot 4 and web players; DIALOGUE LAB; Dialogue Desk for Godot $2; QA validators such as Linecheck) | Small paid editors and validators | $2–$13 | No ratings shown ([itch.io](https://itch.io/tools/newest/tag-dialogue)) | Building a basic editor is now cheap |
| NPCs AI Studio | Local browser workbench; authors "review AI drafts"; MCP adapter | Free, MIT, v0.1.0 | 91★ for a repo created 5 Oct 2026; no pushes after 11 Oct ([GitHub](https://github.com/koronto11/ludo-npc-ai)) | AI-native, human-in-control pattern |
| Eposyne / LoreWeaver, Talebuddy, Yoroll | AI story authoring and runtimes | Mixed | Yoroll carries a Product Hunt #1 badge (22 Nov 2026) ([Product Hunt](https://www.producthunt.com/products/yoroll)); others are vendor claims | AI tools use Product Hunt; dialogue editors don't |
| Dialogue Graph (Godot dock) | Node dialogue editor dock | Free Lite | Launch post got 1 reaction; says it was written by "an AI agent (Claude)" ([dev.to, 4 Nov 2026](https://dev.to/mst9tools/dialogue-graph-a-node-based-dialogue-editor-dock-for-godot-4-free-lite-3f51)) | Same signal as the itch.io flood |

**The AI-native field moved away from games and toward "human in control".**
- **The big NPC vendors left game NPCs** [DATA, observed positioning]. Inworld's homepage now sells "models and inference for consumer applications" and doesn't mention games ([inworld.ai, checked 24 Dec 2026](https://inworld.ai/)). Convai says "Expert AI for 3D environments" ([convai.com](https://convai.com/)). charisma.ai redirects to an AI film studio ([charismatic.studio](https://charismatic.studio/)).
- **Editors that add AI present it as reviewable assistance** [VENDOR]: ChatMapper's "AI proposes. You decide."; NPCs AI Studio's drafts "that the author reviews before adoption"; a Fab plugin with a built-in MCP server.
- **Developer sentiment is negative and rising** [DATA]. In GDC's January 2026 report, 52% say generative AI is having a negative impact, up from 30%. Design and narrative respondents are 63% negative ([GDC, Jan 2026](https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/)). By November 2026 it was 55% negative ([GDC, Nov 2026](https://gdconf.com/state-of-the-game-industry-november-2026/)).
- **Use keeps rising anyway.** 40% of developers use generative AI (same report). Third-party analyses of SteamDB say 49.9% of October 2026 Steam releases disclosed AI content ([GadgetReview](https://www.gadgetreview.com/49-9-of-all-new-games-released-on-steam-in-october-disclosed-using-ai-content-up-from-1-7-of-games-in-january-2024)).
- **Players punish undisclosed AI text.** Suzerain's expansion went "Mostly Negative" over undisclosed AI narrative content [EXPERT OPINION / reporting] ([GamingOnLinux, 8 Dec 2026](https://www.gamingonlinux.com/2026/12/after-complaints-about-ai-the-game-director-for-suzerain-apologises-and-confirms-its-use/)).

### 2.4 Gaps Dialogue Forge can own

| Gap | Who leaves it open | Who is moving in |
| --- | --- | --- |
| **Free, visual, no account, commercial use allowed** | Arcweave (account; no commercial use on free); ChatMapper (3 projects, 300 nodes); articy (registration, 700 objects, desktop); NarrativeFlow (no free tier); StoryFlow ($29.99) | Small free browser editors, including junoworks' "Dialogue Forge", with no measurable traction |
| **Visual graph plus documented engine JSON plus engine runtimes** | Twine (no native JSON); Ink (no graph); Ren'Py (no export) | StoryFlow (paid, desktop, MIT plugins); Arcweave (account, paid for commercial use) |
| **A free, permissive, GDScript-native Godot runtime behind a visual editor** | Yarn Spinner GDScript (alpha, paid "+", YSPL); Dialogic (alpha since 2022, not in the catalogs); Dialogue Manager (text only); articy (no Godot); GodotInk (last tag 2024) | Sprouty Dialogs (11 store reviews); StoryFlow's (15★) and Arcweave's (17★) Godot plugins |
| **A web/React player for a visual tool** | Yarn Spinner, Arcweave and articy ship no first-party web runtime | inkjs exists for ink (398,634 npm downloads a month), but ink is script, not visual |
| **Built-in QA: dead ends, unreachable nodes, broken conditions** | A million-word ink game relied on playtesting and fixed about 704 errors in one patch | Paid itch.io validators (QuestLink QA, Linecheck and others) |
| **A light, stateless runtime instead of a heavy suite** | Pixel Crushers ("thousands of features"); Dialogic (UI coupling) | Dialogue Manager's stateless runtime, which reviewers praise (4 of 63) |
| **Migration from stalled tools** | Arrow (no release since Jul 2025); Dialogue Designer (dormant since 2022); Twine's stale JSON importers | A $8.99 Dialogue Designer → Godot converter |
| **"Never abandoned, no lock-in"** | articy:draft 3 upgrade and forum grievances | Needs visible maintenance to be believable |
| **A one-person maker's voice** | None of Yarn Spinner, Arcweave or articy is one person | Nathan Hoad (Dialogue Manager), StoryFlow's maker |

---

## 3. The market and audience

### 3.1 Godot is the growth story; Unity is still the base

**Unity is still about half of Steam releases; Godot is small but growing fast.**
- **Steam release share:** Unity has been "regularly 50–51%", dipping to 49.4% in 2025. Unreal rose to about 20%. Godot went from 0.9% of scanned games (2020) to **7.1% (2025)**, and it's **8.6% of unreleased games** [DATA] ([GameDiscoverCo, 17 Mar 2026](https://newsletter.gamediscover.co/p/hows-pc-game-engine-usage-changing)).
- **Earlier report:** VGI's report on 2024 releases gives Unity 51%, Unreal 28% and Godot 5%. But Godot is only 1% of units sold ([VGI / Sensor Tower, Jan 2025](https://app.sensortower.com/vgi/assets/reports/The_Big_Game_Engines_Report_of_2025.pdf)).
- **Demos lead releases.** In the October 2026 Steam Next Fest, with more than 7,000 demos, Godot was 17.4%, Unity 45.9% and Unreal 12.3%. Godot was only 6% of the top 100 demos by peak players ([Game Dev Reports summarising GameDiscoverCo, 10 Nov 2026](https://gamedevreports.substack.com/p/gamediscoverco-ai-and-game-engines)).
- **Godot's own counts** [VENDOR]: 375 Godot games on Steam in 2023, 819 in 2024 and 1,229 in 2025 ([Godot blog, 6 May 2026, as reported by GamesRadar](https://www.gamesradar.com/games/roguelike/steam-stats-for-slay-the-spire-2s-engine-godot-show-strong-signs-of-exponential-growth/)).

**Jams and hobbyists show the shift first.**
- **GMTK jam:** Godot overtook Unity in 2026, 47% to 34%, after Unity had led "for the previous nine years straight" [DATA] ([Game World Observer, 29 Jul 2026](https://gameworldobserver.com/2026/07/29/unity-is-no-longer-the-leader-godot-has-become-the-most-popular-engine-at-gmtk-game-jam-2026)).
- **JetBrains survey:** Godot is used by 31% of hobbyists, up from 9% ([JetBrains, State of GameDev 2025](https://lp.jetbrains.com/the-state-of-gamedev-2025/)).
- **GDC's professional sample** looks different: Godot is about 5–6% overall and 11% at indie studios ([GDC, Jan 2026](https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/); [Game Dev Reports, 19 Nov 2026](https://gamedevreports.substack.com/p/gdc-the-state-of-the-game-industry-52b)). These numbers don't contradict each other: GDC's sample skews towards US and AAA professionals.

**Who Godot users are** [DATA, self-selected] ([Ziva summary of the Godot Community Poll 2025](https://ziva.sh/blogs/godot-community-poll-2025)):
- 9,661 respondents: **86.8% hobbyist, 71.5% solo**;
- 57.1% came from Unity;
- 77.9% use GDScript and 16.4% C#;
- 42.6% target the web.

**"Made with" pages on itch.io** [DATA] ([itch.io, checked 24 Dec 2026](https://itch.io/games/made-with-unity)):

| Engine or tool | Pages |
| --- | --- |
| Unity | 394,844 |
| Godot | 182,242 |
| Construct | 60,503 |
| GameMaker | 30,672 |
| Twine | 24,884 |
| GDevelop | 23,300 |
| Unreal | 13,291 |
| Ren'Py | 13,067 |

Godot's own manual count was about 36,000 in Feb 2026, a conflict covered in §7.

**Your exporters' engine split** is other 4, Godot 3, Unity 3, custom 2, web 1 *(owner data)*. That sample is too small to pick an engine from.

### 3.2 Releases: 2026 numbers are inflated by an AI flood

**Steam release counts jumped in 2026** [DATA]:
- **2024:** 17,315 (Gamalytic) to "nearly 19,000" (press).
- **2025:** 20,008–20,558 depending on tracker, which is +11%, "the third-lowest since Steam Direct began" ([How To Market A Game, 8 Jan 2026](https://howtomarketagame.com/2026/01/08/how-many-games-were-released-in-2025/)).
- **2026:** 34,823 by about 21 Dec ([TalkEsport](https://www.talkesport.com/news/steam-replay-2026-new-games-playtime/)) and 35,212 per Gamalytic ([Gamalytic API, checked 24 Dec 2026](https://api.gamalytic.com/steam-games/list?limit=1&date_min=1735689600000&date_max=1767225599999)).

**Much of the 2026 jump is low-earning volume.**
- **Indie share:** "Indie"-tagged releases rose from 51.6% (2025) to 60.0% (2026) (Gamalytic, checked 24 Dec 2026).
- **Earnings:** the median 2026 release earns about US$1,728, and the top 1% take 84.6% of revenue ([indietooling.com, citing Alinea, 5 Dec 2026](https://indietooling.com/posts/steam-releases-30000-games-2026)).
- **AI disclosure:** second-hand counts put it at about 40%+ of 2026 releases, and the sources disagree (§7).

**itch.io pages doubled, but downloads didn't.** New pages per day went from about 3,000 (Aug 2026) to "regularly surpassing 6,000". itch.io says "the number of downloads and purchases has *not* doubled" ([Game Developer, 2 Nov 2026](https://www.gamedeveloper.com/pc/number-of-game-pages-doubles-on-itch-io-as-ai-clones-flood-the-store)). The site had **1,972,166** game pages on 24 Dec 2026 ([itch.io, checked 24 Dec 2026](https://itch.io/games)).

**Population figures are old or general.** The only game-developer estimate is SlashData's **11.1 million** (Q1 2024, hobbyists included, **[OLD]**) ([SlashData](https://www.slashdata.co/blog/there-are-11-1-million-game-developers-in-the-world)). SlashData counts 47.2 million developers of all kinds in 2025 ([SlashData](https://www.slashdata.co/blog/global-developer-population-trends-2025-how-many-developers-are-there)).

### 3.3 Branching narrative is a steady quarter of Steam

**About a quarter of Steam releases are branching-narrative games** [DATA] ([Gamalytic API, checked 24 Dec 2026](https://api.gamalytic.com/steam-games/list?limit=1&tags=Visual%20Novel)).
- **Scale:** about **4,913 releases in 2025 (24.0%)** carry at least one of Choices Matter, Multiple Endings, Visual Novel or Interactive Fiction. In 2026 it's 7,551 (21.4%).
- **Trend:** the share held at about 23–24% in 2023–2025. "Choices Matter" is the fastest-growing of the four, at 11.5% of 2026 releases.

**itch.io's narrative pages are large too:** **62,491** visual novels and **50,433** interactive-fiction pages, all-time and including jam entries ([itch.io, checked 24 Dec 2026](https://itch.io/games/genre-visual-novel); [itch.io](https://itch.io/games/tag-interactive-fiction)).

**The key missing number:** what share of branching-narrative games use an external dialogue tool rather than hand-rolled systems. It wasn't found, and no tool-usage survey exists.

### 3.4 Jams: big general jams are Godot-first; narrative jams are small

**General jams keep growing** [DATA]:
- **GMTK** grew from 6,677 entries (2023) to **10,503** (2026) ([itch.io](https://itch.io/jam/gmtk-2023); [itch.io](https://itch.io/jam/gmtk-jam-2026)).
- **Brackeys** runs at about 1.4–2.3K entries per edition ([itch.io](https://itch.io/jam/brackeys-16)).
- **Ludum Dare 59** had 1,637 games ([ldj.am](https://ldj.am/59)).
- **Global Game Jam 2025** had 35,371 registered participants ([GamesMarket](https://www.gamesmarket.global/ggj2025-more-than-35000-jammers-joined-the-2025-global-game-jam-8234d329cc449b3bc5ac341298dfdd0e/)).

**Narrative jams and competitions are small** [DATA]:
- **IFComp 2025:** 85 entries ([intfiction.org, 19 Oct 2025](https://intfiction.org/t/ifcomp-2025-games-by-development-system-belated-post/77360)).
- **Spring Thing 2026:** 22 entries ([Spring Thing](https://www.springthing.net/2026/play.html)).
- **NaNoRenO:** fell from 182 entries (2025) to 94 (2026) ([itch.io](https://itch.io/jam/nanoreno-2025); [itch.io](https://itch.io/jam/nanoreno-2026)).
- **inkJam:** grew from 16 to 33 ([itch.io](https://itch.io/jam/inkjam-2026)).
- **Arcjam:** 119 (2025) and 105 (2026).
- **Godot Wild Jam #90:** 129 entries ([itch.io](https://itch.io/jam/godot-wild-jam-90)).

### 3.5 Narrative designers: a growing role, hard hit by layoffs, hostile to AI, and never counted

**GDC's role data** [DATA] ([GDC 2025 report, Jan 2025](https://investgame.net/wp-content/uploads/2025/03/0794a269-d5c4-4994-9bcf-8c5730d0815e_2025_GDC_State_of_the_Game_Industry_report-1.pdf)):
- **Narrative/writing is the fastest-growing role:** 17% of respondents, up from 14%.
- **It's also the role hit hardest by layoffs:** 19% were laid off, against 11% overall.
- **They lean against AI:** design and narrative respondents were 63% negative on generative AI in January 2026.
- **But some use it:** Unity's vendor survey says 44% of 300+ developers use AI "for writing and narrative design" [VENDOR] ([Wccftech](https://wccftech.com/unity-2026-game-development-report-points-to-smaller-teams-making-games-in-less-time-with-ai/)).

**Nobody counts narrative designers or their tools.** Not found: a headcount of narrative designers, a survey of narrative-tool market share, and the sizes of r/narrativedesign and r/gamewriting.

### 3.6 Where they gather

| Venue | Size (approximate; see caveats) | Source |
| --- | --- | --- |
| r/gamedev | 1,991,627 | [RedPulse, 24 Dec 2026](https://redpulse.io/subreddit-research/r/gamedev/) |
| r/Unity3D / r/IndieDev / r/godot | 451,993 / 368,082 / 325,286 | RedPulse ([r/godot](https://redpulse.io/subreddit-research/r/godot/)) |
| r/RenPy / r/interactivefiction / r/twinegames | 33,330 / 13,972 / 12,968 | [RedPulse](https://redpulse.io/subreddit-research/r/RenPy/) |
| r/visualnovels (mostly readers) | 610,779 | RedPulse |
| Discord: Game Dev League / Official Unity / Unreal Source | 141,594 / 140,191 / 126,792 | [Discord invite API, checked 24 Dec 2026](https://discord.com/api/v10/invites/unity?with_counts=true) |
| Discord: Brackeys / Godot Engine / Godot Café | 104,446 / 85,523 / 81,800 | Discord invite API |
| Discord: Ren'Py / IGDA / Twine / inkle / Yarn Spinner | 23,886 / 12,356 / 10,557 / 9,258 / 2,988 | Discord invite API |
| Bluesky: itch.io / SteamDB / Godot / GMTK | 167,141 / 47,095 / 46,155 / 41,062 | [Bluesky API, checked 24 Dec 2026](https://public.api.bsky.app/xrpc/app.bsky.actor.getProfiles?actors=itch.io&actors=godotengine.org&actors=unity.com&actors=gamemakerstoolkit.com) |
| Bluesky: IGDA / Unity / inkle / Yarn Spinner / IGDA Game Writing SIG | 8,527 / 7,882 / 7,032 / 2,978 / 141 | Bluesky API |
| Mastodon: mastodon.gamedev.place | 35,827 accounts, **4,332 active in the last month** | [Mastodon API, checked 24 Dec 2026](https://mastodon.gamedev.place/api/v2/instance) |

**Caveats:**
- **Reddit sizes are unreliable.** Reddit hid member counts in September 2025 ([Tubefilter, 10 Sep 2025](https://www.tubefilter.com/2025/09/10/reddit-new-performance-metrics-member-count-visitors-contributions/amp/)), and trackers now disagree by up to 2×.
- **Godot users are unusually visible.** Godot's Bluesky following is about 6× Unity's official account, and its Discords are about as large as Unity's.
- **Indie gamedev news now breaks on Bluesky.** itch.io announced its upload data there, and GMTK publishes its jam engine stats there ([Game Developer](https://www.gamedeveloper.com/pc/number-of-game-pages-doubles-on-itch-io-as-ai-clones-flood-the-store); [Game World Observer](https://gameworldobserver.com/2026/07/29/unity-is-no-longer-the-leader-godot-has-become-the-most-popular-engine-at-gmtk-game-jam-2026)).

### 3.7 How they choose and drop tools

**Developers learn from docs, GitHub and YouTube** [DATA]:
- documentation about 68%, GitHub 67% and YouTube 61% ([Stack Overflow survey 2025, via Tech Elevator](https://www.techelevator.com/learning-to-code-in-2025-insights-from-the-stack-overflow-developer-survey/));
- 46% don't trust the accuracy of AI tools' output ([Stack Overflow, 2025](https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/)).

**Early-career developers lean on social media and AI chat** **[OLD]**: 50% use social media against 31% of experienced developers, and 30% use AI chatbots against 22% ([SlashData, 25 Oct 2024](https://www.slashdata.co/post/where-do-developers-go-to-stay-up-to-date)).

**No game-specific survey of how developers discover tools was found.**

**Why people leave the incumbents** (anecdotes, one person each):
- **Twine:** users leave at the hand-off into an engine. One developer moved the text into Unity "so the rest of development would happen in one place" ([itch.io devlog](https://haleyrp1803.itch.io/the-pazzi-conspiracy/devlog/236262/narrative-from-twine-to-unity)).
- **Ink:** writers stay because it feels like writing rather than flowcharting ([intfiction.org, 30 Jun 2026](https://intfiction.org/t/ink-inky/80845)).
- **Dialogue Manager:** beginners can't get from a document to its format ([Godot Forum, 10 Feb 2026](https://forum.godotengine.org/t/dialogue-manager-3-problems/133060)).
- **Pixel Crushers:** users find it "too cumbersome" ([Asset Store reviews](https://assetstore.unity.com/packages/tools/behavior-ai/dialogue-system-for-unity-11672/reviews)).
- **Ren'Py:** values moved users in 2026 (§2.1).

**Expert advice points to smaller projects and lighter tools.** Zukowski advises indies to make smaller, quicker games [EXPERT OPINION] ([How To Market A Game, Jan 2026](https://howtomarketagame.com/2026/01/08/how-many-games-were-released-in-2025/)). Unity says 64% of studios with 10–49 staff are focusing on smaller projects [VENDOR] ([Wccftech](https://wccftech.com/unity-2026-game-development-report-points-to-smaller-teams-making-games-in-less-time-with-ai/)).

---

## 4. What works now, by channel and format

**There's no direct data on results per hour.** No public data measures signups or users per hour for any channel for a gamedev tool. What follows is the best 2025–2026 evidence per channel. "Strength" rates the evidence itself, not how much the channel matters to you.

| Channel | What the 2025–26 evidence shows | Evidence type | Strength |
| --- | --- | --- | --- |
| Short-form video | Inflated view counts; a tool maker's Shorts get 1.5–3.7K; big channels' concept explainers get 100K+ | Platform rules, vendor studies, channel snapshots | Medium–low for tools |
| Long-form YouTube | Makers' engine-plus-task tutorials get 20K–146K; vendor channels get hundreds to 13K | Channel snapshots | Medium (correlational) |
| Bluesky | Opt-in hashtag feeds reach non-followers; median post gets a few likes; voice beats volume | Public API counts | Medium |
| X | Link posts from non-Premium accounts: zero median engagement | Vendor study, 18.8M posts | Medium (not gamedev-specific) |
| Mastodon | Main gamedev server: 4,332 monthly active users | Instance API | Medium |
| LinkedIn, Threads | Links cut LinkedIn reach; Threads growing; no gamedev data | Vendor studies | Low relevance |
| Reddit | Unreadable; rules second-hand; no tool-launch data | Second-hand | Not measurable |
| Discord | Big engine servers 85–142K; tools' own servers stay small | API counts, opinion | Medium |
| Jams and itch.io | Co-hosted jam drew 119 entries, a solo one 11; tag pages hold 243–302 tools; ratings stay single-digit | Public pages | Medium |
| Newsletters | Several fit; no subscriber counts, rules or outcomes | Listings | Not measurable |
| Engine stores and plugin listings | Godot Asset Store reviews decide rank; OpenUPM median 14 downloads a month; licence gates | Public pages and APIs, official rules | Strong for visibility, weak for traffic |
| Product Hunt and Show HN | Median Show HN 2 points; 6% reach 50+; effect gone in 48 h | 188,085-post analysis | Strong (that it's a lottery) |
| Creator partnerships | Sponsorships rising; no tool examples found | Games-only data, vendor rates | Weak |
| SEO and AI visibility | "Best X" lists are 43.8% of cited page types; Reddit's weight unstable; AI sends 2–5 visits per 100 organic | Vendor studies with large samples | Medium |
| Case studies | Defaults come from an engine ecosystem plus maker content plus releases | Observational | Medium–low |

### 4.1 Short-form video (Shorts, Reels, TikTok)

**The rules changed in 2025–2026** [PLATFORM]:
- **Length:** Shorts and Reels can run up to 3 minutes and still be recommended ([YouTube Help, current](https://support.google.com/youtube/answer/15424877?hl=en); [Instagram for Creators, 21 Jan 2025](https://creators.instagram.com/blog/the-latest-with-instagram)).
- **Music:** a Short over 1 minute with an active Content ID claim is "blocked globally".
- **View counting:** since 31 Mar 2025, every play or replay of a Short counts as a view, which inflates Shorts against long-form ([TechCrunch, 26 Mar 2025](https://techcrunch.com/2025/03/26/youtube-is-changing-how-youtube-shorts-views-are-counted)).
- **Originality:** since 30 Apr 2026, Instagram stops recommending accounts that "primarily post unoriginal content" ([Instagram for Creators, 30 Apr 2026](https://creators.instagram.com/blog/rewarding-original-creators-on-instagram)).
- **Shares:** Instagram names "sends per reach" as a key ranking signal **[OLD]** ([Search Engine Journal, 3 Jul 2024](https://www.searchenginejournal.com/instagram-algorithm-shift-why-sends-matter-more-than-ever/521389/)).

**The largest benchmark** [DATA, vendor study] ([Metricool, 26 Aug 2026](https://metricool.com/short-video-report-2026)): Metricool's 2026 study covered 6,177,375 videos. TikTok gets "up to 42% more views than Instagram Reels" and "over 6 times more than YouTube Shorts". Reels lead in shares.

**In gamedev, what scales is the concept explainer, not the product demo** [DATA]:
- GDQuest's "Here's Why Gamedevs Stick 3D Characters in Capsules" got 1,462,796 views **[OLD, Nov 2024]** ([GDQuest RSS](https://www.youtube.com/feeds/videos.xml?channel_id=UCxboW7x0jZqFdvMdCFKTMsQ)).
- Brackeys' Shorts got 167K–248K in 2025 ([Brackeys RSS](https://www.youtube.com/feeds/videos.xml?channel_id=UCYbK_tjZ2OrIZFBvU6CCMiA)).
- Nathan Hoad, the closest analogue to you, gets 1,513–3,704 views per Short against 20K–146K per tutorial ([Nathan Hoad RSS](https://www.youtube.com/feeds/videos.xml?channel_id=UCZrNPqjLoBUY66z1hPm8Qug)).

**Native edits beat reposts.** One indie-games guide says reposted long-form "consistently underperform[s] natively edited short clips" [EXPERT OPINION, undated] ([presskit.gg](https://presskit.gg/field-guides/tiktok-indie-game-marketing)).

**Not found:** any study comparing tool demos, devlogs and before/after clips, and any 2025–2026 TikTok ranking guidance.

### 4.2 Long-form YouTube

**YouTube says search rewards the match, not raw views** [PLATFORM]. Search ranks on "How well the title, description, and video content match the viewer's search" and on engagement, and "Search results are not a list of the most-viewed videos" ([YouTube Help, Performance FAQ, current](https://support.google.com/youtube/answer/141805?hl=en)).

**Dialogue-tool videos follow that pattern** [DATA, checked 24 Dec 2026].
- **Tutorials named for the task win.** Nathan Hoad's "Beginner dialogue tutorial for Godot 4" has 146K views; his release walkthroughs have 26K–79K. His channel has 7.6K subscribers and 541,155 lifetime views ([YouTube](https://www.youtube.com/channel/UCZrNPqjLoBUY66z1hPm8Qug/videos)).
- **Vendor channels mostly stay small:**
  - Yarn Spinner's best video is a 6-minute Unity getting-started tutorial at 13,340; its Godot one got 1,048 in its first month ([Yarn Spinner RSS](https://www.youtube.com/feeds/videos.xml?channel_id=UCzn3VnKsje0td8QzyE_LlqA));
  - Pixel Crushers' 2026 how-tos get 219–803 ([Pixel Crushers RSS](https://www.youtube.com/feeds/videos.xml?channel_id=UCzjJjdKeVL0AkHJPZ5ybnKw));
  - Arcweave's 2026 webinars get 42–184 ([YouTube](https://www.youtube.com/@arcweave_official/videos)).
- **Release trailers get hundreds; maker stories and essays get more:** StoryFlow's "I spent N years building this" videos get about 10K, a gamedev essay 63,861, and its release trailer 397.
- **Third-party tutorials can be larger still:**
  - DevWorm's Dialogic tutorial: 66,140 **[OLD, Apr 2024]** ([YouTube](https://www.youtube.com/watch?v=Tmy1tzhDLl4));
  - Indierama's Spanish Dialogue Manager tutorial: 40,021 (May 2025) ([YouTube](https://www.youtube.com/watch?v=wzbLpcRD8xE));
  - LazyGames' Dialogic 2 series: 4,826 (Jul 2026) ([YouTube](https://www.youtube.com/watch?v=CMccUfzevD8)).
- **Length:** the best dialogue-tool videos run about 5–8.5 minutes.

**The time cost is high.** Zukowski: "you must dedicate all of your time to posting videos… it is a full time job" [EXPERT OPINION, **OLD**, about game devlogs] ([How To Market A Game, 2023](https://howtomarketagame.com/?p=2892)).

### 4.3 X, Bluesky, Mastodon, LinkedIn, Threads

**Bluesky is smaller than its peak but has the best gamedev discovery layer.**
- **Usage is down** [DATA]: mobile monthly users fell from about 22.1M (Q4 2024 average) to 10.7M (Q2 2026). X still has about 302M mobile monthly users, and Threads has 147M daily users, +21.3% year on year ([TechCrunch, citing Similarweb, 11 Aug 2026](https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/)).
- **Hashtag feeds reach non-followers** [DATA] ([Bluesky API, 24 Dec 2026](https://public.api.bsky.app/xrpc/app.bsky.feed.getFeedGenerator?feed=at://did:plc:4jrld6fwpnwqehtce56qshzv/app.bsky.feed.generator/game-dev); [popular feeds query](https://public.api.bsky.app/xrpc/app.bsky.unspecced.getPopularFeedGenerators?query=game%20dev)).
  - The "Game Dev" feed by trezy.codes has **9,329 likes**. Posts opt in with "game" plus a word such as dev, design, narrative or writing.
  - Other feeds: "Godot 💙" 1,087, "Indie Devs & Games" 974, "Game Narrative & Writing" 625, "Screenshot Saturday" 454, "Unity Engine" 49.
- **Posts in those feeds get few likes** [DATA, sample biased low] ([getFeed API](https://public.api.bsky.app/xrpc/app.bsky.feed.getFeed?feed=at://did:plc:4jrld6fwpnwqehtce56qshzv/app.bsky.feed.generator/screenshot-sat&limit=100)). The Game Dev feed carries 200+ posts an hour, with **median 3 likes** and 14% at zero. The Screenshot Saturday feed has a median of 8.
- **Your own posts behaved the same way:** hashtag posts got 4–10 likes, posts without hashtags got 0 *(owner data)*.
- **Personality beats release posts:** Yarn Spinner's humour and values posts beat its release posts by 2–6× (§2.1). Nathan Hoad's release posts get 62–106 likes ([Bluesky](https://bsky.app/profile/nathanhoad.net/post/3n4zdrh2nds2r)).

**X** [DATA, vendor study] ([Buffer, 14 Oct 2025](https://buffer.com/resources/links-on-x/)): since March 2025, link posts from non-Premium accounts have had median engagement "stuck at zero". That's from 18.8M posts. X says "Links are not deboosted" [PLATFORM] ([Roboin, 20 Oct 2025](https://roboin.io/article/en/2025/10/20/x-product-chief-denies-rumor-that-link-posts-are-deboosted/)). Zukowski calls gamedev Twitter "very insular", which for a dev tool means it reaches developers [EXPERT OPINION, second-hand] ([Trapster summary](https://www.trapster.gg/blog/twitter-for-game-developers)).

**Mastodon is niche.** mastodon.gamedev.place has 4,332 monthly active users. Yarn Spinner's Mastodon has been dormant since Jul 2026 ([Mastodon](https://team.yarnspinner.dev/@yarnspinner)).

**LinkedIn penalises link previews** [DATA, vendor study, 22.5M posts] ([Buffer, 21 Dec 2026](https://buffer.com/resources/data-linkedin-links/)):
- a link preview card cuts impressions by 28%;
- a URL in the post text cuts them by 16%;
- a link in the first comment had 15% more impressions, but those accounts chose the tactic themselves, so this isn't proof.

**Threads:** no gamedev data. Buffer estimates that replying to comments lifts engagement by 42% on Threads, 8% on X and 5% on Bluesky [DATA, via search summary] ([Buffer, 2026](https://buffer.com/resources/state-of-social-media-engagement-2026/)).

### 4.4 Reddit

**No researcher could read Reddit,** so everything here is second-hand.

- **Member counts are gone.** Reddit replaced them with weekly visitors and contributions in September 2025 [DATA] ([Social Media Today, Sep 2025](https://www.socialmediatoday.com/news/reddit-updates-subreddit-activity-metrics/759689/)).
- **r/gamedev's rules are quoted as "This community is not for self-promotion."** A link-only post "will result in a ban" ([OneUp, 12 Dec 2026](https://oneup.today/blog/best-subreddits-to-promote-your-indie-game)).
- **r/Unity3D's rules are quoted as** "Posts should be more than just links to storefronts or download pages", with two posts a week per project and a flair required. Its Resources/Tutorial flair covers assets ([OneUp](https://oneup.today/blog/best-subreddits-to-promote-your-indie-game)).
- **r/godot routes promotion through flairs,** going by a March 2024 mod post **[OLD]**.
- **Postmortems with real numbers do well on r/gamedev** [EXPERT OPINION] ([Steam Page Analyzer, 7 Sep 2026](https://www.steampageanalyzer.com/blog/reddit-indie-game-marketing)).
- **The well-known successes are games, not tools, and old.** *Laysara*'s r/gaming post brought 11,000 wishlists in 24 hours (2022, **[OLD]**). **Tool-launch posts with numbers: not found.**

### 4.5 Discord

**Big engine servers are where the people are** [DATA] ([Discord invite API, checked 24 Dec 2026](https://discord.com/api/v10/invites/godotengine?with_counts=true)): Official Unity 140K, Godot Engine 86K, Brackeys 104K. Their promotion and showcase rules sit behind a rules screen and weren't read.

**Tools' own servers stay small.** Across the tools measured, a tool's own server holds about 0.5–1 member per GitHub star: Dialogic 3,058, Dialogue Manager 1,913, Yarn Spinner 2,987.

**Advice warns about empty servers** [EXPERT OPINION]. "Most indie servers are ghost towns because they were built too big, too soon" ([Bugnet](https://bugnet.io/blog/how-to-run-a-discord-community-for-your-game)). PC Gamer advises against one for "an overworked indie game dev without a community manager" ([PC Gamer](https://www.pcgamer.com/please-stop-making-discord-servers-for-things-that-shouldnt-be-discord-servers)).

Dialogue Manager's reviewers mention its Discord (8 of 63 reviews mention support or community).

### 4.6 Jams and itch.io

**itch.io's Tools section is big, but the dialogue tags are small.**
- **Size** [DATA] ([itch.io, checked 24 Dec 2026](https://itch.io/tools)): 57,515 tools. The relevant tags hold 243 ("dialogue"), 286 ("narrative") and 302 ("interactive-fiction") tools.
- **Ranking:** the "Popular" formula is unpublished. Forum posts say promoting a project outside itch.io helps its Popular placement [EXPERT OPINION, summarised from search; staff authorship unverified] ([itch.io forum](https://itch.io/t/4379248/how-are-metrics-weighted-for-popular-and-new-popular)).
- **Ratings stay small even for liked tools:** Dialogue Designer has 28, Monologue 6, Loreline Writer 4.

**Jams run alone draw few entries.**
- **Arcweave's own jam vs a co-hosted one:** a jam Arcweave ran alone drew 11 entries; the one co-hosted with the IGDA Game Writing SIG drew 119 [DATA] ([Arcweave](https://arcweave.com/arcjams); [itch.io](https://itch.io/jam/game-writing-sig-arcjam-2025)). The 2026 edition, with Arcweave as "sole organizer", still drew 105 under the established name (§7).
- **inkJam is community-run:** 16 entries in 2025, and its page says it isn't associated with inkle ([itch.io](https://itch.io/jam/inkjam-2025)).
- **Not found:** any published rule on promoting a tool inside someone else's jam.

### 4.7 Newsletters

**Several newsletters fit:**
- **Godot:** the official Nodeletter ([Godot Forum, 21 Jan 2025](https://forum.godotengine.org/t/godot-newsletter/99024)) and the bi-weekly Godot Digest ([Substack](https://godotdigest.substack.com/about)).
- **Unity:** Game Dev Digest ([gamedevdigest.com](https://gamedevdigest.com/)).
- **Discovery and design:** GameDiscoverCo (focused on games) and GMTK Digest ($3 a month).
- **Narrative:** Narrative News, Narrative Design Talk and others ([Substack](https://narrativenews.substack.com/about)).

**None publishes subscriber counts, submission rules or a sponsorship rate card** (not found).

**Vendor benchmarks for small newsletters vary widely** [VENDOR]: $50–$250 a placement for lists under 5,000 subscribers ([beehiiv](https://www.beehiiv.com/blog/newsletter-sponsorship-cost)), and a niche CPM of $23.01 ([Paved](https://www.paved.com/blog/newsletter-sponsorship-rates/)).

### 4.8 Engine asset stores and plugin listings

**Godot** [PLATFORM / DATA].
- **The new store replaces the old library.** The Godot Asset Store "is live and stable and will be fully integrated in Godot 4.7". The old Asset Library is deprecated and will go read-only "in the near future", and nothing migrated automatically ([Godot Foundation, 22 May 2026](https://godotengine.org/article/introducing-the-godot-asset-store/)).
- **The store shows reviews, not download counts.**
- **Its listing rules** ([Godot Asset Store guidelines, checked 24 Dec 2026](https://store.godotengine.org/guidelines/)):
  - the licence must match and ship inside the download, with a copyright line;
  - "Descriptions cannot just be a URL to your repository";
  - tags can't be the asset's name;
  - a 16:9 thumbnail is required, and it must not be dominated by text;
  - no licence whitelist is stated.
- **The visual dialogue slot is thinly held.** Sorted by reviews, the "dialogue" results run: Dialogue Manager 63, Orchestrator 11, Sprouty Dialogs 11, then 3 or fewer ([Godot Asset Store, checked 24 Dec 2026](https://store.godotengine.org/search/?query=dialogue&sort=reviews_desc)).
- **The old Asset Library adds little proof.** It takes "free and open source software licenses" only, with manual approval that "may take up to a few days" ([Godot docs](https://docs.godotengine.org/en/stable/community/asset_library/submitting_to_assetlib.html)). It shows rating 0 for every dialogue asset and sorts by last update ([AssetLib API, checked 24 Dec 2026](https://godotengine.org/asset-library/api/asset?filter=dialogue&godot_version=any)).

**Unity** [PLATFORM / DATA].
- **OpenUPM requires "The package must be open-source and hosted on GitHub"** ([OpenUPM docs](https://openupm.com/docs/adding-upm-package.html)). Across its 4,367 packages, the median gets **14 downloads a month**. In dialogue: Yarn Spinner 1,491, ink 143, StoryFlow 37 ([OpenUPM API, checked 24 Dec 2026](https://api.openupm.com/packages/extra)).
- **The Unity Asset Store requires its standard EULA** ([Unity support](https://support.unity.com/hc/en-us/articles/115005853223-Is-it-possible-to-add-a-custom-license-to-my-asset)).

**npm** [DATA] ([npm API, checked 24 Dec 2026](https://api.npmjs.org/downloads/point/last-month/inkjs)): inkjs gets 398,634 downloads a month. Other dialogue runtimes get hundreds: yarn-bound 1,884, react-dialogue-tree 630.

**Awesome lists** [DATA] ([GitHub, checked 24 Dec 2026](https://github.com/godotengine/awesome-godot)):
- awesome-godot (11,144 stars): "Projects must have a free/libre license".
- Calinou/awesome-gamedev: "only… freedom-respecting things".
- awesome-unity: "not meant to be used as a list to advertise your own assets".
- magictools accepts free proprietary tools.

**Plugins alone draw little.** StoryFlow's three MIT plugins have 15, 8 and 4 stars, and their release zips were downloaded 2–32 times ([GitHub API](https://github.com/storyflow-editor)).

**Unreal's Fab:** discovery and licence rules not found.

### 4.9 Product Hunt and Show HN

**Product Hunt changed how launches work** [PLATFORM] ([Product Hunt changelog](https://www.producthunt.com/changes)):
- since 2 Sep 2025, launches go live automatically at midnight PT;
- since Oct 2025, moderators choose what's featured above the fold;
- since 11 Dec 2025, the leaderboard ranks by points (upvotes plus comments).

**Product Hunt outcomes are self-reported and small.** A developer journaling app at #3 of the day got 150 signups ([Product Hunt forum](https://www.producthunt.com/p/general/what-s-your-real-conversion-outcome-from-a-product-hunt-launch)). An AI game engine got 324 upvotes ([hunted.space](https://hunted.space/dashboard/nitrode-ai-game-engine/launches/nitrode)). **No dialogue-editor launch on Product Hunt was found**; the narrative launches there are AI story builders.

**Show HN is a lottery** [DATA] ([Daniel King, 23 Apr 2026](https://danfking.github.io/blog/2026/04/23/show-hn-by-the-numbers/)). Across 188,085 Show HN posts:
- the median gets **2 points**, and only 6% reach 50 or more;
- posts gain about 1.4 GitHub stars per point;
- **92% of the star effect is gone within 48 hours**.

**Show HN's own rules affect framing** [PLATFORM] ([HN](https://news.ycombinator.com/showhn.html)):
- it is for things "other people can play with", without "signups or emails";
- "New features and upgrades ('Foo 1.3.1 is out') generally aren't substantive enough";
- "Don't post quickly-generated one-offs".

**Dialogue tools have always scored low on HN; broad visual tools do far better** [DATA] ([HN Algolia, checked 24 Dec 2026](https://hn.algolia.com/api/v1/search?query=dialogue&tags=show_hn)):
- **Dialogue tools:** 1–4 points on HN (Yarn Spinner's Show HNs 1–2, Arcweave's posts 1–4), and 0 HN stories at all for Dialogic, Dialogue Manager, Pixel Crushers or StoryFlow.
- **Broad visual tools:** pixel-art and level editors reach 165–644 points.
- **The niche's one breakout came from a technical angle.** Loreline seeded the Haxe forum first, then got 75 points with an engineering-framed Show HN. The 229-point front page came later, from someone else's submission ([HN, 28 Mar 2026](https://news.ycombinator.com/item?id=47555035); [HN, 17 Jun 2026](https://news.ycombinator.com/item?id=48576395)).

### 4.10 Creator partnerships

**Sponsorship is growing, but nothing tool-specific was found.**
- **Volume** [DATA]: YouTube saw 65,759 sponsored videos in H1 2025, up about 54% year on year ([Tubefilter, 22 Oct 2025](https://www.tubefilter.com/2025/10/22/gospel-stats-youtube-sponsorship-landscape-report/)).
- **Prices** [VENDOR, unreliable]: published tech CPMs range from $8 to $100.
- **No example of a gamedev tool sponsoring a creator, with cost or outcome, was found.**

**Audience fit matters more than size, in game data** **[OLD]**: 1M views from a kids-oriented YouTuber sold about 300 copies, while Markiplier's 1.6M sold 4,800 ([Code Monkey, Game Dev Report, 3 Nov 2024](https://gamedevreport.beehiiv.com/p/do-millions-of-views-convert-to-sales-and-robotic-fingers)).

**Free coverage has happened for free tools:**
- GameFromScratch covered articy's free version (39,349 views, **[OLD]**) and Dialogue Manager (10,419, **[OLD]**) ([YouTube](https://www.youtube.com/watch?v=nqYMdGlQviU); [YouTube](https://www.youtube.com/watch?v=BLRJvjclKWk)).
- Phantom Camera's README credits YouTube overviews in three languages ([GitHub](https://github.com/ramokz/phantom-camera)).

### 4.11 SEO and AI-assistant visibility

**What AI answers cite** [DATA, vendor studies]:
- **"Best X" lists dominate.** In software, product and agency prompts, they were **43.8%** of all cited page types. 79.1% of the cited lists had been updated in 2025, and 35% sat on low-authority domains ([Ahrefs, 4 Dec 2025](https://ahrefs.com/blog/best-lists-research/)).
- **Search results and title match matter** (1.4M ChatGPT prompts) ([Ahrefs, 15 Apr 2026](https://ahrefs.com/blog/chatgpt-citations-study/)):
  - search results produced 88% of cited URLs;
  - cited pages' titles matched the prompt better (0.602 vs 0.484 similarity);
  - natural-language URL slugs were cited more often (89.78% vs 81.11%);
  - URLs that came in through Reddit were cited only 1.93% of the time.

**Reddit's weight in ChatGPT is unstable:**
- Early 2026: Reddit was 11.97% of ChatGPT citations, behind Wikipedia at 13.15%. On Google AI Mode, fandom.com led at 7.16% ([Similarweb, 14 Apr 2026](https://aisearch.similarweb.com/blog/most-cited-domains-llms/)).
- After an 8 Aug 2026 change, Reddit's ChatGPT share fell from 3.8% to about 0.5% ([Semrush, 26 Aug 2026](https://www.semrush.com/blog/reddits-citations-in-chatgpt-fall/)).

**How ChatGPT search works** [PLATFORM] ([OpenAI Help, checked 24 Dec 2026](https://help.openai.com/en/articles/9237897-chatgpt-search)):
- it rewrites queries for unnamed search providers;
- it weighs match, recency and intent;
- a site must allow OAI-SearchBot and OpenAI's IP ranges.

**Bing now reports AI citations** [PLATFORM] ([Bing blog, Feb 2026](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)). Bing Webmaster Tools' "AI Performance" report (Feb 2026) shows citations across Copilot and Bing, but not ChatGPT.

**AI traffic is now common but small** [DATA] ([SE Visible, 12 Nov 2026](https://visible.seranking.com/blog/ai-traffic-adoption-study/)). Across 28,500 sites, 79.2% now get some AI traffic, typically **2–5 AI visits per 100 organic visits**. ChatGPT sends about 3 of every 4 AI referrals.

### 4.12 Case studies

**Excalidraw grew from an audience its founder already had** **[OLD]**. Growth came from his existing Twitter audience and zero friction: he "had to actively prevent people from adding… login". It reached about 12K active users and 1.5K stars in two weeks ([Vjeux, 15 Jan 2020](https://blog.vjeux.com/2020/uncategorized/reflections-on-excalidraw.html)). Its 2020 Show HN got only 30 points. Today the npm package gets 9,022,063 downloads a month ([npm API, checked 24 Dec 2026](https://api.npmjs.org/downloads/point/last-month/@excalidraw/excalidraw)).

**LDtk rode its maker's credentials** **[OLD]**. It was positioned as "from the director of Dead Cells", and a third-party HN post got 296 points ([deepnight.net](https://deepnight.net/?p=4268)).

**Pixelorama scored 1–3 points on HN, yet had 217,871 release downloads in the last 12 months** and is #8 in itch.io's Top Tools [DATA].

**Aseprite is the closest licence analogue to FSL**: source-available, 41,783 stars, a 14,883-member Discord.

**The category's defaults all followed the same pattern** (§2.1): Dialogue Manager, Dialogic and Phantom Camera grew alongside the engine, with frequent releases, multiple listings and maker or third-party videos.

**Not found:** any maker's numbers-backed account of which channels drove growth.

---

## 5. What this means for Dialogue Forge

These are implications, not a strategy: no channel ranking, experiments or Marketing-sheet rows. Each is labelled **Evidence** (follows from the findings) or **Judgement call** (a reading the evidence allows but doesn't prove).

| # | Implication | Basis | Rests on |
| --- | --- | --- | --- |
| **Presence and proof** | | | |
| 1 | The binding constraint is off-site proof (stars, ratings, reviews, lists, mentions), not on-site SEO, which is largely done. | Evidence | §1.2, §1.7, §1.8 |
| 2 | The three places a developer checks first don't show the editor or any engine code: the landing page, the trailer thumbnail and the README's first screen. Exports go to many engines (other, Godot, Unity, custom, web), but the guide's code is TypeScript only, so most exporters have to translate it themselves. | Evidence | §1.2, §1.4, §1.5; owner data, n=13 |
| 3 | On clean data, conversion is a problem as well as reach. Of 30 people who created a project, 11 built a branch and 8 activated. ChatGPT visitors create projects but rarely activate (1 of 34). The samples are small enough for one week to change the picture. | Evidence | §1.1 |
| 4 | "Dialogue Forge" alone is ambiguous: other tools use the name on itch.io, npm, GitHub, arXiv and YouTube, and one has your pitch plus a promise of Godot and Unity parsers. A list writer or assistant could merge their facts (a $9.99 desktop app; Yarn, Ink and Ren'Py export) into yours. | Collisions: evidence. Merging: judgement call (untested) | §1.9 |
| 5 | Uptime is a marketing asset. The one listing gained in December was added while the site showed "deployment paused", and a bot checkpoint answered 429 to robots.txt and llms.txt the morning of the audit. | Evidence | §1.1, §1.2 |
| 6 | Links you control off-site (GitHub homepage, YouTube channel link) still point to www, which matches the www duplicates in Search Console and how one search index stores the site. | Evidence | §1.1, §1.4–§1.6 |
| **Engine ecosystem (v1.7)** | | | |
| 7 | On Godot, ranking and social proof live on the new Godot Asset Store, which has reviews and is built into 4.7. The deprecated Asset Library shows rating 0 for everyone. The visual-editor slot on the store is weakly held: Sprouty Dialogs and Orchestrator have 11 reviews each, and Dialogic 2 isn't listed. | Evidence | §4.8, §2.1 |
| 8 | Putting the runtimes under MIT in their own repos is what makes OpenUPM, the Asset Library, awesome-godot and Calinou's list reachable at all; the FSL editor can't enter any of them. | Rules: evidence. Acceptance of these repos: untested | §4.8 |
| 9 | A listing works as a mention and a review counter, not a traffic source. OpenUPM's median package gets 14 downloads a month, and StoryFlow's MIT plugins have 15, 8 and 4 stars. | Evidence | §4.8 |
| 10 | Godot is where a free visual tool faces the weakest incumbents and the fastest growth. Unity is the bigger base, but its defaults took years to build (853 ratings; 1,491 OpenUPM downloads a month), and its Asset Store imposes its own EULA. Yarn Spinner's YSPL code is off limits, but its MIT core isn't. | Evidence | §2.1, §3.1, §4.8 |
| 11 | Once runtimes ship, maintenance becomes visible marketing. Reviewers reward updates and support. Integrations breaking on new engine versions is a complaint seen across tools, and it becomes your exposure too. | Evidence | §2.1; Yarn Spinner and Pixel Crushers known issues |
| **Content, community, launches** | | | |
| 12 | Among all formats in the evidence, a maker-made tutorial per runtime, titled for the search ("dialogue in Godot 4"), has the strongest analogue. The 1.8-07 tutorials deliverable lines up with it. | Evidence (observational, correlation not cause) | §4.2, §4.12 |
| 13 | On Bluesky, reach to non-followers runs through opt-in hashtag feeds, and your own posts behaved exactly that way. Expect a few likes per post, and a following in the low thousands at most after years (Yarn Spinner ≈3K). | Evidence | §1.1, §4.3 |
| 14 | No evidence favours spending time on X link posts, LinkedIn preview cards or Threads for this audience. | Evidence | §4.3 |
| 15 | Reddit can't be measured from outside, and r/gamedev's quoted rules exclude self-promotion. Any Reddit plan rests on checking each sidebar by hand. | Evidence (second-hand) | §4.4 |
| 16 | Show HN and Product Hunt are lotteries for this category. A "v1.7 is out" post runs against Show HN's own guidance. The niche's one recent breakout came from a technical angle after seeding a niche community. | Evidence | §4.9 |
| 17 | Borrowed communities outperform owned ones. A jam co-hosted with an existing community beat a tool's solo jam (119 vs 11 entries, an imperfect comparison). A tool's own Discord serves existing users rather than finding new ones. | Evidence | §4.5, §4.6, §7 |
| 18 | AI-visibility work points at "best X" lists and title-matched pages. You're missing from most 2026 lists and from AlternativeTo, and the one list that names you gets facts wrong. | Evidence (vendor studies) | §1.7, §4.11 |
| **Positioning** | | | |
| 19 | The core audience leans against generative AI, and your itch.io page already says "No generative AI was used". A v2.0 "AI Narrative Assistant" would have to fit the human-in-control norm (opt-in, reviewable, bring your own key) or be rethought. Any model calls are also an upkeep change under the project's rules. | Judgement call (on evidence) | §2.3, §3.5 |
| 20 | A plain, honest, personal voice fits what performs for small tools: Yarn Spinner's humour and values posts, and HN's taste for clean free tools. Your /compare already names its own weaknesses in that spirit. | Judgement call | §2.1, §1.2 |
| 21 | "No account, in the browser" inherits Twine's documented reputation for losing work. Data safety is a recurring complaint across editors (Arrow, Dialogue Designer). | Judgement call (on evidence) | §2.1, §2.3 |
| 22 | Writers' strongest objection to graph tools is "managing a flowchart". StoryFlow added a Text tab and Yarn Spinner has a graph view; your Timeline is the existing answer. | Judgement call | §2.1, §3.7 |
| 23 | No public data ranks channels by results per hour. Only your own UTM-tagged analytics can. | Evidence | §4 intro |

---

## 6. Existing plans: keep, overturn, missing

Read-only review of four repository files against the evidence above. Dates: the strategy doc is from 6 Dec 2026, so it predates the trailer (12 Dec), the itch.io page (16 Dec), and the swap that made Runtime Ecosystem v1.7 and Collaboration v1.8 (24 Dec). Its numbers predate the v1.4.5 tracking fix. The roadmap workbook (read, not edited, 24 Dec 2026) plans a Godot Asset Library listing and OpenUPM for v1.7, with no Unity Asset Store for now (1.8-08). The Godot addon targets Godot 4.3 and later, under MIT, in its own repo (1.8-04).

### 6.1 `docs/marketing/marketing-strategy.md` (6 Dec 2026)

| Verdict | Item in the doc | Why |
| --- | --- | --- |
| **Keep** | One-liner and proof line, "Free · No signup · Exports to any engine" | Free-tier contrasts are factual: Arcweave allows no commercial use on free; ChatMapper caps 3 projects and 300 nodes; articy needs registration; NarrativeFlow has no free tier; StoryFlow costs $29.99 (§2) |
| **Keep** | "Don't claim… official engine plugins… until they exist" | Still true until v1.7 ships |
| **Keep** | Pillar "Exports to your engine: JSON loading in Godot or Unity" and MK-14 (engine tutorial) | The strongest analogue evidence (§4.2). It's still not done: the guide's code is TypeScript only (§1.2) |
| **Keep** | Honest comparison page (MK-20) and FAQ | Title-matched, factual pages are what AI search cites (§4.11). /compare exists and names its weaknesses |
| **Keep** | Decision 2: runtimes before collaboration | Done on 24 Dec. Evidence backs it: defaults are decided inside engine ecosystems (§2.1, §4.8) |
| **Keep** | Own Discord gated (MK-24); "A launch is one shot" | Own servers stay small (§4.5). Launch effects decay within 48 h (§4.9) |
| **Keep** | Risks: "Devs pick tools with official engine plugins"; "Community pushback on self-promotion" | Both confirmed (§2.1; r/gamedev and itch.io board rules) |
| **Overturned / stale** | All of §1's numbers (92 people, 13 activated, ChatGPT 42%, "other" 7 of 10), and "Reach is the constraint, not conversion" | Inflated by pre-v1.4.5 tracking. Clean data: 142 people, 8 activated, ChatGPT 34 of 131. The branch step (30 → 11) is now the biggest drop *(owner data)* |
| **Overturned / stale** | "AI assistants are the main channel" | Weaker now. AI-assistant arrivals fell from 13–16 a week (Oct) to 5–10 (Nov–Dec). ChatGPT brought 34 new people but 1 activation, and Direct (57) is the largest source *(owner data)* |
| **Stale** | Channel table: YouTube "Not created", itch.io "Not created"; trailer "Script only"; release table with v1.7 Collaboration and v1.8 Runtime | YouTube is live (1 video, 13 views). itch.io has been live since 16 Dec. The trailer was published 12 Dec. Releases swapped on 24 Dec |
| **Partly overturned** | "Socials… keep the accounts… but don't spend outreach time there" | For Bluesky, hashtag-routed feeds reach non-followers, and your hashtag posts got likes while the others got 0 (§4.3). Whether that's worth the time is a judgement call |
| **Overturned** | MK-19 "One useful post a month in r/gamedev…" | r/gamedev's rules are quoted as "not for self-promotion" (second-hand, 12 Dec 2026). r/Unity3D and r/godot use flairs and caps (§4.4) |
| **Weakened** | "One recording, six formats" | Instagram withholds recommendations from mostly-unoriginal accounts. Native edits beat reposts (undated guide). A tool maker's Shorts get 1–5% of his tutorial views (§4.1) |
| **Weakened** | v1.7 as the "biggest launch… Product Hunt / Show HN candidate" (strategy §6; roadmap 1.8-09) | Dialogue tools score 1–4 HN points; "Foo 1.3.1 is out" posts are discouraged by HN; no dialogue editor launch on Product Hunt was found (§4.9) |
| **Weakened** | "One Conversation" jam (MK-25), gated on 100 activated users and a Discord | An owned jam is the weaker format in the evidence. Co-hosted drew 119, solo 11, and narrative jams run 15–200 entries (§4.6) |
| **Unsupported** | Paid ads test on Meta Reels (MK-26) | No evidence on ads for dev tools was found. Zukowski "never seen significant visibility come from Instagram" for games (OLD) |
| **Conflict to resolve** | v2.0 "AI Narrative Assistant" | 63% of design and narrative respondents view generative AI negatively. Your own itch.io page carries "No generative AI was used". Market norm: opt-in, reviewable AI (§2.3) |
| **Not re-measured** | Russian 21% of browsers (MK-21) | The new internal data has no language split, and the one Russian-language search test found no Dialogue Forge (§1.6) |
| **Missing** | Name collisions | Other "Dialogue Forge"s on itch.io, npm, GitHub, arXiv and YouTube (§1.9) |
| **Missing** | The Godot Asset Store as the main Godot surface | Reviews rank there, and the old Library is being retired (§4.8) |
| **Missing** | Competitors in "Why us" | Dialogue Manager, Dialogic, StoryFlow, ChatMapper Cloud and Pixel Crushers aren't covered (§2) |
| **Missing** | Proof assets | UI screenshots, the product in the thumbnail, engine code, the maker's identity, GitHub and licence links, a "made with" showcase (§1.2, §2.1) |
| **Missing** | Availability and data-safety risks | The 20 Dec pause and bot checkpoint (§1.2); Twine's data-loss reputation (§2.1) |
| **Missing** | Bluesky feed mechanics; "best X" list outreach | §4.3, §4.11 |

### 6.2 `docs/marketing/search-and-ai-discovery.md` (12 Dec 2026)

| Verdict | Item in the doc | Why |
| --- | --- | --- |
| **Keep** | The ceiling argument: demand is small, and brand demand is built outside Google | Consistent with category traffic and the brand query being the only one that ranks *(owner data)* |
| **Keep** | Step 7: AlternativeTo and awesome lists | AlternativeTo still returns 404 for Dialogue Forge. It appears for every "alternative" query, and its robots.txt invites AI use (§1.7) |
| **Keep** | Step 9: engine tutorials as a page plus a video | The strongest analogue evidence (§4.2) |
| **Keep** | Monthly ChatGPT and Perplexity checks (MK-13's done-when) | Still not done (§1.7) |
| **Keep** | "Don't" list (scaled content, bought links, exaggerated competitor claims) | Matches HN's "Don't post quickly-generated one-offs" and the crowding on itch.io (§4.9, §2.3) |
| **Done** | Step 3: Search Console | You have data for 11–22 Dec; it can replace the Stage A estimates |
| **Stale** | §1 numbers (39 ChatGPT, 11 Google, 57% non-English) | From before the tracking fix |
| **Incomplete** | "Fixed: dialogueforge.org is the primary domain" | The redirect works, but www duplicates are still indexed, off-site links you control still use www, and one search index stores the site as www (§1.4–§1.6) |
| **Weakened** | Step 8: "Reddit is among the sources AI answers cite most" | Reddit's ChatGPT share dropped to about 0.5% after Aug 2026 (Semrush), though it was 11.97% in early 2026 (Similarweb). Reddit-sourced URLs had a 1.93% citation rate (Ahrefs). r/visualnovels is mostly readers (§3.6, §4.11) |
| **Weakened** | Step 4: "ChatGPT search draws on Bing's index" | OpenAI names no provider, and the reports conflict (§7). Bing Webmaster is still worth it for its AI Performance report |
| **Stale** | Step 11: "Godot Asset Library, Unity Asset Store" | The Library is deprecated in favour of the Godot Asset Store (stable 22 May 2026). The Unity Asset Store requires its own EULA and is out of v1.7 scope, which now has OpenUPM instead, and OpenUPM takes MIT (§4.8) |
| **Stale** | §3: "Wikipedia, YouTube and Reddit are the most-cited sources in Google's AI summaries" | On Google AI Mode, fandom.com tops the list (Similarweb, Jan–Feb 2026) |
| **Missing** | Bing Webmaster "AI Performance" | The only first-party AI-citation data (Copilot and Bing) (§4.11) |
| **Missing** | "Best X" lists as the main citation pool | Outreach to their authors, and corrections to iTechGuides (§1.7, §4.11) |
| **Missing** | Title–prompt match and natural-language slugs | `/how-to-use` has H1 "Dialogue Forge" and no structured data (§1.2) |
| **Missing** | Organization `sameAs` | GitHub, YouTube and itch.io are absent (§1.2) |
| **Missing** | Brand disambiguation, uptime monitoring | §1.9, §1.2 |
| **Missing** | The cost of blocking Ahrefs and Semrush | Third-party SEO analyses can't see the site (§1.2) |
| **Missing** | Mobile position 17.8 vs desktop 3.3 | Unexplained *(owner data)* |
| **Missing** | The AI-referral norm | 2–5 per 100 organic visits; your ratio sits far outside it, which makes it an unstable base (§4.11) |

### 6.3 `docs/marketing/listings.md` (16 Dec 2026)

| Verdict | Item in the doc | Why |
| --- | --- | --- |
| **Keep** | "Say 'source-available', never 'open source'" | Matches OpenUPM, awesome-godot, Calinou and Asset Library rules (§4.8) |
| **Keep** | itch.io: give the page a download so it gets indexed | It worked: the page appears in browse views (§1.3) |
| **Keep** | AlternativeTo form | Still not live (404) |
| **Keep** | magictools: link the website, not the repo (100-star rule) | Still applies at 5 stars |
| **Keep** | Release Announcements copy, and "reply to every comment" | Posted 16 Dec; 0 replies so far |
| **Overturned** | magictools "PRs merged within a day or two" | 89 open PRs, batch merges with the last on 11 Dec, and #638 has been open 8 days (§1.8) |
| **Stale** | awesome-interactive-fiction pending | Listed 20 Dec, including the repo link |
| **Stale** | "`public/preview.jpg` predates v1.6, so don't reuse it" | It is still the README's hero image (§1.4) |
| **Stale** | Planned 10 itch.io tags and a Links row | The live page has 8 tags, puts IF and VN as genres, and has no Links row (§1.3) |
| **Stale** | Release Announcements post status | Only the 16 Dec topic is visible; a 24 Dec post isn't (§1.1) |
| **Revisit** | Roobyx/awesome-game-design "revisit if a version turns MIT" | The v1.7 plugins will be MIT in their own repos. Whether a plugin fits that list ("Free and open-source tools only") is a judgement call |
| **Missing** | v1.7 plugin listings | Godot Asset Store rules (licence file with copyright line, description not just a URL, tags not the name, 16:9 thumbnail). Asset Library rules (FOSS licence, GitHub, GitLab or Bitbucket; one engine version per entry; manual approval). OpenUPM (open source on GitHub; automatic merge after CI). awesome-godot (free/libre) (§4.8) |
| **Missing** | npm naming | Unscoped `dialogue-forge` is free; `@magicborn/dialogue-forge` exists with 423 downloads a month (§1.9) |
| **Missing** | Corrections to iTechGuides | "self-hosted", "1 plan", facts checked 21 Sep 2026 (§1.7) |
| **Missing** | Name collisions on itch.io | Two exact-name tools. Your author name is "topu" and subdomain "nicolaeus", against "nikatopu" on GitHub (§1.3, §1.9) |
| **Missing** | GitHub licence detection | `NOASSERTION` means SPDX-filtered lists skip the repo (§1.4) |
| **Missing** | Unchecked directories | SaaSHub, Product Hunt, There's An AI For That |

### 6.4 `docs/brand/README.md`

| Verdict | Item in the doc | Why |
| --- | --- | --- |
| **Keep** | Voice: "Plain and confident… Be honest about scope… Write builder to builder" | Fits what performs for small tools (§2.1, §4.9) |
| **Keep** | "Show the graph, the export, the game running" | That is exactly what's missing from the landing page, thumbnail and README (§1.2, §1.4, §1.5) |
| **Keep** | No "Figma for dialogue" or "platform" | Still right |
| **Stale** | "LinkedIn, YouTube: Not created yet" | YouTube exists (`@DialogueForgeTool`) and itch.io exists. Neither is in the handles table or the site's `sameAs` (§1.2) |
| **Minor** | "Six themes, light and dark" | The README says "Six dark variants" (§1.4) |
| **Missing** | Name guidance beyond "two words" | Others share the name (§1.9); you need a rule for pairing it with a disambiguator such as dialogueforge.org |
| **Missing** | Consistent handles | `@ForgeDialogue` (X), `@DialogueForgeTool` (YouTube), `topu`/`nicolaeus` (itch.io), `nikatopu` (GitHub); `@DialogueForge` on YouTube is taken |
| **Missing** | Maker identity; licence wording | Editor source-available, plugins MIT (§1.2) |
| **Missing** | AI stance line | Your itch.io page already says "No generative AI was used" (§2.3) |
| **Missing** | Store-image rules | Godot's 16:9 thumbnail must not be dominated by text (§4.8) |

---

## 7. Sources and evidence quality

### 7.1 Conflicts between sources, and which this report trusts

| Topic | Conflict | What this report uses, and why |
| --- | --- | --- |
| itch.io Release Announcements post | You say 24 Dec. The only topic is dated 16 Dec, and the 24 Dec feed has none | The public record (16 Dec). The 24 Dec post may not have gone out, or may be hidden |
| magictools merge speed | listings.md says "a day or two"; the API shows 89 open PRs and batch merges | API data |
| Twine Discord size | Live API 10,557 vs an Aug 2026 note of "4k+" | The live API |
| Subreddit sizes | Trackers disagree by up to 2× (r/IndieDev 250K–484K); Reddit hid counts in Sep 2025 | None used for ranking; treat ±15% at best |
| Reddit's share of ChatGPT citations | Similarweb 11.97% (Jan–Feb 2026) vs Semrush/Promptwatch about 0.5% (Aug 2026) vs GEOly 13.8% (Q3 2026, unverified) | Depends on date; Similarweb and Semrush disclose samples; no single figure holds |
| GDC's prior-year AI figure | The Nov 2026 report says last year was 54%; the Jan 2026 report published 52% | Unresolved; likely different bases |
| GDC Godot share | GDC page "11% … at indie studios" vs Game Dev Reports "6% overall, 11% indie" | Game Dev Reports, which separates the two |
| Godot games on itch.io | 182,242 tagged pages (live) vs Godot's manual count of about 36,000 (Feb 2026) | Upper and lower bounds |
| Steam 2025 releases | 20,008–20,558 (Jan 2026 trackers) vs 21,167 (SteamDB, Dec 2026) and 20,451 (Gamalytic) | A range; trackers handle removed games differently |
| Steam 2026 AI disclosure | 43.7% vs 40.6% vs "about 230 a month" | All second-hand and inconsistent; only "about 40%+" is used |
| X links | X says "Links are not deboosted"; Buffer's 18.8M posts show zero median engagement | The measured outcome |
| Short-video length | Hootsuite 20–45 s (unsourced) vs Buffer: longer TikToks got more views (measured, OLD) | Measured data, with its age flagged |
| Instagram originality threshold | Press "10 or more times in 30 days" vs Instagram's page, which gives no number | Instagram's page |
| articy price | Search summary €79.80 a month vs live page €6.99 | The live page |
| Dialogic minimum Godot | Old README copies say 4.2/4.3; docs say 4.5+ | The docs |
| Pixel Crushers ratings | Older snippet 814 vs live 853 | Live |
| OpenUPM and Yarn Spinner | Search API returned 0; direct lookup 1,491 | The direct lookup |
| Godot Asset Store status | "live and stable" (22 May 2026) vs docs and guidelines "currently in beta" | Unresolved; both are official |
| ChatGPT's share of AI referrals | SE Ranking 74.78% vs Previsible 92.4% | Both vendors; SE Ranking's sample is disclosed |
| ChatGPT search providers | Bing (OpenAI VP, Nov 2024, OLD) vs an own index plus scrapers (Peec AI, 2026) vs Google via SerpApi (The Information, 2025) | Unresolved; OpenAI names no provider |
| Co-hosted vs solo jam | The 119 vs 11 comparison uses different editions and seasons; Arcweave's 2026 edition as "sole organizer" still drew 105 under the established SIG name | The co-hosting effect is plausible but not cleanly isolated |
| Arcweave claims | "41,000+ creators" (2026) vs "15,000+" (2023); headquarters Athens vs Tallinn | Unaudited; unresolved |
| inkJam's ties to inkle | inkle promotes it on Bluesky; the 2025 jam page says it isn't associated with inkle | Community-run, amplified by inkle |
| Arcweave's YouTube | The homepage links `@arcweave6449` (404); the official channel is `@arcweave_official` | The latter |
| iTechGuides on Dialogue Forge | "self-hosted", "1 plan" vs your own pages | Your pages |

**Which sources this report trusts, and why:**
- **Live public APIs and first-party pages checked on 24 Dec 2026 beat search-engine summaries.** Summary-level items are flagged in the notes and used sparingly.
- **Measured outcomes beat platform statements.** The large vendor studies (Buffer, Metricool, Ahrefs, Similarweb, Semrush, SE Visible) are vendor-published but measured with disclosed samples. Their definitions differ, so numbers are only compared within one study.
- **Similarweb traffic estimates are low-confidence below about 50K visits,** and yarnspinner.dev, arcweave.com and articy.com all sit below that.
- **iTechGuides weights its editors' ranking at 80%** and discloses sponsored placements, so it's an EXPERT OPINION aggregator, not data.
- **Stars aren't adoption.** GitHub stars measure awareness built up over time. Store reviews and release cadence are the better signal of current adoption (the Dialogic vs Dialogue Manager comparison).
- **Your own data is the only conversion data in the whole set.** It matches public figures wherever they overlap, but its samples are tiny.

### 7.2 Old items (published before 24 Dec 2024)

| Item | Date | Used for |
| --- | --- | --- |
| SlashData, 11.1M game developers | Q1 2024 (published Jun 2024) | Population size (no newer public figure) |
| SlashData Developer Nation, wave 27 | 25 Oct 2024 | How developers stay up to date |
| Zukowski's wishlist-source ranking and "YouTube is a full time job" | 2023 | Social media's weak lever for games |
| Instagram "sends per reach" statements | Jun–Jul 2024 | Reels ranking signal |
| Instagram trial reels launch | Dec 2024 | Testing clips on non-followers |
| Buffer TikTok length study | May 2024 | Video-length conflict |
| TikTok long-form guidance | Nov 2024 / Oct 2021 | No newer guidance found |
| Code Monkey creator-conversion tally | 3 Nov 2024 | Audience fit |
| GDQuest "capsules" Short | 8 Nov 2024 | Concept-explainer reach |
| HN peaks: Twine (2019, 2022), Ink 1.0 (2021), LDtk (2021), Excalidraw (2020), level and WASM editors (2023) | 2019–2023 | HN baselines |
| Excalidraw growth posts | 2020–2024 | Case study |
| Dialogic devlogs, "Getting Started" (2021); DevWorm tutorial (Apr 2024); Dialogue Manager beginner tutorial (2023); "How I make cut-scenes" (Aug 2024) | 2021–2024 | Tutorial reach |
| Zeil Ren'Py, Shaped by Rain ink, DigitalExposureTV Twine tutorials; GameFromScratch's articy and Dialogue Manager videos | 2017–2022 | Third-party tutorial reach |
| Minoqi's "Dialogue Forge" devlogs | Jul–Aug 2024 | Name collision |
| Arcweave seed round and "Top 10 tools" listicle | Dec 2023 / Jul 2024 | Funding; old SEO tactic |
| articy:draft 3 Steam reviews (most) | 2017–2024 (3 from 2025) | Complaint themes |
| Twine Cookbook, Twison, Cradle, Godot Twine importer, Twine GitHub #477 | 2018–2022 | Stale engine paths; data-loss complaint |
| GodotInk last release | 12 Feb 2024 | Stale Godot ink path |
| Arrow's top GitHub issues | 2021 | Complaint themes |
| Dialogue Designer's last devlog | 22 Jan 2022 | Dormancy |
| r/godot mod post on promotion flairs | Mar 2024 | Reddit rules |
| *Laysara* r/gaming case | 2022 | Reddit outcome for a game |
| IGDA Developer Satisfaction Survey (latest) | 2023 survey, released May 2024 | Gap noted |
| Aseprite licence change | 2016 | Licence analogue |
| hey.paris on Yarn Spinner's model | 30 Mar 2024 | Monetisation framing |

### 7.3 What was not found or not checked

**Your own presence:**
- AI-assistant answers: not tested.
- Reddit: no researcher could read it, so there are no Reddit mentions, sizes, rules or launch results.
- itch.io search results and download counts.
- Direct Google and Bing results.
- Trademark status.
- Backlinks.
- The trailer's opening seconds.

**Competitors:**
- Conversion or revenue data for any of them.
- X, LinkedIn and Patreon follower counts (login required).
- StoryFlow's Steam review text.
- articy:draft X-specific user reviews.
- ChatMapper Cloud's relaunch date and user numbers beyond its own claim.
- The date of junoworks' page.
- Steam pages for Godot or Unity dialogue tools beyond those listed.

**Market:**
- A survey of narrative-tool market share.
- The share of branching games that use external dialogue tools.
- A headcount of narrative designers.
- r/narrativedesign and r/gamewriting sizes.
- A game-specific survey of how developers discover tools.
- IFComp 2026 entry count.
- Official GGJ 2026 totals.
- First-hand SteamDB counts (HTTP 403).

**Channels:**
- Signups or users per hour for any channel and any gamedev tool.
- YouTube traffic-source splits.
- 2025–2026 TikTok ranking guidance.
- Any study comparing demo, devlog and before/after clips.
- Promotion rules inside the big Discords.
- Newsletter subscriber counts, submission rules and rate cards.
- Any example of a gamedev tool sponsoring a creator.
- Godot Asset Store download counts, search ranking and licence whitelist.
- Fab's rules.
- npm search ranking.
- A Product Hunt launch of a dialogue editor.
- Traffic numbers from a gamedev tool's Show HN or Product Hunt launch.
- Whether HN or Product Hunt treat source-available (FSL) projects differently.
- Makers' own accounts of which channels drove growth (LDtk, Pixelorama, Tiled, Material Maker, Dialogue Manager, Phantom Camera).

### 7.4 Method limits

- **The search tool is not Google.** It is US-only, and each query ran once.
- **Blocked sources:** Reddit's robots.txt disallows everything, YouTube search is robots-disallowed, Bluesky's public post search returned 403, SteamDB returned 403, and itch.io search is disallowed.
- **No logins, sign-ups or server joins.**
- **Your internal numbers were not entered into any search engine or outside tool,** and this report was saved locally only.
