# Dialogue Forge's own public presence (audit as of 24 Dec 2026)

Method and caveats (apply to every section):
- All pages were fetched on **24 Dec 2026 between about 16:50 and 17:20 UTC**, with curl (generic user agent) or the WebFetch tool. "Checked 24 Dec 2026" below means that window.
- Labels: **DATA** = measured or observed directly (HTTP status, page text, API values, list positions); **VENDOR MARKETING** = a company's description of its own product; **EXPERT OPINION** = a third party's judgement. Sources dated before 24 Dec 2024 are marked **OLD (>24 months)**.
- **The web search tool is not Google.** It is US-only, returns a list of links plus its own summary, and its results may differ a lot from Google, Bing or Yandex. Each query was run once (sample = 1 result set per query).
- The owner's internal numbers were not put into any search or outside tool. The owner's own documents (`docs/marketing/search-and-ai-discovery.md`, `docs/marketing/listings.md`) were read so their findings aren't repeated.

## Internal data (owner, 24 Dec 2026)

### Takeaway
Provided by the owner from Dialogue Forge's own accounts, copied verbatim below. Not independently verifiable. Where my public checks touch the same thing, the match or mismatch is noted in the relevant section.

### Cited Findings
Source for everything in this subsection: the owner, in the research brief (24 Dec 2026). Verbatim:

- PostHog (cookieless), 30 days to 24 Dec 2026: 142 people; saw landing 89; played trailer 1; opened editor 64; created project 30; added first node 28; built first branch 11; previewed 22; exported 12; came back at least once 42; came back after 7+ days 8. Activated (built a branch AND previewed or exported) 8; strict (also added a node themselves) 7. Since v1.4.5 (6 Dec) loading the demo no longer counts as building a branch, so this is the first clean activation count; the earlier 6 Dec baseline (92 people, 13 activated, ChatGPT 42% of new people) was inflated.
- New people by source of first session (30 days, 131 new; columns: new / opened editor / created project / activated / came back after 7 days): Direct or unknown 57/26/7/2/1; ChatGPT (utm_source=chatgpt.com) 34/15/11/1/0; Google 22/11/9/3/0; Bing 3/3/1/1/0; Telegram 2/0/0/0/0; Facebook mobile 2/0/0/0/0; GitHub 1/1/0/1/0; LinkedIn 1/0/0/0/0; DuckDuckGo 2 (0 activated); Qwant 1; Gemini 1; Yahoo 1; aocr.org 1; own domain (internal) 3.
- First page by source: ChatGPT → / (30), /editor (4); Google → / (21), /how-to-use (1); Bing → / (2), /compare (1); Direct → / (42), /editor (15).
- New people per week by channel since tracking began 25 Aug 2026: AI assistants rose from 2/week (early Sep) to 13–16/week (weeks of 19 and 26 Oct), then 5–10/week through Nov–Dec, 4 in the partial week from 21 Dec. Search 2–7/week, rising to 11 in the partial week from 21 Dec. Direct spiked to 34 in the week of 14 Dec with 0 activations (possibly bots; the site sat behind a Vercel bot checkpoint around then, which also answered 429 to robots.txt and llms.txt on 24 Dec before being fixed).
- Engine picked by people who exported (30 days): other 4, Godot 3, Unity 3, custom 2, web 1.
- Google Search Console, 11–22 Dec 2026 (12 days of data): 12 clicks, 204 impressions. Desktop 12 clicks / 106 impressions, average position 3.3; mobile 0 / 96, position 17.8. Queries: "dialogue forge" 5 clicks / 14 impressions, position 1.6; everything else negligible (e.g., "dialogue designer" 1 impression, position 24). Pages: dialogueforge.org/ 7 clicks / 128 impressions; www.dialogueforge.org/ 4 / 34 (www duplicates still indexed); /how-to-use 1 / 59, position 4.4; /projects 0 / 36 (meant to be noindex); /roadmap 0 / 11. Indexing: 7 pages indexed, 6 not indexed (3 reasons).
- YouTube trailer (published 12 Dec 2026, 2:07 long): 13 views, 5 unique viewers, 9 thumbnail impressions, thumbnail CTR 44%, average view duration 0:24 (19% viewed), 0 likes, 1 share, 1 comment. Views by source: direct/unknown 5, browse 3, channel pages 3, YouTube search 2 (these two averaged 1:56).
- GitHub, 14 days to 22 Dec: 44 views from 8 unique visitors; referrers github.com 2, Google 2, chatgpt.com 1; 125 clones from 74 unique cloners (likely automated); 5 stars, 0 forks.
- Bluesky @dialogueforge.bsky.social: 4 followers, 11 posts. The 5 posts of 28 Aug–2 Sep carried 4–6 hashtags each (#gamedev #indiedev #narrativedesign #godot etc.) and got 4–10 likes and 1–3 reposts each; the 6 posts of 7–24 Dec carried no hashtags and got 0 likes and 0 reposts. All 11 had an image and a link.
- X and Instagram: 0 tracked visits from 5 posts (as of 6 Dec). itch.io page live since 16 Dec 2026; itch Release Announcements post on 24 Dec. One Reddit community post for v1.6 on 24 Dec. Listed in tajmone/awesome-interactive-fiction since 20 Dec; magictools PR #638 open.
- AI-assistant answer checks: not done.

### Inferences
- Public figures I could check match the owner's numbers: the trailer's public view count is 13, the repo has 5 stars and 0 forks, and magictools PR #638 is open. The tajmone listing landed on 20 Dec (see the sections below).
- One mismatch: the itch.io Release Announcements topic I found is dated **16 Dec 2026**, not 24 Dec (see the itch.io section).

### Gaps
- None of the internal numbers can be checked from outside: PostHog, Search Console and YouTube/GitHub analytics are private.

## Website: does it load for automated clients, and what's on each page?

### Takeaway
At the time of the check every page loaded for automated clients with HTTP 200, with no Vercel Security Checkpoint or other bot challenge, for generic, AI-crawler and search-crawler user agents alike. Titles, meta descriptions, per-page canonicals and structured data are in place. The landing page states the offer clearly (free, no account, JSON for any engine). What it lacks is proof: there are no product screenshots (the only image is a live-action video frame), no testimonials, usage numbers or "who makes it", no GitHub, license or itch.io link, and no engine code (the guide's only code is TypeScript).

### Cited Findings
**Loading and crawlability (DATA, checked 24 Dec 2026)**
- `/`, `/editor`, `/how-to-use`, `/compare`, `/roadmap`, `/pricing`, `/support`, `/llms.txt`, `/robots.txt` and `/sitemap.xml` all returned **HTTP 200**, served by Vercel (`server: Vercel`, `x-vercel-cache: HIT` on HTML pages). None contained "Vercel Security Checkpoint" or a challenge page. — [dialogueforge.org](https://dialogueforge.org/) (curl, 24 Dec 2026)
- The same three URLs (`/`, `/llms.txt`, `/robots.txt`) returned 200 with no checkpoint for user-agent strings claiming to be GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Googlebot and bingbot, and for `python-requests`. Caveat: these were spoofed user agents from one IP, and Vercel may treat verified crawler IPs differently. — [dialogueforge.org](https://dialogueforge.org/) (curl, 24 Dec 2026)
- `https://www.dialogueforge.org/` and `http://dialogueforge.org/` both 308-redirect to `https://dialogueforge.org/`. `www.dialogueforge.org/how-to-use` 308-redirects to the apex `/how-to-use`. `https://dialogue-forge.vercel.app/` also 308-redirects to `https://dialogueforge.org/`. — curl, 24 Dec 2026
- A downtime incident is on public record: on 20 Dec 2026 the awesome-interactive-fiction maintainer wrote that the site's link "leads to the following message: This deployment is temporarily paused". The owner replied the same day that the projects "were silently paused … due to some usage limit on Vercel" and were back up. — [GitHub, tajmone/awesome-interactive-fiction issue #32](https://github.com/tajmone/awesome-interactive-fiction/issues/32) (comments 20 Dec 2026)
- **robots.txt** blocks AhrefsBot, MJ12bot, SemrushBot and DotBot from the whole site. All other agents may crawl everything except `/api/`, `/auth/`, `/projects/` and `/dev/`. It sets `Crawl-delay: 10` and declares the sitemap. — [dialogueforge.org/robots.txt](https://dialogueforge.org/robots.txt) (checked 24 Dec 2026)
- **sitemap.xml** lists 9 URLs with priorities and no `lastmod`: `/` (1.0), `/how-to-use` (0.9), `/compare` (0.8), `/pricing` (0.7), `/roadmap` and `/support` (0.6), and `/privacy`, `/terms`, `/refund-policy` (0.2). — [dialogueforge.org/sitemap.xml](https://dialogueforge.org/sitemap.xml) (checked 24 Dec 2026)
- **llms.txt** (3,054 bytes) summarises the product. It states the price facts, commercial use, no account, 5 free cloud projects of up to 5 MB, and the export ("notes for Unity (C#), Godot (GDScript) and Unreal"). It names what's "Not available yet": engine plugins ("v1.7"), real-time collaboration ("planned for v1.8") and a desktop app. It also gives a "Best fit" statement and links 6 pages plus the editor. — [dialogueforge.org/llms.txt](https://dialogueforge.org/llms.txt) (checked 24 Dec 2026)
- `/projects` returns 200 with `<meta name="robots" content="noindex, follow">`. robots.txt disallows `/projects/` (with a trailing slash), which doesn't match `/projects` itself, so crawlers can fetch the page and see the noindex. — [dialogueforge.org/projects](https://dialogueforge.org/projects) (checked 24 Dec 2026)

**Per-page SEO fields (DATA, checked 24 Dec 2026; word counts are visible text from the server HTML, approximate)**

| Page | Title tag | Canonical | Robots | Structured data (JSON-LD) | Words |
| --- | --- | --- | --- | --- | --- |
| [/](https://dialogueforge.org/) | Dialogue Forge — Free Visual Dialogue Editor for Game Devs | https://dialogueforge.org | index, follow | Organization, WebSite, WebApplication (+Offer, price 0), FAQPage (7 Q&As), VideoObject | ~786 |
| [/editor](https://dialogueforge.org/editor) | Editor \| Dialogue Forge | /editor | **noindex**, follow | none | ~253 (app UI) |
| [/how-to-use](https://dialogueforge.org/how-to-use) | How to Use: Branching Dialogue Guide and JSON Format \| Dialogue Forge | /how-to-use | index, follow | **none** | ~3,774 |
| [/compare](https://dialogueforge.org/compare) | Twine vs Ink vs Yarn Spinner vs Arcweave: Which Dialogue Tool to Use \| Dialogue Forge | /compare | index, follow | Article, Organization, 5× SoftwareApplication, BreadcrumbList | ~800 |
| [/roadmap](https://dialogueforge.org/roadmap) | Roadmap and Changelog \| Dialogue Forge | /roadmap | index, follow | none | ~907 |
| [/pricing](https://dialogueforge.org/pricing) | Pricing \| Dialogue Forge | /pricing | index, follow | none | ~535 |
| [/support](https://dialogueforge.org/support) | Support and FAQ \| Dialogue Forge | /support | index, follow | FAQPage (13 Q&As) | ~1,013 |

- Meta description of `/`: "Free, zero-setup visual dialogue editor for game developers. Design conversations as a graph and export clean JSON to Unity, Godot, Unreal, or any engine. No lock-in." Every page has its own description, Open Graph tags and `og:image` (`/og-image.png`, 1200×630: logo, the tagline and a node-graph illustration). — [dialogueforge.org](https://dialogueforge.org/) (checked 24 Dec 2026)
- The homepage Organization schema has `sameAs` for Instagram, X and Bluesky only. GitHub, YouTube and itch.io are missing. The VideoObject points at the YouTube trailer (uploadDate 2026-12-12, PT2M7S). — [dialogueforge.org](https://dialogueforge.org/) JSON-LD (checked 24 Dec 2026)
- The H1 of `/how-to-use` is just "Dialogue Forge". Its subhead: "A visual editor for building branching dialogue trees for games and interactive fiction." — [dialogueforge.org/how-to-use](https://dialogueforge.org/how-to-use) (checked 24 Dec 2026)

**Landing page above the fold (DATA; content is VENDOR MARKETING)**
- Eyebrow/tagline: "Branching dialogue, forged in your browser." H1: "The free, zero‑setup / visual dialogue editor". Subhead: "Design branching conversations as a graph, gate them behind variables and conditions, then export clean JSON to Unity, Godot, Unreal, or any custom runtime. No account, no seat pricing, no lock-in." Primary CTA: "Open the editor — no signup" (→ /editor). Secondary: "See how it works" (anchor). Trust chips: "No account needed", "Free incl. commercial use", "Exports to any engine". The hero visual is an HTML illustration (Start → Character "Elara: 'You came back.'" → Branch Agree/Refuse → Export `dialogue.json` with Unity, Godot, Unreal, Any other runtime), not a screenshot. — [dialogueforge.org](https://dialogueforge.org/) (checked 24 Dec 2026)
- Below the fold: "See it in two minutes" (YouTube trailer behind a click-to-load poster, plus "Watch on YouTube"); six feature cards; a three-step "How it works"; a 7-question FAQ (free? commercial? account? engines? storage? vs Twine/Ink/Yarn/Arcweave? team?); and a final CTA, "Open the canvas and start writing. No sign-up, no trial, no export paywall." The header nav is How to use, Roadmap, Pricing, Support, Projects, Open editor. Footer social icons: Instagram, X, Bluesky. The footer reads "© 2026 Dialogue Forge. All rights reserved." — [dialogueforge.org](https://dialogueforge.org/) (checked 24 Dec 2026)
- **Proof and trust signals present:** the trailer, an honest FAQ ("Can my team work on the same project? Not yet."), and a link to /compare. **Absent from the landing page:** product screenshots (the page's only `<img>` is the trailer poster); testimonials, quotes, ratings or usage numbers; any GitHub link; any license or "source-available" mention; any link to itch.io or the YouTube channel; any statement of who makes the tool. Across `/`, `/compare`, `/support`, `/pricing` and `/how-to-use`, none links to github.com or mentions FSL or the source code. Only `/roadmap` links the repo. — [dialogueforge.org](https://dialogueforge.org/) HTML (checked 24 Dec 2026)
- The trailer poster on the homepage is byte-identical (same MD5) to the YouTube thumbnail. It is a live-action frame of a person at a laptop with the subtitle "Fine, you win, I'll check the tool out." and no product UI or product name visible. — [dialogueforge.org/trailer-poster.jpg](https://dialogueforge.org/trailer-poster.jpg); [i.ytimg.com thumbnail](https://i.ytimg.com/vi/VaOwvNIz1xo/maxresdefault.jpg) (checked 24 Dec 2026)

**What "export" gives you (DATA)**
- Landing page: "One structured JSON file with no runtime library attached. Traverse it from Unity, Godot, Unreal or your own loop." It shows no sample of the file or of engine code. — [dialogueforge.org](https://dialogueforge.org/) (checked 24 Dec 2026)
- `/how-to-use` has 13 code blocks: JSON examples of the file, characters, nodes, quests, chapters and edges, then a TypeScript interface (71 lines), a TypeScript loader and a 52-line TypeScript `DialogueRunner`. Engines get one prose line each, e.g. "Godot (GDScript) — use JSON.parse_string() and store nodes/edges in Dictionary arrays" and "Unity (C#) — use Newtonsoft.Json or System.Text.Json…". There is no C#, GDScript or C++ code. — [dialogueforge.org/how-to-use#runtime](https://dialogueforge.org/how-to-use) (checked 24 Dec 2026)
- `/compare` names its own weaknesses: "No real-time collaboration yet", "No engine plugin. You read the JSON with a small loader of your own", "Browser only", "Newer and smaller". It also states that facts were "checked on 12 December 2026" and links its sources. — [dialogueforge.org/compare](https://dialogueforge.org/compare) (checked 24 Dec 2026)
- `/pricing` shows Free ($0: whole editor, unlimited local projects, 5 cloud projects of 5 MB each, 100 MB portrait storage) and Pro and Premium as "Coming soon". By default it shows yearly prices ($69.90/yr, "$5.83 a month"; $219.90/yr, "$18.33 a month") with a "Notify me" sign-in. — [dialogueforge.org/pricing](https://dialogueforge.org/pricing) (checked 24 Dec 2026)

### Inferences
- An automated visitor (search engine or AI crawler) could read every public page at the time of the check. The checkpoint the owner reported earlier on 24 Dec was not active by ~17:00 UTC. The 20 Dec "deployment paused" incident shows that availability, not markup, is the recent risk: an assistant or list maintainer who visited then saw nothing.
- The value proposition is clear, and the same in the title, meta description, H1, FAQ and llms.txt. The gap is evidence. A developer can't see the actual editor (no screenshot above or below the fold, and the poster shows a person, not the UI), can't see a single line of engine code, and gets no social proof or maker identity. The free and source-available story (GitHub, FSL → MIT) that would build trust with developers isn't mentioned outside /roadmap.
- The guide's code is TypeScript only, while the exports people actually picked (internal data) were mostly Godot, Unity, custom and "other". For an engine developer, "what does the export give me" is answered in prose, not code.
- `/how-to-use` is the longest page (~3,774 words) and has impressions in Search Console (internal data), but it has no structured data and a generic H1 ("Dialogue Forge").
- Blocking SemrushBot and AhrefsBot means third-party SEO tools (and analyses built on them) will show little or nothing for dialogueforge.org.

### Gaps
- Rendering wasn't tested in a real browser, so the exact above-the-fold area at a given viewport and how the page looks after JavaScript runs weren't verified. Word counts come from server HTML.
- I didn't check whether real (IP-verified) Googlebot or GPTBot get the same 200, nor how often the site was unavailable in December (beyond the 20 Dec incident and the owner's note).
- Evidence-based landing-page guidance (for example on screenshots or social proof and conversion) was not researched in this pass. Label any such advice EXPERT OPINION and source it separately.

## itch.io page: what's on it, and is it discoverable?

### Takeaway
The page is complete: description, YouTube trailer, 6 screenshots, 8 tags, a 16 kB sample-projects zip, and the "No generative AI was used" tag. It has no ratings and no comments. In itch's tool browse pages it appears on the small "branching" tag but not on the first page of "dialogue" or "narrative" (by popularity). The "Dialogue Forge" at #20 on the popular "dialogue" tools page is a **different, paid product by Minoqi**. The owner's Release Announcements topic is dated 16 Dec and has 0 replies.

### Cited Findings
- Page title "Dialogue Forge by topu". Meta description: "Free visual editor for branching game dialogue. Export clean JSON to Unity, Godot, Unreal or any engine." Published 16 December 2026 @ 15:21 UTC ("8 days ago"). Status Released, category Tool, author "topu", URL subdomain `nicolaeus`. — [itch.io, nicolaeus.itch.io/dialogue-forge](https://nicolaeus.itch.io/dialogue-forge) (checked 24 Dec 2026) (DATA)
- Content: the description matches the copy planned in `listings.md` (tagline, "Open the editor: no account, no install" with UTM link, the "What you get" list, the "Free, commercial use included" line, links to the guide and /compare). There is an embedded YouTube trailer, **6 screenshots** and one upload, "dialogue-forge-sample-projects.zip, 16 kB". Genres: Interactive Fiction, Visual Novel. Tags (8): branching, dialogue, game-development, Godot, json, Narrative, Unity, Unreal Engine. Content tag: "No generative AI was used". **Ratings: none shown. Comments: 0.** The info panel has no "Links" row; the links are only in the description. — [itch.io](https://nicolaeus.itch.io/dialogue-forge) (checked 24 Dec 2026) (DATA)
- itch's robots.txt disallows `/search`, so itch search for "dialogue" was **not checked**. Only the browse/tag pages were. — [itch.io/robots.txt](https://itch.io/robots.txt) (checked 24 Dec 2026)
- **Browse positions** (DATA, first page = 36 items, or all items when fewer, checked 24 Dec 2026):

| Browse page | Results | Owner's page position | Notes |
| --- | --- | --- | --- |
| [Tools › tag "dialogue" (popular)](https://itch.io/tools/tag-dialogue) | 243 | not in first 36 | #20 is **"Dialogue Forge" by Minoqi** (minoqi.itch.io). Top 5: Yarn Spinner+ for Unity, Drafft Classic, Dialogue Designer, Monologue, Godot Dialogue System 2 |
| [Tools › newest › "dialogue"](https://itch.io/tools/newest/tag-dialogue) | 243 | not in first 36 | 36+ dialogue tools published after 16 Dec; e.g. "Dialogue Desk for Godot", "Branchwise: Branching Dialogue Editor with Godot 4 and Web Players" |
| [Tools › "branching" (popular)](https://itch.io/tools/tag-branching) | 23 | **#17** | #14 is **"Dialogue Forge" by junoworks**; #5 "Dialogue & Quest Forge" (FriedSpin) |
| [Tools › newest › "branching"](https://itch.io/tools/newest/tag-branching) | 23 | **#8** | junoworks' Dialogue Forge #16 |
| [Tools › "narrative" (popular)](https://itch.io/tools/tag-narrative) | 286 | not in first 36 | top includes Yarn Spinner+, Dialogue Designer, articy:draft X FREE |
| [Tools › newest › "narrative"](https://itch.io/tools/newest/tag-narrative) | 286 | **#24** | #33 "DialogForge & Quest Graph Studio" (Fabroq) |

- Release Announcements topic "Dialogue Forge: a free, browser-based editor for branching game dialogue" exists: dated **16 December 2026 @ 15:26 UTC**, 1 post (the author's, with 2 images), **0 replies**, no lock marker. — [itch.io/t/7771565](https://itch.io/t/7771565/dialogue-forge-a-free-browser-based-editor-for-branching-game-dialogue) (checked 24 Dec 2026) (DATA). Conflicts with the owner's note of a 24 Dec post. The board's RSS feed (50 most recent topics, all created 24 Dec 01:16–17:17 UTC) contains no Dialogue Forge topic. — [Release Announcements RSS](https://itch.io/board/10022/release-announcements.rss) (checked 24 Dec 2026)

### Inferences
- The page shows up in itch's browse views only where the tag is small (branching: 23 tools). On "dialogue" (243 tools) a page 8 days old with no ratings or comments isn't on page 1 by popularity, and on "newest" it has already been pushed off page 1 by at least 36 newer dialogue tools within 8 days. The category is crowded, with a steady stream of new tools.
- An itch user browsing "dialogue" finds a *different* "Dialogue Forge" (Minoqi's, $9.99+, desktop) before the owner's. On "branching" there are two "Dialogue Forge" pages, both browser-based, three places apart (#14 and #17).
- The listings.md warning (a link-only page may not be indexed) was handled: the page has a download and appears in browse.

### Gaps
- itch search results for "dialogue" / "dialogue editor" weren't checked (disallowed by robots.txt).
- Download counts and views for the itch page are only visible to the owner.
- Whether a second topic was posted on 24 Dec and removed, or the owner meant the 16 Dec topic, can't be told from outside.

## GitHub repository (nikatopu/dialogue-forge)

### Takeaway
The repo is tidy and steadily released (20 releases from v1.0.0 on 20 May 2026 to v1.6.4 on 24 Dec 2026, 14 topics, a good description). Public signals are small: 5 stars, 0 forks, 0 watchers, 1 issue ever. The README's first screen links the hosted tool ("Live Demo") but doesn't say it's free or needs no account, and its preview image predates v1.6. GitHub's license detection shows NOASSERTION ("Other") for FSL-1.1-MIT.

### Cited Findings
- API values (DATA, checked 24 Dec 2026): description "A visual, node-based dialogue tree editor for games and interactive fiction. Build branching conversations as a graph, preview every path in-app, then export structured JSON your game engine can traverse at runtime."; homepage `https://www.dialogueforge.org/` (the **www** host, which 308-redirects); **stargazers 5, forks 0, subscribers (watchers) 0, open issues 0**; created 2026-05-20; last push 2026-12-24; language TypeScript; discussions off; wiki on. — [api.github.com/repos/nikatopu/dialogue-forge](https://api.github.com/repos/nikatopu/dialogue-forge)
- Topics (14): dialogue-editor, dialogue-system, dialogue-tree, game-tools, gamedev, indie-dev, interactive-fiction, json, narrative-tools, nextjs, node-editor, reactflow, typescript, visual-novel. — same source (DATA)
- License: the API returns `{"key":"other","name":"Other","spdx_id":"NOASSERTION"}` for LICENSE.md. The README badge says "license FSL-1.1-MIT", and the README's License section explains FSL → MIT after two years. — [api.github.com …/license](https://api.github.com/repos/nikatopu/dialogue-forge/license); [README](https://github.com/nikatopu/dialogue-forge) (checked 24 Dec 2026) (DATA)
- Releases: 20, from v1.0.0 (2026-05-20) to v1.6.4 "Runs Without a Backend" (2026-12-24T11:19Z). v1.6.3 and v1.6.4 were both published on 24 Dec. No release has binary assets. — [api.github.com …/releases](https://api.github.com/repos/nikatopu/dialogue-forge/releases) (DATA)
- Issues: 1 in total. #1 "Offline editor crashes when Supabase environment variables are missing", opened 2026-12-18 by an outside user (TheProletarian), closed, 1 comment. The v1.6.4 notes on /roadmap thank them "for the report and the fix". — [api.github.com …/issues](https://api.github.com/repos/nikatopu/dialogue-forge/issues?state=all); [dialogueforge.org/roadmap](https://dialogueforge.org/roadmap) (DATA)
- README first screen: a large ASCII-art "DIALOGUE FORGE" logo; tagline "Build branching dialogue the way stories actually work: visually, node by node."; stack badges (Next.js 16, TypeScript 5, React Flow v12, Supabase, Version, License FSL-1.1-MIT); a link row "**Live Demo** · Roadmap · How to Use · Compare Tools · Support · Report a Bug" (Live Demo → dialogueforge.org); then `public/preview.jpg`. The first section, "What is Dialogue Forge?", says it exports JSON "ready for Unity, Godot, Unreal, or any custom runtime". The word "free" appears only twice in the 3,770-word README, at line 191 ("With an account (free)") and in the License section. There is no YouTube or itch.io link. — [GitHub README](https://github.com/nikatopu/dialogue-forge) (checked 24 Dec 2026) (DATA)
- The owner's listings doc says `public/preview.jpg` "predates v1.6, so don't reuse it", yet it is the README hero image. — `docs/marketing/listings.md` (owner doc, 16 Dec 2026)
- The README says themes are "Six dark variants" (line 237); the website says "Six themes, light and dark". — [README](https://github.com/nikatopu/dialogue-forge); [dialogueforge.org](https://dialogueforge.org/) (DATA, minor inconsistency)

### Inferences
- The README is written for people who want to run or read the code (stack badges, Getting Started, Cloud Setup, Project Structure). It sells the hosted tool only through the "Live Demo" link, and "Live Demo" undersells a tool that is the actual product, free, with no signup.
- The NOASSERTION license and 5 stars weigh against the repo in lists with star thresholds (magictools requires 100+ stars for repo links, per listings.md) and in tools that filter by SPDX license.
- The repo homepage field and the YouTube channel link (below) both use `www.dialogueforge.org`. The owner's Search Console shows www duplicates still indexed.

### Gaps
- Traffic and clone data are private (the internal data has them).
- GitHub's own search ranking for "dialogue editor" wasn't checked: the unauthenticated API rate limit was hit and the user's login wasn't used.

## YouTube: channel @DialogueForgeTool and trailer

### Takeaway
One video, the 2:07 trailer published 12 Dec 2026, with 13 public views and 0 likes. Its title is good ("Dialogue Forge Trailer (Free Visual Editor)"). But the description has no clickable link ("Link in bio"), the category is People & Blogs, there are no tags and only auto-captions, and the thumbnail shows a person at a laptop rather than the product.

### Cited Findings
- Title "Dialogue Forge Trailer (Free Visual Editor)"; length 127 s; **public view count 13**; likeCount 0; published/uploaded 2026-12-12T12:46:26-08:00; category **People & Blogs**; keywords none; captions: English auto-generated (ASR) only; no chapters; available in 249 countries. — [YouTube watch page](https://www.youtube.com/watch?v=VaOwvNIz1xo) (player data, checked 24 Dec 2026) (DATA)
- Description (verbatim start): "Are you struggling with developing dialogues in your game? Dialogue Forge is a free, zero-setup visual dialogue editor that runs right in your browser." It continues with 7 bullet points (nodes, branching, variables/conditions "(no gold, no purchase!)", preview, "Export clean JSON for Unity, Godot, Unreal or your own engine, with no plugin needed", "Save up to 5 projects to the cloud with a free account", templates and demo) and ends "Try it free: Link in bio." **No URL in the description.** — [YouTube](https://www.youtube.com/watch?v=VaOwvNIz1xo) (checked 24 Dec 2026) (DATA; content VENDOR MARKETING)
- Thumbnail (maxres, 1280×720): a live-action frame of a person at a laptop, subtitle "Fine, you win, I'll check the tool out."; no UI, logo or product name. It is the same file as the site's trailer poster. — [thumbnail](https://i.ytimg.com/vi/VaOwvNIz1xo/maxresdefault.jpg) (checked 24 Dec 2026) (DATA)
- Channel: name "Dialogue Forge", handle @DialogueForgeTool, description "Free, zero-setup visual dialogue editor for game devs.", **1 video** (13 views, "11d ago"), channel link "dialogueforge.org" (pointing to `https://www.dialogueforge.org/`). No subscriber count is displayed. — [youtube.com/@DialogueForgeTool/videos](https://www.youtube.com/@DialogueForgeTool/videos) (checked 24 Dec 2026) (DATA)
- oEmbed confirms author "Dialogue Forge", author_url @DialogueForgeTool. — [YouTube oEmbed](https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=VaOwvNIz1xo&format=json) (DATA)

### Inferences
- The public view count (13) matches the owner's analytics. The opening/thumbnail is a live-action skit, which may explain why YouTube shows it rarely (9 impressions, internal data). Viewers who found it through search watched almost the whole video (internal: 1:56 average), while most others left at about 0:24.
- Someone who watches the video on YouTube has no link to click. "Link in bio" is an Instagram/TikTok convention, and the channel link is the www host.
- With one video and no how-to content, the channel can't yet supply the YouTube mentions that the owner's prior research identifies as a strong AI-visibility signal.

### Gaps
- The video's actual opening seconds weren't viewed (only metadata and thumbnail). Whether the product UI appears in the first 5–10 seconds is not verified.
- Subscriber count isn't displayed publicly: not found.

## Search visibility: 12 queries in the web search tool

### Takeaway
In this search tool (not Google), the owner's site **did not appear in the results of any of the 12 queries**, including "dialogue forge". The only appearances were indirect: an iTechGuides listing of the owner's tool for "free dialogue editor". For "dialogue forge" the results are dominated by an arXiv paper ("DialogueForge") and Minoqi's itch.io "Dialogue Forge". The owner's homepage did appear, as `www.dialogueforge.org/`, for an exact-title query in extended mode.

### Cited Findings
All DATA from the web search tool (US, standard mode, one run each, 24 Dec 2026). "DF" = the owner's Dialogue Forge (dialogueforge.org).

| # | Query | Top results (tools / URLs, in returned order, abridged) | DF appears? |
| --- | --- | --- | --- |
| 1 | free dialogue editor | Acetix's Dialogue Editor (acetix.itch.io); Dialogue Editor by LeashaX (leashagamesdev.itch.io); a Steam app page (store.steampowered.com/app/1273620); **iTechGuides "Dialogue Forge" listing (itechguides.com/products/dialogue-forge/)**; iTechGuides "Best Game Dialogue Editors in 2026"; ProWritingAid dialogue generator; Candy Dialogue Creator (Godot Asset Library + store.godotengine.org); DLG Edit (sourceforge); Production Expert audio plugins | **Indirectly** (4th link is a third-party listing of DF; dialogueforge.org itself not returned) |
| 2 | dialogue tree editor | Unraed DialogueTree (UE); MIT wiki pages; LexiEmory/DialogueTreePlugin; ModDB tutorial; Wikipedia "Dialogue tree"; Quest System Pro docs; Bhgt/DialogueNodes; TaleNode; Game Developer article; id01t Dialogue Tree Editor (itch); BrightBit (Unity); DialogueTreeEditor & Dialogue Nodes (Godot Asset Library); GDevelop dialogue tree; Feel Speak; etodd/dialogger; Unity "Simple Visual Dialogue Editor"; EasyDialogueEditor; bevy_map_dialogue | No |
| 3 | branching dialogue editor online | Dialogue Editor (trxctf.itch.io); two Steam apps (1273620, 4088380); 80.lv article; Dialogue Designer (ureeze, stglockdown, radmatt on itch); Game Developer article; JDialogue (GitHub); LeashaX; DEV Community post; Intertext (Godot store); dialogue visual editor (narilgvb); Conversation Consternation; itch tag "branching-dialogue" | No |
| 4 | godot dialogue editor | Godot Asset Library entry 3313; Dialogue Manager (Nathan Hoad, forks/docs); DialFox (store.godotengine.org); Basic Dialogue Editor (jasonbond.itch.io); Dialogue Manager devlog; DialogueNodes; DEV retro-plugin series | No |
| 5 | godot dialogue system | DEV feed; Godot forum thread; Dialogue Manager forks; "Dialog system Ren'Py style" (Asset Library 4894); World Eater devlog (Feb 2021, **OLD (>24 months)**); Wayline tutorial; uhiyama-lab tutorial; claudemarketplaces skill | No |
| 6 | unity dialogue system free | Meet and Talk Free; 0xbustos/UnityDialogueSystem; Parlite; Dialogue System (248969); VIDE Dialogues; Prata; Simple & Powerful Dialogue System; pipmakesgames; Ludomancer free system (itch); Easy Dialogue; Descant; Harmony; Easy Node; Dialofy (all Unity Asset Store unless noted) | No |
| 7 | twine alternative for game dialogue | AlternativeTo pages only: Dialogue Designer, Twine (p1, p2, p4), TalkerMaker Deluxe, TalkTree, Yarn Spinner (p1, p3, p4), Chat Mapper, Drafft, Raconteur, ChoiceScript, Chronicler, Squiffy | No |
| 8 | visual dialogue editor json export | DEV chatbot flow editor; itch posts; radmatt Dialogue Designer comments; etodd/dialogger; Acetix; dialnode; **minoqi.itch.io/dialogue-forge (a different "Dialogue Forge")**; Squeaker devlog | No (a namesake appears instead) |
| 9 | arcweave alternative free | Capterra (US + regional); G2; AlternativeTo Arcweave (and "Arweave", unrelated); CB Insights; FitGap; freedom251; positioniseverything | No |
| 10 | articy draft alternative free | AlternativeTo articy:draft (p1, p2); Capterra; articy.com free edition; Game Developer press release; articy:draft X FREE (itch); ChatMapper blog (VENDOR MARKETING); alternativein; FitGap; SaaSHub; Slashdot; GameFromScratch | No |
| 11 | dialogue forge | arXiv 2507.15752 "DialogueForge: LLM Simulation of Human-Chatbot Dialogue" (abs + html + emergentmind); **minoqi.itch.io/dialogue-forge** and its devlog; DSL Forge "Dialogue Module"; Malbers QuestForge (Unity) docs; Godot "Dialogue System Lite" (5286); Scratch forum; Roblox devforum; Cornell CS3152 slides; UAlberta thesis; roblox-dialogue-maker; `dialogical` crate; Godot forum "Dialogue Kit Lite"; Adobe Marketo; Doom wiki | **No** |
| 12 | редактор диалогов для игр | Habr post 973802; DTF "Поиск программы: редактор диалогов"; Epic UEFN conversation docs (ru); Unity blog Monster Prom (ru); Sfall ScriptEditor (gitverse); Habr comments; DTF "Savior Syndrome" dialogue tooling; playground.ru S.T.A.L.K.E.R. dialogue editor | No |

- Extra checks (DATA, 24 Dec 2026): `"dialogueforge.org"` (quoted) returned arXiv DialogueForge, Minoqi's itch page and 4 of its devlog/purchase pages, and the iTechGuides listing. **No dialogueforge.org page.** An **extended-mode** query for the exact homepage title, "Dialogue Forge Free Visual Dialogue Editor for Game Devs", did return the owner's footprint: the Bluesky profile, tajmone issue #32, the itch Release Announcements topic, magictools PR #638, the GitHub repo, MagicbornStudios/dialogue-forge, and `https://www.dialogueforge.org/` (listed last, under the **www** host).
- Minoqi's devlog posts surfaced for "dialogue forge" are dated July–Aug 2024 (**OLD (>24 months)**). — [minoqi.itch.io/dialogue-forge](https://minoqi.itch.io/dialogue-forge) (checked 24 Dec 2026)

### Inferences
- In at least this index, the brand query "dialogue forge" belongs to other things (an arXiv paper and a 2024 itch tool). The owner's own Search Console shows position 1.6 on Google for "dialogue forge" (internal data), so Google behaves differently. AI assistants that use other indexes (ChatGPT search reportedly uses Bing, per the owner's prior doc) may see something closer to this tool's view.
- The index holds the site under `www.dialogueforge.org`, consistent with the www duplicates in Search Console. It finds the site only by exact title, which suggests it is indexed but ranks for nothing generic.
- Generic queries are filled by itch.io pages, engine asset stores (Godot Asset Library, Unity Asset Store), AlternativeTo and aggregator lists. These are the surfaces where DF is missing or shows up only weakly.

### Gaps
- No Google, Bing or Yandex results were collected directly (Bing and Google disallow automated querying). Rankings for Google come only from the owner's Search Console data.
- Each query was run once from a US endpoint. Results vary by location, language and time.

## AI assistants: not tested; the pages they are likely to draw on

### Takeaway
The ChatGPT, Perplexity, Google AI Overviews and claude.ai answer checks were **not tested** (the owner couldn't run them). Among the proxy sources, the only third-party pages found that mention DF are **iTechGuides** (a product page and two 2026 rankings, with some inaccuracies). DF is absent from AlternativeTo (it has no page there), from the 2026 roundups checked (GamineAI, Storyflow, Gitnux), and from every query in the search tool. Reddit couldn't be checked.

### Cited Findings
- **ChatGPT / Perplexity / Google AI Overviews / claude.ai answers: not tested.** — owner (internal data)
- **iTechGuides product page "Dialogue Forge"** (aggregator; scores are EXPERT OPINION / editorial): links to dialogueforge.org, cites github.com/nikatopu/dialogue-forge for pricing. Description: "a browser-based visual editor for game developers, narrative designers, and interactive-fiction writers"; editor score 7.2/10; "Where it wins: Free editor with unlimited local files and no account required"; "Where it doesn't: Cloud autosave and cross-device access are optional". Its FAQ states "Web. It runs in the cloud and self-hosted." It also shows "Paid from: Free" and "All 1 Dialogue Forge plans". It doesn't mention the 5 free cloud projects or Pro/Premium. "Facts checked 21 Sep 2026", "Last updated 14 Nov 2026"; no named author ("iTechGuides Editors"); discloses sponsored placements; "no reader reviews" yet. — [itechguides.com/products/dialogue-forge](https://www.itechguides.com/products/dialogue-forge/) (checked 24 Dec 2026)
- **iTechGuides "The Best Game Dialogue Editors in 2026"**: 27 tools. #1 ink and Inky 9.3, #2 Twine 9.1, #3 inklewriter 8.8, #4 articy:draft X 7.9, #5 Yarn Spinner 7.8, #6 ChatMapper, #7 Arcweave, #8 Dialogue System for Unity, … #16 Dialogic, #17 Dialogue Manager, #22 StoryFlow Editor, **#23 Dialogue Forge 6.0**, described as "A lightweight, free canvas for branching dialogue with JSON export and engine guidance", "Best for: Free lightweight browser dialogue prototyping". Methodology: "80% our editors' ranking, 20% the facts we verified"; sponsored placements "can affect where a product appears"; "Updated Nov 2026". — [itechguides.com/best/game-dialogue-editors](https://www.itechguides.com/best/game-dialogue-editors/) (checked 24 Dec 2026) (EXPERT OPINION, aggregator)
- **iTechGuides "The Best Game Narrative Design Software in 2026"**: 25 tools; **DF #14, 7.2**: "A free, focused workspace for branching dialogue, quests, and narrative event logic"; "Best for: Free teams needing dialogue and quest templates". Others include ink and Inky, Ren'Py, Twine, articy:draft X, Arcweave, ChatMapper, Dialogic, Drafft, Narrat, Dialogue Manager and Yarn Spinner (#21). — [itechguides.com/best/game-narrative-design-software](https://www.itechguides.com/best/game-narrative-design-software/) (checked 24 Dec 2026) (EXPERT OPINION, aggregator)
- **GamineAI "Top 12 Free Narrative and Dialogue Tools for Indie Games 2026 Edition"**: Ink and Inky, Yarn Spinner, Twine, Ren'Py, Articy Draft Free, Google Sheets, Obsidian, Notion, LibreOffice Calc, Aseprite and Tiled, GitHub, Crowdin and Lokalise. **DF not mentioned.** No date or author ("© 2026 GamineAI"). — [gamineai.com](https://gamineai.com/blog/top-12-free-narrative-and-dialogue-tools-for-indie-games-2026-edition) (checked 24 Dec 2026)
- **Storyflow "best tools for game narrative teams 2026"** (11 Aug 2026, vendor blog, "Storyflow is our own product and we rank it #2"): Articy Draft, Storyflow, Twine, Ink, Airtable, Yarn Spinner, World Anvil, Notion, Miro, Codecks, Google Sheets. **DF not mentioned.** — [storyflow.so](https://storyflow.so/blog/best-tools-game-narrative-teams-2026) (VENDOR MARKETING)
- **Gitnux "Best Game Writing Software"** (published 20 Jun 2026, updated 9 Dec 2026): Dabble, Aeon Timeline, Plottr, World Anvil, Naninovel, Yarn Spinner, Ren'Py, Twine, Obsidian, Dialogic. **DF not mentioned.** — [gitnux.org](https://gitnux.org/best/game-writing-software/) (checked 24 Dec 2026)
- **AlternativeTo**: `alternativeto.net/software/dialogue-forge/` returns **404** (no DF page). On the alternatives pages checked, DF is not among the visible entries:
  - Arcweave: "10 of 10" alternatives, list updated 13 Dec 2026 (Drafft, Tuesday JS, Celtx, articy:draft, Machinations, TalkerMaker Deluxe, Dialogue Designer, Chat Mapper, Cozyoutline, TalkTree).
  - Twine: 12 of 60 shown (Ren'Py, Dream Novel, StoryFlow Editor, Inky, Ink, Tuesday JS, Drafft, WrittenRealms, Squiffy, Quest, Visual Novel Maker, Pixi'VN).
  - articy:draft: 12 of 19 shown (Manuskript, oStorybook, Inky, Tuesday JS, Ink, Drafft, Celtx, QuestJS, Causality, Machinations, TalkerMaker Deluxe, Yarn Spinner); list "last updated Jul 26, 2023".
  - Yarn Spinner: 12 of 45 shown (Twine, Dream Novel, Inky, Ink, Drafft, QuestJS, Dedalus, Visual Novel Maker, InquisitorIF, Chronicler, WrittenRealms, Arrow).
  - Sources: [AlternativeTo Arcweave](https://alternativeto.net/software/arcweave/), [Twine](https://alternativeto.net/software/twine/), [articy:draft](https://alternativeto.net/software/articy-draft/), [Yarn Spinner](https://alternativeto.net/software/yarn-spinner/) (checked 24 Dec 2026) (DATA)
- AlternativeTo's robots.txt carries a Content-Signal "ai-train=yes, search=yes, ai-input=yes" (advisory), i.e. it invites AI answers to use and cite its pages. — [alternativeto.net/robots.txt](https://alternativeto.net/robots.txt) (checked 24 Dec 2026) (DATA)
- **Reddit: not checked.** Reddit's robots.txt is `User-agent: * Disallow: /`, and the search tool refuses reddit.com. One r/vndevs thread ("tools for writing a branching dialogue", Mar 2025) surfaced only through a third-party mirror and was not opened. — [reddit.com/robots.txt](https://www.reddit.com/robots.txt) (checked 24 Dec 2026)

### Inferences
- If an assistant answers "free dialogue editor for Godot/Unity" from roundups and directories, the only third-party pages it is likely to find naming DF are iTechGuides'. Those rank DF in the bottom half (#23/27, #14/25) and contain errors ("self-hosted", plan details missing; facts checked before v1.5–v1.6 shipped). AlternativeTo, which the search tool returned for every "alternative" query, has no DF entry.
- ChatGPT still sends DF a meaningful share of new people (34 of 131 in 30 days, internal data). That traffic likely comes from the site's own pages (llms.txt, /compare, FAQ) or the iTechGuides pages rather than from community mentions. This can't be confirmed without the untested assistant checks.
- Engine-specific questions ("for Godot", "for Unity") pull up engine asset stores and add-ons (Dialogue Manager, Dialogic, DialFox, Unity Asset Store packages), where DF has no presence until v1.7's add-ons exist.

### Gaps
- Actual assistant answers: not tested.
- Reddit threads, Discord servers and engine forums (Godot forum, Unity Discussions) weren't searched for DF mentions beyond what the search tool returned.
- Other roundups surfaced but not opened: lilachbullock.com (interactive fiction tools), abratabia.com (narrative tools), wifitalents.com (game writing/script software), blog.arcweave.com "Top 10 tools for narrative design" (VENDOR MARKETING), gamedeveloper.com "The best free tools for narrative games" (date not checked), Medium "Game Story Tool Compendium", storyflow-web 2025 list. Whether they mention DF: not checked.

## Third-party mentions of Dialogue Forge

### Takeaway
Confirmed third-party mentions: the **awesome-interactive-fiction** listing (live in README.adoc with site and repo links) and the **iTechGuides** directory pages. The magictools PR #638 is still open after 8 days with only a bot comment, in a repo with 89 open PRs. No forum, blog or Reddit mentions were found or could be checked.

### Cited Findings
- **tajmone/awesome-interactive-fiction**: README.adoc lines 236–241 list "== Dialogue Forge" between Dialog and Hugo, with links to dialogueforge.org and github.com/nikatopu/dialogue-forge and the text "Free, browser-based visual editor for branching dialogue: build conversations as a node graph with variables and conditions, play them in the editor, and export plain JSON for any game engine." The repo has 231 stars; last push 24 Dec 2026. — [README.adoc](https://github.com/tajmone/awesome-interactive-fiction/blob/master/README.adoc) (checked 24 Dec 2026) (DATA)
- Issue #32 "Suggestion: Dialogue Forge for IF Authoring Tools", opened by the owner 16 Dec 2026, closed by the maintainer 20 Dec 2026 01:51 UTC: "I've added it, but beware that the provided link leads to … 'This deployment is temporarily paused'. I've included the repository link…" — [GitHub issue #32](https://github.com/tajmone/awesome-interactive-fiction/issues/32) (DATA)
- **ellisonleao/magictools PR #638** "Add Dialogue Forge to Code > Engines and Frameworks": state **open**, not merged, created 16 Dec 2026 14:21 UTC, 1 comment (coderabbitai[bot], 16 Dec), 0 review comments. — [api.github.com …/pulls/638](https://api.github.com/repos/ellisonleao/magictools/pulls/638) (checked 24 Dec 2026) (DATA)
- magictools context: 18,111 stars; **89 open PRs**, the oldest opened 7 Dec 2026. The last merges were a batch on **11 Dec 2026** (#592, #595, #597, #598, #601, #607, #608, #610 merged 11 Dec); the repo's last push was 11 Dec 2026. — [api.github.com/repos/ellisonleao/magictools](https://api.github.com/repos/ellisonleao/magictools) and its pulls (checked 24 Dec 2026) (DATA). This contradicts `listings.md`'s "PRs merged within a day or two" (owner doc, 16 Dec 2026).
- **iTechGuides**: product page plus two rankings (details in the AI section). — [itechguides.com/products/dialogue-forge](https://www.itechguides.com/products/dialogue-forge/)
- Owner-authored but public: itch Release Announcements topic (16 Dec 2026, 0 replies), the Bluesky profile (returned by the search tool), and magictools PR and tajmone issue. — see links above.
- **Reddit, forums, blogs**: no mentions found by the search tool. Reddit itself couldn't be searched (see the AI section). The owner reports one Reddit community post for v1.6 on 24 Dec; not verified.
- A GitHub repo by another party, MagicbornStudios/dialogue-forge, lists `dialogue-forge.vercel.app` as its homepage. That address now 308-redirects to dialogueforge.org (the owner's site). — [GitHub MagicbornStudios/dialogue-forge](https://github.com/MagicbornStudios/dialogue-forge); curl (24 Dec 2026) (DATA)

### Inferences
- The awesome-IF listing is durable and links both site and repo. The listing was added while the site was down, which is a reminder that availability incidents can cost listings.
- magictools merges in batches, with a backlog of about 2.5 weeks of PRs. #638 isn't stuck for a reason specific to it; it's waiting for the next batch.

### Gaps
- Directory sites beyond iTechGuides (SaaSHub, Product Hunt, There's An AI For That, etc.) weren't checked individually.
- Backlinks can't be measured without an SEO tool (and the site blocks Ahrefs and Semrush crawlers).

## Name collisions

### Takeaway
"Dialogue Forge" is heavily shared. On itch.io there are at least two other tools with the exact name (Minoqi's paid desktop tool from 2024, and junoworks' browser-based editor with near-identical positioning), plus "DialogForge & Quest Graph Studio" and "Dialogue & Quest Forge". On GitHub/npm there is MagicbornStudios' "dialogue-forge" (npm `@magicborn/dialogue-forge`, 423 downloads last month). There is also an arXiv paper "DialogueForge" (2025) that leads the brand query in the search tool. The `.com` is parked.

### Cited Findings
- **Dialogue Forge by Minoqi** (itch.io): "A modular dialogue tool that supports any engine/framework that can read JSON files." A downloadable tool for Windows, macOS and Linux, **$9.99 USD or more**, made with Godot. Status "In development"; **rated 5.0 (1 rating)**. Tags include dialogue, Godot, Unity, Unreal Engine. It says "Parser addons for Godot and Unity are also in the works". Devlog dates 19 Jul–3 Aug 2024 (**OLD (>24 months)**). It links a docs site `dialogueforge.dev`, which now returns NXDOMAIN (no DNS). Its GitHub repo Minoqi/dialogue-forge-website was last pushed 2024-07-29 (OLD). It ranks #20 on itch's popular "dialogue" tools page and appears in the search tool for "dialogue forge", `"dialogueforge.org"` and "visual dialogue editor json export". — [minoqi.itch.io/dialogue-forge](https://minoqi.itch.io/dialogue-forge) (checked 24 Dec 2026) (DATA; product text is VENDOR MARKETING)
- **Dialogue Forge by junoworks** (itch.io): "Write branching dialogue without the spreadsheet — drag nodes, wire choices and conditions, playtest live." "DIALOGUE FORGE is a browser-based editor for game writers and indie developers". Platform HTML5 ("Run tool"), status Released. Exports JSON, Yarn Spinner, Ink, Ren'Py and a translations CSV. AI disclosure: "AI Assisted, Code, Text". Ranks #14 on itch "branching" (popular), three places above the owner's page. — [junoworks.itch.io/dialogue-forge](https://junoworks.itch.io/dialogue-forge) (checked 24 Dec 2026) (DATA; VENDOR MARKETING)
- **DialogForge & Quest Graph Studio by Fabroq** (itch.io, published 15 Dec 2026): offline workspace (HTML5/Win/Mac/Linux). The browser demo caps projects at 8 nodes, and a paid ZIP unlocks exports, including "Godot 4 JSON with a GDScript loader, Unity JSON with C# data types, Yarn Spinner and Ink source". — [loaitayem.itch.io/dialogforge-quest-studio](https://loaitayem.itch.io/dialogforge-quest-studio) (checked 24 Dec 2026) (VENDOR MARKETING)
- **Dialogue & Quest Forge by FriedSpin** (itch.io): "Node-based dialogue & quest editor with live playtest, quest journal, JSON/CSV export and a Godot 4 runtime", $14.99 (on sale $2.99), one HTML file, "no install, no account, no internet". — [friedspin.itch.io/dialogue-quest-forge](https://friedspin.itch.io/dialogue-quest-forge) (checked 24 Dec 2026) (VENDOR MARKETING)
- Similar "-Forge" tools on itch: NovelForge and NovelForge Studio (pixelforge-labs), GameForge Studio Lite. — itch tag pages above (DATA)
- **MagicbornStudios/dialogue-forge** (GitHub): "A visual node-based dialogue editor with Yarn Spinner support for game development". Published on npm as **`@magicborn/dialogue-forge`** (latest 0.1.8, created 26 Dec 2025, modified 5 Jan 2026), with **423 downloads 24 Nov–23 Dec 2026**. — [GitHub](https://github.com/MagicbornStudios/dialogue-forge); [registry.npmjs.org/@magicborn/dialogue-forge](https://registry.npmjs.org/@magicborn%2Fdialogue-forge); [npm downloads API](https://api.npmjs.org/downloads/point/last-month/@magicborn/dialogue-forge) (checked 24 Dec 2026) (DATA)
- The unscoped npm names `dialogue-forge` and `dialogueforge` are **not registered** (404). — [registry.npmjs.org/dialogue-forge](https://registry.npmjs.org/dialogue-forge) (checked 24 Dec 2026) (DATA)
- GitHub repository search for "dialogue-forge OR dialogueforge" in name: 12 repos. Besides the owner's (5 stars), all have 0 stars: DumbGreenFish/DialogueForge, xRIVERLIKEx/DialogueForge, JassDigital/DialogueForge-Studio, **sndrummer/dialogue-forge** ("A dialogue scripting system and visual editor for game developers…", pushed Jan 2026), Chunk2210/dialogueforge, MagicbornStudios/dialogue-forge, **ABTT-ESK/Dialogue-Forge** ("a config editor for the Dialogue Framework mod", pushed Nov 2026), Minoqi/dialogue-forge-website, and others. — [GitHub search API](https://api.github.com/search/repositories?q=dialogue-forge+OR+dialogueforge+in:name) (checked 24 Dec 2026) (DATA)
- **arXiv 2507.15752, "DialogueForge: LLM Simulation of Human-Chatbot Dialogue"** (July 2025): the first result for "dialogue forge" in the search tool. — [arxiv.org/abs/2507.15752](https://arxiv.org/abs/2507.15752v1) (DATA)
- Near-names in "dialogue forge" results: Malbers **QuestForge** (Unity dialogue/quest system) and **DSL Forge** "Dialogue Module". — [malbersanimations.gitbook.io](https://malbersanimations.gitbook.io/animal-controller/malbers-questforge/setup-instructions/creating-your-first-dialogue); [dsl-forge.gitbook.io](https://dsl-forge.gitbook.io/powerful.-flexible.-yours.-make-game-logic-modular-and-collaborative./custom-module-dialogue-module) (DATA)
- Domains (DATA, curl 24 Dec 2026):
  - `dialogueforge.com`: 200 with a script redirecting to `/lander` (typical parked-domain page).
  - `dialogueforge.app`: a Cloudflare "Just a moment..." challenge (403). Not bypassed; content unknown.
  - `dialogueforge.dev`: NXDOMAIN.
  - `dialogueforge.net`, `dialogueforge.io` and `dialogue-forge.com`: no response.
- No Steam game, Steam mod or Unity Asset Store package named "Dialogue Forge" turned up in one search. — web search tool (24 Dec 2026)

### Inferences
- Name confusion is a concrete risk for AI assistants. Two itch tools share the exact name and the same pitch ("supports any engine… JSON"; "browser-based… playtest"). Minoqi's even promises Godot and Unity "parser addons", the same thing DF's v1.7 promises. An assistant asked about "Dialogue Forge" could merge facts (price $9.99, desktop app, Yarn/Ink/Ren'Py export) into a description of DF.
- On npm, `@magicborn/dialogue-forge` already ships a "dialogue-forge" dialogue-editor package with real downloads. This matters for the v1.7 "React player on npm" naming. The unscoped `dialogue-forge` name is free as of 24 Dec.
- In this search index, the brand name is "owned" by others. Disambiguators such as "dialogueforge.org" or the tagline aren't yet tied to the brand by third parties.

### Gaps
- The trademark situation wasn't researched. Whether junoworks' page predates the owner's wasn't established (no date shown on the page).
- What `dialogueforge.app` hosts is unknown (bot challenge, not worked around).
- Steam, Nexus Mods, Unity Asset Store and Godot Asset Library weren't searched exhaustively.

## Implications (no recommendations)

### Takeaway
What developers, search engines and assistants can see about DF today is mostly what the owner publishes. Independent corroboration is thin (one awesome list, one aggregator with errors), and the brand name is shared with several look-alike tools.

### Cited Findings
- See sections above. Every item below rests on findings cited there.

### Inferences
- The site is technically ready for crawlers (200s, canonicals, sitemap, llms.txt, FAQ schema). The binding constraints are off-site: few mentions, no AlternativeTo entry, weak itch signals (0 ratings, 0 comments, 0 replies), a one-video YouTube channel, and an unmerged magictools PR.
- The landing page and README describe the product well but show little proof: no UI screenshot on the landing page, no engine code, no social proof, no maker or source-code signal. The trailer's thumbnail and poster show no UI either.
- Name collisions on itch.io, npm, GitHub and arXiv mean "Dialogue Forge" alone is ambiguous for both search engines and assistants. Third-party descriptions that exist (iTechGuides) already contain errors.
- Availability incidents (the Vercel pause around 20 Dec; the bot checkpoint and 429s the owner saw earlier on 24 Dec) have hit exactly the moments when list maintainers and crawlers visited.
- The www/apex split persists in off-site links the owner controls (GitHub homepage, YouTube channel link) and in at least one search index.
- The 16 Dec itch topic with 0 replies, and no 24 Dec topic in the board feed, mean the planned community post either didn't go out on 24 Dec or isn't visible.

### Gaps
- AI-assistant answers remain untested, so the actual effect of the above on ChatGPT, Perplexity and Google AI Overviews answers is unknown.
