# Competitor teardown: Yarn Spinner, Arcweave, articy:draft X (marketing, pricing, community), checked 24 Dec 2026

Method note. Everything below was checked on 24 Dec 2026 unless a different date is given. Labels: **DATA** (measured by me through public APIs or pages), **VENDOR** (what a vendor says about itself), **EXPERT OPINION** (third-party reviewers, roundups and users).

- **Public APIs used:**
  - Bluesky: `public.api.bsky.app` getProfile and getAuthorFeed;
  - Discord: invite endpoint `with_counts=true`;
  - GitHub REST API: public data, read with an authenticated `gh` token only to get around the rate limit;
  - HN: Algolia;
  - Mastodon: account lookup;
  - Godot Asset Library API;
  - Steam store pages.
- **The 90-day window** is 25 Sep to 24 Dec 2026.
- **Reddit:** both reddit.com and the search tool's reddit.com domain filter blocked my user agent, so I could read no Reddit threads directly. That gap is noted wherever it matters.
- **X and LinkedIn:** follower counts can't be seen without logging in, so I didn't collect them.
- **Not done:** no sign-ups, no log-ins, no joining servers.

## Yarn Spinner teardown (template items 1–10)

### Takeaway
Yarn Spinner is a small Australian studio of 4 leads, with no outside funding that I could find. It runs on an "open core plus paid extras" model: a free, MIT-licensed core, paid "Yarn Spinner+" packages on itch.io and the Unity Asset Store, and consulting ("Mates' Rates", US$5,000 a month).

It has by far the strongest community and social reach of the three: about 3.0K Bluesky followers, about 3.0K Discord members and 2.9K GitHub stars. Its best-performing content is personality-driven posts and values-driven stances, not tutorials. Its newer Godot (GDScript) and Unreal integrations are pre-release and use a new non-MIT licence, the YSPL, which bans building competing dialogue tools with that code.

### Cited Findings

**1. Positioning, audience, pricing, licence, company**
- **VENDOR, positioning.** Homepage headline: "Write your game's dialogue. Run it in Unity, Godot or Unreal." Tagline: "Yarn Spinner makes tools for planning, writing, managing and delivering your game's dialogue and narrative." — [yarnspinner.dev, checked 24 Dec 2026](https://www.yarnspinner.dev/)
- **VENDOR, the free/paid split.** "Free and paid versions for Unity, Godot (C# and GDScript) and Unreal Engine…"; "Every version of Yarn Spinner comes with free built-in presenters." — [yarnspinner.dev](https://www.yarnspinner.dev/)
- **VENDOR, AI stance used as a positioning point.** "Yarn Spinner has no generative AI features, and we don't use code generation tools to build it." — [yarnspinner.dev](https://www.yarnspinner.dev/). The blog post "Why We Don't Use AI" is dated 13 Jan 2026 — [Yarn Spinner blog](https://yarnspinner.dev/blog/why-we-dont-use-ai/)
- **Prices (DATA, checked 24 Dec 2026).** All itch.io prices are pay-what-you-want minimums, and some were shown with a "-20%" Winter Sale 2026 tag:

  | Product | Where | Price |
  |---|---|---|
  | Yarn Spinner+ for Unity | itch.io | min $60 |
  | Yarn Spinner+ for Godot (GDScript) | itch.io | min $30 (on sale) |
  | Speech Bubbles | itch.io | min $40 (on sale) |
  | Dialogue Wheel | itch.io | min $12 (on sale) |
  | Yarn Spinner+ for Unity | Unity Asset Store | $75 list, $37.50 on a 50% sale, excl. tax |

  - **Sources:** [yarnspinner.itch.io](https://yarnspinner.itch.io/); [Unity Asset Store listing](https://assetstore.unity.com/packages/tools/behavior-ai/yarn-spinner-for-unity-267061).
  - **Asset Store listing details:** 15 ratings, 556 favourites, v3.3.2, released 17 Nov 2026.
  - **Speech Bubbles on the Asset Store:** $49.99 according to a search snippet, not checked live — [Asset Store](https://assetstore-fallback.unity.com/packages/tools/gui/speech-bubbles-for-yarn-spinner-275933)
- **VENDOR, what's free.** The core is free on GitHub and OpenUPM. According to a search snippet of the support page, the paid version is "extras on top, not essentials behind a paywall" — [yarnspinner.dev/support](https://www.yarnspinner.dev/support/). The snippet may be stale: it also says Godot and Unreal "are not yet sold", but Godot GDScript went on sale on 31 Oct 2026.
- **Licence (DATA).**
  - **MIT:** the core [YarnSpinner](https://github.com/YarnSpinnerTool/YarnSpinner), [YarnSpinner-Unity](https://github.com/YarnSpinnerTool/YarnSpinner-Unity) and [YarnSpinner-Godot (C#)](https://github.com/YarnSpinnerTool/YarnSpinner-Godot), per GitHub API licence fields.
  - **YSPL v1.0:** the new [YarnSpinner-Godot-GDScript](https://github.com/YarnSpinnerTool/YarnSpinner-Godot-GDScript/blob/main/LICENSE.md) and [YarnSpinner-UnrealEngine](https://github.com/YarnSpinnerTool/YarnSpinner-UnrealEngine) repos (both created Feb 2026). I read the LICENSE.md files.
- **YSPL terms (DATA, quoted from the LICENSE).**
  - "Want to make your own dialogue tool using our code? Sorry, no…"
  - "Want to feed our code to an AI training system? Also no."
  - A "Competing Product" includes "(c) narrative scripting tools or editors; (d) dialogue tree or conversation editors".
  - Licensees "must credit Yarn Spinner in a location visible to end users."
  - The YSPL page says "our existing tools remain under the MIT License; only these newer product offerings have changed to the YSPL." — [yarnspinner.dev/yspl](https://yarnspinner.dev/yspl). The YSPL was posted to HN on 20 Jul 2026 (2 points) — [HN](https://news.ycombinator.com/item?id=48986234)
- **VENDOR, company.** Yarn Spinner Pty. Ltd., Hobart, Tasmania, Australia.
  - Four leads: Paris Buttfield-Addison, Tim Nugent, Jon Manning, Mars Buttfield-Addison.
  - It grew out of the studio Secret Lab, which has run "for nearly 20 years" — [Mates' Rates page](https://www.yarnspinner.dev/mates-rates/)
- **Funding:** none found. I found no VC round or grant announcement.

**2. Channels (DATA, 24 Dec 2026; 90-day window 25 Sep – 24 Dec 2026)**
- **Bluesky:** [@yarnspinner.dev](https://bsky.app/profile/yarnspinner.dev) has 2,978 followers and 1,795 posts (account created Jul 2023).
  - In the last 90 days: 306 own posts, of which 178 were replies (so about 128 top-level posts, roughly 1.4 a day), plus 107 reposts. Counted via public API.
- **Discord:** [Yarn Spinner Community](https://discord.com/invite/yarnspinner) has about 2,987 members and about 722 online (invite API).
- **YouTube:** [@YarnSpinnerTool](https://www.youtube.com/@YarnSpinnerTool) has 581 subscribers and 11 videos. 1 video in the last 90 days: "Get started with Yarn Spinner for Godot!", 1K views, about 1 month old.
- **Mastodon:** [@yarnspinner@team.yarnspinner.dev](https://team.yarnspinner.dev/@yarnspinner) has 314 followers and 52 posts. Last post 7 Jul 2026, so 0 posts in the last 90 days.
- **LinkedIn:** [company page](https://www.linkedin.com/company/yarn-spinner) linked; no count without login.
- **Not linked from the homepage:** X, TikTok, Instagram, Reddit — [yarnspinner.dev](https://www.yarnspinner.dev/)
- **Blog:** 7 posts in the window — [blog index](https://www.yarnspinner.dev/blog/)
  - Monthly updates for Sep, Oct and Nov;
  - the 3.3 release (18 Nov);
  - the "Yarn Spinner + Text Animator Bundle" (28 Oct);
  - an award post (13 Oct);
  - "Post-Quantum era" (14 Dec).
- **Newsletter:** no sign-up found on the homepage — [yarnspinner.dev](https://www.yarnspinner.dev/)

**3. Top-engagement content (DATA)**
- **Humour/meme dev post, 20 Dec 2026:** "we've done it, we've made the worst thing! and you can use it in Yarn Spinner for Godot (GDScript!)" got 803 likes, 237 reposts and 25 replies — [Bluesky](https://bsky.app/profile/yarnspinner.dev/post/3n52splzkgs2e). That is about 3× their next-best post.
- **"Mates' Rates" announcement, 23 Oct 2026:** "It's a rough time to be an indie dev… 12 month-long co-dev engagements… Flat rate of US$5,000ea" got 267 likes and 111 reposts — [Bluesky](https://bsky.app/profile/yarnspinner.dev/post/3myjy76h4g22x). The page shows 10 of 12 slots for 2027 remaining — [Mates' Rates](https://www.yarnspinner.dev/mates-rates/)
- **Industry-solidarity post, 26 Oct 2026:** "On the loss of BioWare 💔" got 215 likes — [Bluesky](https://bsky.app/profile/yarnspinner.dev/post/3myrog4kyu22h)
- **Product launches:** "You can now purchase Yarn Spinner+ for Godot (GDScript)!" got 150 likes (31 Oct 2026) — [Bluesky](https://bsky.app/profile/yarnspinner.dev/post/3mz5u7rolo22s). "Yarn Spinner 3.3 is out…" got 135 likes (18 Nov 2026) — [Bluesky](https://bsky.app/profile/yarnspinner.dev/post/3n2kdsf2hbs22)
- **Showcase call-out:** "Just added a bunch more games to our website showcase page…" got 110 likes (15 Oct 2026) — [Bluesky](https://bsky.app/profile/yarnspinner.dev/post/3mxvfozv4nc2e)
- **Values blog post on HN:** "Why we don't use AI" got 114 points and 80 comments (13 Jan 2026) — [HN](https://news.ycombinator.com/item?id=46609279). One commenter: "Didn't know yarn spinner was used to make so many cool games… The anti-ai stance just makes em even cooler." (1 comment, EXPERT OPINION)
- **Showcase (VENDOR):** the homepage lists about 90 games, including Night in the Woods, DREDGE, A Short Hike, NORCO, Venba, Frog Detective, Demonschool and Star Trek: Infection — [yarnspinner.dev](https://www.yarnspinner.dev/)
- **April Fools "Show HN" posts** got only 2 points each: Tarot (2026) and Mass Effect 2 save importer (2025) — [HN Tarot](https://news.ycombinator.com/item?id=47595532), [HN ME2](https://news.ycombinator.com/item?id=43542231). The matching YouTube videos got 548 and 407 views — [YouTube](https://www.youtube.com/@YarnSpinnerTool)

**4. Docs, tutorials, community**
- **Docs:** [docs.yarnspinner.dev](https://docs.yarnspinner.dev/), with separate sections for Unity and Godot (GDScript and C#). A new docs site preview was mentioned in the Sep 2026 update — [blog](https://www.yarnspinner.dev/blog/)
- **Most-viewed official tutorial (DATA):** "Getting Started with the Yarn Spinner 3 Dialogue Tool for Unity" has 13K views (about 1 year old) — [YouTube](https://www.youtube.com/watch?v=OoVBRmeUYMA). Next: "Variable Management in Yarn Spinner", 4.9K (about 3 years, OLD >24 months) — [YouTube](https://www.youtube.com/watch?v=7nW8VlI3zOs)
- **Most-viewed videos about Yarn Spinner overall (DATA), all OLD (>24 months):**
  - GDC talk "Building Narrative Games with Yarn Spinner": 29,441 views (about 4 years) — [YouTube](https://www.youtube.com/watch?v=549J0eHE88k)
  - Third-party "Using Yarn Spinner with Unity (2023)" by Henry Mead: 22,389 views (about 3 years) — [YouTube](https://www.youtube.com/watch?v=hFfxpLMVJhE)
- **Browser playground and editors (VENDOR):** "Try Yarn Spinner", a browser playground, and a VS Code extension with a graph view (also on Open VSX) — [yarnspinner.dev](https://www.yarnspinner.dev/)
- **Events:** Yarn Spinner doesn't run its own jams, as far as I found. Founder talks at conferences, e.g. NZGDC 2024: 1,771 views (OLD) — [YouTube](https://www.youtube.com/watch?v=7R-XzOoWTNA)

**5. Launches and listings (DATA)**
- **Unity Asset Store:** Yarn Spinner+ for Unity, 15 ratings; numeric score not rendered — [Asset Store](https://assetstore.unity.com/packages/tools/behavior-ai/yarn-spinner-for-unity-267061)
- **itch.io:** "yarn-spinner" (Unity) rated 5.0 from 16 ratings; Speech Bubbles 5.0 from 3 — [itch.io](https://yarnspinner.itch.io/yarn-spinner)
- **Godot Asset Library:** no official Yarn Spinner listing. Only the community "GDYarn" (Godot 3.4, last modified 2021) — [Godot Asset Library API](https://godotengine.org/asset-library/asset/747)
- **HN:** 47 story hits for "yarn spinner". The top relevant one is "Why we don't use AI" (above) — [HN Algolia](https://hn.algolia.com/?q=yarn%20spinner)
- **Product Hunt:** not found.

**6. Praise and complaints**
- **EXPERT OPINION, GitHub issues.** The most-discussed Godot issue since 2025 is "Add a way to set Saliency Strategy from godot without having to write C#" (35 comments, closed) — [GitHub #85](https://github.com/YarnSpinnerTool/YarnSpinner-Godot/issues/85). It shows demand for GDScript-native use. Still open: "[v3] Stopping then starting a new node skips a line and breaks" (8 comments) — [GitHub #86](https://github.com/YarnSpinnerTool/YarnSpinner-Godot/issues/86)
- **Unity repo:** 45 issues and PRs since 2025, none with more than 3 comments. That suggests a low volume of friction reported on GitHub — [GitHub search](https://github.com/YarnSpinnerTool/YarnSpinner-Unity/issues)
- **VENDOR, known issue.** "Affects Yarn Spinner 3.2.7 and earlier, on Unity 6.5 and later, with IL2CPP builds failing", fixed in v3.2.8 (Aug 2026) — [help page](https://www.yarnspinner.dev/help/)
- **VENDOR, support speed.** "Most tickets raised by users have been patched within a day or two" (Mar 2026 update) — [Monthly Mar '26](https://yarnspinner.dev/blog/monthly_mar_26/)
- **Reddit:** not available (blocked). Sample size for user sentiment: small (1 HN comment, GitHub issues).

**7. Engine integration**
- **Unity, the most mature (DATA):**
  - 9 releases in 2026; latest v3.3.2 on 17 Nov 2026; 864 stars; 7 open issues.
  - Requires Unity 2022.3+.
  - Sources: [GitHub](https://github.com/YarnSpinnerTool/YarnSpinner-Unity); [yarnspinner.dev](https://www.yarnspinner.dev/)
- **Godot C# (DATA, MIT):** v0.3.23, 6 Oct 2026; 4 releases in 2026; 219 stars; 11 open issues — [GitHub](https://github.com/YarnSpinnerTool/YarnSpinner-Godot)
- **Godot GDScript (DATA, YSPL):**
  - GitHub releases are still tagged alpha (v3.2.0-alpha8, 28 Jul 2026); 112 stars.
  - Paid Yarn Spinner+ launched 31 Oct 2026.
  - Requires Godot 4.6+.
  - Sources: [GitHub](https://github.com/YarnSpinnerTool/YarnSpinner-Godot-GDScript); [yarnspinner.dev](https://www.yarnspinner.dev/)
- **Unreal (DATA, YSPL):** "pre-release, requires Unreal Engine 5.7 or later"; a single release, v3.1a1 (1 Mar 2026); 54 stars — [GitHub](https://github.com/YarnSpinnerTool/YarnSpinner-UnrealEngine); [yarnspinner.dev](https://www.yarnspinner.dev/)
- **VENDOR, roadmap.** The Jun 2026 update: Godot GDScript "took big steps towards beta" — [Monthly Jun '26](https://www.yarnspinner.dev/blog/monthly_jun_26)
- **Web:** a browser playground exists. I found no official web/JS runtime product.

**8. Growth signals (DATA)**
- **GitHub:**
  - Core [YarnSpinner](https://github.com/YarnSpinnerTool/YarnSpinner): 2,903 stars, 237 forks; last push 23 Dec 2026; 3 releases in 2026 (v3.2.0 Mar, v3.2.1 May, v3.3.0 17 Nov).
  - [YarnSpinner-Rust](https://github.com/YarnSpinnerTool/YarnSpinner-Rust): 301 stars.
- **Traffic (Similarweb, Nov 2026):** yarnspinner.dev about 44.7K visits; 57.08% organic search; US 34%, Canada 22%. The sign of the "85.25%" monthly change wasn't shown — [Similarweb](https://www.similarweb.com/website/yarnspinner.dev/). Estimates at this scale are low-confidence.
- **Funding:** none found.

**9. Monetisation**
- **Revenue streams:**
  - paid "+" bundles per engine;
  - paid UI add-ons (Speech Bubbles, Dialogue Wheel);
  - bundles with third-party assets (Text Animator, 28 Oct 2026);
  - seasonal sales of 20–50%;
  - consulting (Mates' Rates; "Hire Us").
  - Sources: [itch.io](https://yarnspinner.itch.io/); [blog](https://www.yarnspinner.dev/blog/); [Mates' Rates](https://www.yarnspinner.dev/mates-rates/)
- **VENDOR, 2024 framing.** "Yarn Spinner will always be free and open source"; buying is a way to "support the project and get some extra features and support in return" — [hey.paris, 30 Mar 2024, OLD >24 months](https://hey.paris/posts/yspl/)
- **Free-tier limits:** none on usage. Under the YSPL, attribution is required for the new integrations — [LICENSE](https://github.com/YarnSpinnerTool/YarnSpinner-Godot-GDScript/blob/main/LICENSE.md)

**10. AI assistants and roundups**
- **AI assistants:** not tested.
- **Arcweave's own roundup** "Top 10 tools for narrative design" (8 Jul 2024, OLD >24 months) describes Yarn Spinner as "a free, open-source dialogue system for Unity", which is outdated — [Arcweave blog](https://blog.arcweave.com/top-10-tools-for-narrative-design)
- **iTechGuides "Best Game Narrative Design Software in 2026"** (updated 14 Nov 2026) ranks Yarn Spinner #21 of 25 (6.3): "Teams authoring dialogue across three engines" — [iTechGuides](https://www.itechguides.com/best/game-narrative-design-software/). It's a low-quality list (its #19 is a Minecraft resource pack).

### Inferences
- **What works for them on social:** humour, a personal voice and values (the anti-AI stance, indie solidarity, mourning BioWare) get 2–6× the engagement of release posts. A solo developer can copy this tone at no cost.
- **What they invest in:** daily Bluesky activity, mostly replies (178 of 306 posts), points to effort spent on conversation, not broadcasting.
- **Where they don't invest:** Mastodon has been dormant since Jul 2026 and YouTube is minimal (11 videos). Bluesky plus Discord is where the effort goes.
- **The YSPL matters directly to Dialogue Forge:** a dialogue editor is explicitly a "Competing Product", so Dialogue Forge can't reuse Yarn Spinner's GDScript or Unreal code. MIT core code is still reusable under MIT terms.
- **An opening while Godot GDScript and Unreal are alpha:** the first-class runtimes are still maturing, and the GDScript one is paid "+" (the free path needs a GitHub install). A free, polished Godot addon from another tool would compete where Yarn Spinner is still in alpha.

### Gaps
- No Reddit sentiment (blocked).
- No Unity Asset Store star score or review text (not rendered).
- No X or LinkedIn follower counts (login).
- No revenue figures.
- Exact YSPL effective date not found (first seen on HN 20 Jul 2026).
- TikTok and Instagram presence not found.

## Arcweave teardown (template items 1–10)

### Takeaway
Arcweave is the closest analogue to Dialogue Forge. It's a VC-backed (seed of about $850K, Dec 2023) browser-based collaborative narrative platform. It markets mostly through owned content:
- a blog with about 4 posts a month;
- webinars run on Discord;
- its own annual game jam (Arcjam, about 105–119 entries);
- education partnerships;
- an AI and MCP angle.

Its social reach is much smaller than Yarn Spinner's: 345 Bluesky followers, about 1.1K Discord members, 950 YouTube subscribers, and recent videos with tens to low hundreds of views. Its free tier caps you at 3 projects, 200 items each, and **no commercial use**.

### Cited Findings

**1. Positioning, audience, pricing, licence, company**
- **VENDOR, positioning.** Homepage: "Build interactive stories at the speed of thought"; "The collaborative platform to design, playtest, and ship your games, training scenarios, and branching narratives". Footer: "The narrative design platform for game creators" — [arcweave.com](https://arcweave.com/)
- **VENDOR, usage claims.** "41,000+ creators", "61M+ words written". Logos include EA, Netflix, Mojang Studios, Boston University and Futuregames — [arcweave.com](https://arcweave.com/). In the Dec 2023 seed announcement the claim was "15,000+ game developers" — [GamesBeat via search](https://gamesbeat.com/arcweave-raises-850k-to-build-ai-powered-game-creation-tools). These figures aren't audited.
- **Pricing (DATA, live page checked 24 Dec 2026), from [arcweave.com/pricing](https://arcweave.com/pricing):**

  | Tier | Price | Limits and features |
  |---|---|---|
  | Basic | $0, "Free forever" | 3 projects; 200 items per project; unlimited members and guests; 5 MB file limit; 50 MB storage per project; 25 AI credits/month; JSON, CSV and Unity/Unreal/Godot engine exports included. Not included: PDF/Markdown/XLSX, backup/import, project history, localisation, REST API, MCP server, **commercial use** |
  | Pro | $15 per member/month yearly; $18 monthly | Unlimited items and projects; 1 GB per project; 100 AI credits per member; commercial use; PDF/MD/XLSX |
  | Team ("Popular") | $25 per member/month yearly; $30 monthly | Adds localisation, REST API, MCP server, project history, custom roles; 10 GB per project; 300 AI credits |
  | Enterprise | Custom, yearly only | SSO, LMS (SCORM/xAPI) |

  - **Discounts:** yearly billing saves 20%. Education pricing is custom ("Special education discounts"). No trial, and no indie discount.
  - **Compared with earlier research:** 3 projects / 200 items, Pro $15 / $18 and Team $25 are all confirmed. The Team monthly price ($30) and the no-commercial-use rule on Basic are new details.
- **Licence:** a proprietary SaaS. The engine plugins are MIT — [GitHub arcweave](https://github.com/arcweave)
- **Company and funding.** © 2026 Arcweave, Inc. — [arcweave.com](https://arcweave.com/)
  - Seed round of "over $850,000", led by Galaxy Interactive with Genesis Ventures, Dec 2023 (OLD >24 months). Stated use: the platform and an LLM-powered assistant — [GamesBeat](https://gamesbeat.com/arcweave-raises-850k-to-build-ai-powered-game-creation-tools); [CB Insights](https://www.cbinsights.com/company/arcweave); [Arcweave blog](https://blog.arcweave.com/seed-funding)
  - Headquarters: aggregators disagree (Athens vs Tallinn), per a search summary. Unresolved.
  - No later round found.

**2. Channels (DATA, 90-day window)**
- **Bluesky:** [@arcweave.com](https://bsky.app/profile/arcweave.com) has 345 followers and 685 posts (created Nov 2024). In the last 90 days: 27 own posts, 10 of them replies (17 top-level, about 1.3 a week); 0 reposts. A dormant duplicate, @arcweave.bsky.social, has 2 followers and 0 posts.
- **Discord:** [Arcweave server](https://discord.gg/atVXxAK) has about 1,131 members and about 173 online.
- **YouTube:** [@arcweave_official](https://www.youtube.com/@arcweave_official) has 950 subscribers and 142 videos.
  - About 10–12 videos in the last 90 days (counted from relative dates): webinars 3–5, Unity shorts, Arcjam promos and the Arcjam 2026 awards.
  - Views per video: 12–229.
  - The homepage still links to a dead handle, @arcweave6449, which returns 404 — [arcweave.com](https://arcweave.com/)
- **X:** [@arcweave](https://x.com/arcweave); **LinkedIn:** [arcweave](https://www.linkedin.com/company/arcweave). No counts without login.
- **Blog:** 12 posts between 25 Sep and 24 Dec 2026 (page 1 of 7) — [blog.arcweave.com](https://blog.arcweave.com/)
  - REST API (24 Sep);
  - a webinar (1 Oct);
  - "single source of truth" (5 Oct);
  - "Design doc vs. Arcweave: when AI builds your game…" (14 Oct);
  - Futuregames course partnership (20 Oct);
  - 5 Arcjam posts (26 Oct – 19 Nov);
  - Visual Novel template CSS (19 Nov);
  - Design Assistant (27 Nov);
  - the ACSI Labs case study, "saved 50 hours" (1 Dec).

**3. Top-engagement content (DATA)**
- **Best Bluesky post in 90 days:** "We built a test game twice with AI… Only the Arcweave version worked on the first try…" got 11 likes and 3 reposts (21 Oct 2026) — [Bluesky](https://bsky.app/profile/arcweave.com/post/3myf7umy7a22t). Feature posts get 3–9 likes (start points per board: 9; audio controls: 7).
- **Arcjam (its own jam, DATA):**
  - 2026: 105 entries and 1,299 ratings (20–23 Nov 2026) — [itch.io](https://itch.io/jam/game-writing-sig-arcjam-2026)
  - 2025, with the IGDA Game Writing SIG: 119 entries and 1,383 ratings — [itch.io](https://itch.io/jam/game-writing-sig-arcjam-2025). The retrospective calls it "the biggest arcjam to date", with 120 creators — [Arcweave blog](https://blog.arcweave.com/game-writing-sig-arcjam-2025-retrospective)
  - 2024 "Card Game Challenge": 10 entries — [itch.io](https://itch.io/jam/arcjam-2024-card-game-challenge/entries)
  - Since 14 Nov 2026, Arcweave is "now sole organizer" — [blog](https://blog.arcweave.com/)
- **YouTube all-time top (OLD >24 months):**
  - "Arcweave Basic Tutorial Series – Episode 01: Overview": 11,278 views (about 5 years) — [YouTube](https://www.youtube.com/watch?v=Dfm6dKQH3I0)
  - Godot 4 plugin E01: 1.4K (about 2 years) — [YouTube](https://www.youtube.com/watch?v=SGrg3DAHiRA)
  - "Huge Discord Nitro Giveaway": 1K (about 2 years) — [YouTube](https://www.youtube.com/watch?v=4ODuUpj5Iy8)
- **Recent webinars (2026, DATA):** 42–184 views each — [YouTube](https://www.youtube.com/@arcweave_official/videos)
- **Case studies:** the ACSI Labs prototype, a mining simulation prototyped before Unity, not a shipped game — [blog](https://blog.arcweave.com/)
- **Showcase (VENDOR):** Exographer, Galacticare, Love Accused, The Fading City and others — [arcweave.com](https://arcweave.com/). None is as well known as Night in the Woods or Disco Elysium.

**4. Docs, tutorials, community**
- **Discord:** about 1,131 members. Webinars run "live on Discord… Free to attend, no registration" — [Bluesky](https://bsky.app/profile/arcweave.com/post/3mwnx4rsqqc2e)
- **Education:** custom pricing; "Futuregames partners with Arcweave for new video game narrative design course" (20 Oct 2026) — [blog](https://blog.arcweave.com/). University logos appear on the homepage — [arcweave.com](https://arcweave.com/)
- **Jams:** Arcjam, yearly (see above).

**5. Launches and listings (DATA)**
- **HN:** "Arcweave – Fast and visual game and narrative design in the browser", 22 Apr 2019, 4 points (OLD) — [HN](https://news.ycombinator.com/item?id=19717826). Nothing since. HN search is swamped by "Arweave", a different product.
- **Godot Asset Library:** the official plugin is listed (v2.2.0, Godot 4.1, modified 2 Feb 2026), behind GitHub's v3.2.0 — [Asset Library](https://godotengine.org/asset-library/asset/1912)
- **G2:** 2 reviews, average 3.8/5, "not enough reviews… to provide buying insight" (from a search summary) — [G2](https://www.g2.com/products/arcweave/reviews)
- **Capterra:** the page returned 403 — [Capterra](https://www.capterra.com/p/189507/Arcweave/)
- **Not found:** Product Hunt, a Unity Asset Store listing and a Fab listing.

**6. Praise and complaints (EXPERT OPINION, thin)**
- **Praise in vendor testimonials (VENDOR, selected by Arcweave):** "super intuitive to use with a very clean layout"; "cut our narrative implementation time in half" — [arcweave.com](https://arcweave.com/)
- **G2 reviewer, via search summary (not read in full):** costs "sometimes goes higher if there are many concurrent users"; "reporting integration is not supported for third party tools" — [G2](https://www.g2.com/products/arcweave/reviews)
- **GitHub:** the plugin repos are active (67 Unreal, 46 Unity and 11 Godot issues/PRs since 2025), but they're mostly maintainer PRs with 0–5 comments, so there's little public friction to see — [Unreal plugin](https://github.com/arcweave/arcweave-unreal-plugin); [Unity plugin](https://github.com/arcweave/arcweave-unity-plugin)
- **Reddit:** blocked, so not available. Overall sample: fewer than 5 independent user voices found. Low confidence.

**7. Engine integration (DATA)**
- **Unity:** v4.0.1 (27 Nov 2026); 4 releases in 2026; 6 stars; 5 open issues — [GitHub](https://github.com/arcweave/arcweave-unity-plugin)
- **Godot:** v3.2.0 (27 Nov 2026); 4 in 2026; 17 stars — [GitHub](https://github.com/arcweave/arcweave-godot-plugin)
- **Unreal:** v3.0.0 (27 Nov 2026); 4 in 2026; 8 stars; 12 open issues — [GitHub](https://github.com/arcweave/arcweave-unreal-plugin)
- All three plugins are MIT.
- **Live sync (VENDOR):** "pull real-time story updates from inside Unity, using Arcweave's REST API" — [Bluesky, 19 Oct 2026](https://bsky.app/profile/arcweave.com/post/3myahu2z54f2w). The REST API and MCP server are on the Team tier only — [pricing](https://arcweave.com/pricing)

**8. Growth signals**
- **Traffic (Similarweb, Nov 2026, DATA):** about 29.4K visits, +31.7% month on month; global rank fell from 377,304 to 515,518 over 3 months; direct 46.73%.
  - Top countries: Philippines 32.9%, then the US 11.6%.
  - Social traffic is mostly from Reddit, Instagram and YouTube.
  - Source: [Similarweb](https://www.similarweb.com/website/arcweave.com/). This may exclude in-app usage if the app runs on a subdomain (not checked).
- **Release cadence:** synchronised plugin releases (all three on 27 Nov 2026) point to a coordinated "engine integration" push in Q4 2026 — [GitHub](https://github.com/arcweave)
- **Funding:** seed only (Dec 2023).

**9. Monetisation**
- **Model:** per-seat SaaS. The upsell levers are item and project caps, commercial use, exports (PDF/MD/XLSX), storage, AI credits, and API/MCP/localisation on Team — [pricing](https://arcweave.com/pricing)
- **AI as a paid differentiator:** credits scale by tier (25 / 100 / 300 / custom). There's a "Design Assistant" (webinar 5, Nov 2026; blog 27 Nov 2026) — [YouTube](https://www.youtube.com/watch?v=t1jyvQ4Zu5U); [blog](https://blog.arcweave.com/)

**10. AI assistants and roundups**
- **AI assistants:** not tested.
- **Arcweave's own listicle** "Top 10 tools for narrative design" (8 Jul 2024, OLD >24 months; author Manos Kalaitzoglou) ranks Arcweave #1, "a powerful next-gen platform for interactive experiences" — [Arcweave blog](https://blog.arcweave.com/top-10-tools-for-narrative-design). There are also "Top 10 tools for worldbuilding" and "Top 5 collaborative writing software… 2025" — [blog](https://blog.arcweave.com/top-10-tools-for-worldbuilding); [blog](https://blog.arcweave.com/top-5-tools-for-real-time-collaborative-writing)
- **Correction to earlier research:** I found no listicle among the 12 posts of the last 90 days. The SEO-listicle tactic seems to have tapered off, and content has moved to product, AI and jam posts.
- **iTechGuides 2026** ranks Arcweave #9 (7.8): "Teams building branching game narratives", "paid from $15/user/mo" — [iTechGuides](https://www.itechguides.com/best/game-narrative-design-software/)

### Inferences
- **Owned events, not social:** Arcweave's marketing leans on content and events it controls (jam, webinars, edu partnerships, case studies). These give moderate absolute numbers (about 100 jam entries) but weak social engagement (single-digit likes). The jam is its most measurable community-growth asset.
- **The free-tier wedge:** "no commercial use" on Basic, plus the 200-item cap, is a pain point Dialogue Forge can contrast against (free, no account, commercial use OK). Whether users actually complain about it couldn't be verified (no Reddit).
- **The AI/MCP story divides the market:** Arcweave is betting on AI-assisted pipelines, and Yarn Spinner on an explicit anti-AI identity. Both stances get attention.
- **Thin pickup of the plugins:** single-digit GitHub stars on the engine plugins suggest developers don't discover Arcweave through GitHub. A solo tool with good GitHub hygiene could out-signal it there.

### Gaps
- No Reddit sentiment.
- Capterra blocked.
- G2 reviews read only via snippet.
- No X or LinkedIn counts.
- No revenue or paying-user numbers.
- HQ location conflict unresolved.
- Product Hunt history not found.
- Couldn't tell whether Similarweb counts the app domain.

## articy:draft X teardown (template items 1–10)

### Takeaway
articy:draft X is the incumbent desktop "professional" tool (Windows and macOS) from a German company. Its strongest marketing asset is its association with prestige games (Disco Elysium on the homepage). It runs a cheap single-user subscription (€6.99/month) with a 700-objects-per-project free version.

Its team pricing is expensive and budget-tiered: 0.4% of project budget for productions of €10M or more. Its legacy Steam listings carry persistent anger about the move to subscriptions, lost upgrade paths, Unity integration problems and a closed forum.

Its social reach is weakest (79 Bluesky followers, a 625-member *unofficial* Discord). YouTube is its one strong channel: 4.14K subscribers and two videos over 160K views.

### Cited Findings

**1. Positioning, audience, pricing, licence, company**
- **VENDOR, positioning.** "Creativity Unleashed"; "Narrative design for interactive projects"; "visual database to manage all your storylines, characters, and variables in one single source of truth"; "the professional narrative design tool…" — [articy.com](https://www.articy.com/en/)
- **VENDOR, claims and logos.** Used by "more than 24.000" people in "120 countries". Logos and games: Disco Elysium (ZA/UM), Orwell, Gardenscapes (Playrix), SpellForce 3 (THQ Nordic), Saint Kotar — [articy.com](https://www.articy.com/en/)
- **Single-user pricing (DATA, live page 24 Dec 2026).** Free: "700 objects per project", "Unlimited projects", "Use forever". Monthly €6.99; annual €69.99 (decimals confirmed from the page markup) — [articy single-user](https://www.articy.com/shop/pricing/single-user/)
  - Conflict: a search-engine summary claimed €79.80/month and €799.99/year (incl. 19% VAT). This isn't on the live page. I trust the live page.
- **Team bundles (DATA, excl. VAT), from [team bundles](https://www.articy.com/shop/pricing/team-bundles/):**

  | Bundle | Seats | Price |
  |---|---|---|
  | Basic | 2 users | €56/month (shown beside €90.00) |
  | Professional | 3 users + 2 viewers | €68/month (beside €143.00) |
  | Premium | 4 users + 5 viewers + API | €113/month (beside €245.00) |
  | Enterprise | Unlimited users | "0.4% of budget per project", required for productions with a budget of €10M or more |

  - Basic, Professional and Premium are for project budgets under €10M.
  - Other terms: a 14-day multi-user trial; "limited to one purchase per customer"; cancel "minimum 5 business days prior to automatic renewal".
- **Free version (VENDOR):** "Same features as the pros", "commercial rights included", "all exports". Going over 700 objects locks that project. Registration (name and email form) is required to get a key — [articy free](https://www.articy.com/en/articydraft/free/)
- **No perpetual licence for X; owners of a perpetual articy:draft 3 licence can't upgrade (VENDOR, FAQ via search snippet)** — [articy FAQ](https://www.articy.com/en/support/frequently-asked-questions/)
- **Education (VENDOR, FAQ via search snippet):** "special rate for educational institutes… contact sales"; no free student licence found — [articy FAQ](https://www.articy.com/en/frequently-asked-questions/)
- **Company:** Articy Software GmbH & Co. KG, Germany — [articy.com](https://www.articy.com/en/). No funding announcements found.

**2. Channels (DATA, 90-day window)**
- **Bluesky:** [@articydraft.bsky.social](https://bsky.app/profile/articydraft.bsky.social) has 79 followers and 217 posts (created Dec 2024). 26 posts in the last 90 days, 0 replies, plus 3 reposts.
- **YouTube:** [@Articy](https://www.youtube.com/@Articy) has 4.14K subscribers and 123 videos. About 7 uploads in the last 90 days (Quick Tips and the Unreal tutorial series), at 32–151 views each.
- **Discord:** "[Unofficial Articy Draft Community](https://discord.gg/38qTWKsTTW)" has about 625 members and about 129 online. The community page calls it "initiated by passionate articy:draft users… You'll find our team members in there too!" — [articy community](https://www.articy.com/en/community/)
- **Reddit:** [r/articydraft](https://www.reddit.com/r/articydraft) is the official recommended venue; subscriber count unavailable (blocked) — [articy community](https://www.articy.com/en/community/)
- **X** ([@ArticyDraft](https://x.com/ArticyDraft)), **Facebook** and **LinkedIn:** linked; counts need a login.
- **Blog/news:** 8 posts in the window — [articy blog](https://www.articy.com/en/blog/)
  - 7 are the Unreal tutorial lessons, all on 24 Nov 2026;
  - 1 is the "What's new in articy:draft X 4.4.0" release post (28 Oct 2026).

**3. Top-engagement content (DATA)**
- **"articy:draft X – Now on Mac!":** 234,142 views (about 1 year) — [YouTube](https://www.youtube.com/watch?v=o0hdUIofpLs). By comparison, its teaser has 379 views and its Mac basics video 2K, so this video's reach is an outlier; why wasn't checked.
- **"articy:draft X trailer":** 163,388 views (about 3 years, OLD) — [YouTube](https://www.youtube.com/watch?v=FPMcEGvdICA)
- **Third-party coverage, OLD:** "Articy:Draft Is AWESOME… And Free!*" by Gamefromscratch, 39,349 views (about 4 years) — [YouTube](https://www.youtube.com/watch?v=nqYMdGlQviU). The free version's launch earned influencer coverage.
- **Feature explainer:** "articy:draft X Localization – Feature overview", 18,338 views (about 2 years, OLD) — [YouTube](https://www.youtube.com/watch?v=ZI172h17HVo)
- **Best Bluesky post in 90 days:** an AdventureX event thank-you, 13 likes (9 Nov 2026) — [Bluesky](https://bsky.app/profile/articydraft.bsky.social/post/3mzuzuyfrr62c). Other posts get 1–4 likes.
- **Organic word of mouth tied to Disco Elysium (HN, Jan 2025):** "If someone wonder why conversation graphs look this way in Disco Elysium is because it's build using middleware called Articy:draft" — [HN comment](https://news.ycombinator.com/item?id=42680868)

**4. Docs, tutorials, community**
- **Tutorials:** "articy:draft X Basics – Series overview" has 10K views; the Basics episodes run 1.3K–5.1K (about 2 years, OLD). The 2026 Unity tutorial series has 386 views and the Unreal series 98 — [YouTube](https://www.youtube.com/@Articy/videos)
- **Forum:** a Steam reviewer (23 Aug 2025) says "They closed the forum and basically deleted years of usefull info" — [Steam review](https://steamcommunity.com/app/570090/reviews/?browsefilter=toprated). This fits the community page, which lists only Reddit and the unofficial Discord — [articy community](https://www.articy.com/en/community/). Formal closure isn't confirmed by a vendor source.
- **Events (sponsorship and attendance):** AdventureX (Nov 2026), Choose Wisely Festival (from 7 Dec 2026, "We're pro…[ud sponsor]"), InErGa 2026 Leipzig — [Bluesky](https://bsky.app/profile/articydraft.bsky.social). No own jam found.

**5. Launches and listings (DATA)**
- **Steam:** every articy listing is "no longer available on the Steam store":
  - articy:draft (app 230780): 90 reviews, 87% positive, "Very Positive" — [Steam](https://store.steampowered.com/app/230780/)
  - articy:draft 3 (app 570090, released 16 Feb 2017): 121 reviews, 81% positive — [Steam](https://store.steampowered.com/app/570090/)
  - articy:draft 3 Flex, the subscription edition (app 388600), is also delisted — [Steam via search](https://store.steampowered.com/app/388600/)
  - I found no Steam listing for articy:draft X, which is sold direct.
- **Unity Asset Store:** the articy:draft X Importer is free, v1.3.1 (6 Mar 2026), with "not enough ratings" and 41 favourites (per a search snippet) — [Asset Store](https://assetstore.unity.com/packages/tools/integration/articy-draft-x-importer-269542)
- **Fab:** the articy:draft X Importer for Unreal is listed free. No rating found — [Fab](https://www.fab.com/listings/e9edb068-c115-4fb0-a7f3-d17460b5dd28)
- **HN:** 0 stories. 2 comments match "articy:draft" (Jan 2025) — [HN Algolia](https://hn.algolia.com/?q=%22articy%3Adraft%22)

**6. Praise and complaints (EXPERT OPINION)**
- **Sample:** 10 top-rated Steam reviews of articy:draft 3, dated 2017–2025. Most are OLD (>24 months), but 3 are from 2025. They're about the predecessor, not X — [Steam reviews](https://steamcommunity.com/app/570090/reviews/?browsefilter=toprated)
- **Overall split:** 2 recommended, 8 not recommended.
- **Price, subscription and upgrade path (6 of 10):**
  - "they cut off updates to older versions and any possible upgrade paths" (2017; 107 helpful)
  - "the Devs are going subscription model" (Jul 2025)
  - "I bought 3 versions and now i have to subscribe…" (Aug 2024)
- **Obsolescence and support (3 of 10):** "Articy Draft 3 is obsolete, broken, and intentionally unsupported." (Apr 2025); the forum closure (Aug 2025).
- **Engine integration (2 of 10):** Unity integration criticised as closed-source and failing on IL2CPP/Android or Addressables.
- **Usability (2 of 10):** fixed font sizing; a clunky text editor.
- **Praise (2 of 10):** "one of the best programs for writers, designers and developers" (2017; 126 helpful). People value its organisation, templates and exports.
- **Vendor responses:** the articy:draft 3 importers have ended active development. The Unity one supports up to Unity 6000.0, with "no update releases for version 6000.1 or newer" (via search snippet) — [articy announcement](https://www.articy.com/en/articydraft-3-importers-announcement/)
- **Recent X-specific user reviews:** not found (no Steam listing; Reddit blocked).

**7. Engine integration**
- **Unreal (DATA):**
  - [ArticyXImporterForUnreal](https://github.com/ArticySoftware/ArticyXImporterForUnreal): v1.7.0 (18 Dec 2026); 4 releases in 2026; 14 stars; 20 forks.
  - Legacy [Articy3ImporterForUnreal](https://github.com/ArticySoftware/Articy3ImporterForUnreal): 102 stars; last release 2022.
  - Dec 2026 update: "new Database View, staged import progress…" — [Bluesky](https://bsky.app/profile/articydraft.bsky.social/post/3n56pa5rdax2q)
- **Unity:** a free importer on the Asset Store (see above). The X Unity importer isn't public on GitHub (only Unreal repos are in the org) — [GitHub ArticySoftware](https://github.com/ArticySoftware)
- **Godot:** no official integration. Godot isn't mentioned on the homepage, which lists "ready-made integrations" for Unity and Unreal plus an API and "flexible exports" — [articy.com](https://www.articy.com/en/)
- **Web:** none found.
- **Extensibility:** the MDK for custom plugins (v2.4.0, Jun 2026) — [articy blog](https://www.articy.com/en/blog/)

**8. Growth signals (DATA)**
- **Traffic (Similarweb, Nov 2026):** about 27.7K visits, +13.35% month on month; rank slipped from 867,916 to 956,407; organic search 47.13%; Germany 30.4%, US 23.4% — [Similarweb](https://www.similarweb.com/website/articy.com/)
- **Releases:** v4.4.0 (28 Oct 2026) — [articy blog](https://www.articy.com/en/blog/)
- **Showcase:** 12 projects, e.g. Harold Halibut, Tavern Talk, Broken Roads, Amerzone. Disco Elysium is on the homepage but not on the showcase page — [showcases](https://www.articy.com/en/showcases/)

**9. Monetisation**
- **Free tier:** the free version is full-featured and allows commercial use. The only gate is volume (700 objects per project), and upgrading is "simple and seamless" — [articy free](https://www.articy.com/en/articydraft/free/)
- **Paid tiers:** collaboration (multi-user, server/SVN hosting, viewers, API) is gated to team bundles, and big studios pay a share of the budget — [team bundles](https://www.articy.com/shop/pricing/team-bundles/)

**10. AI assistants and roundups**
- **AI assistants:** not tested.
- **AI features:** none mentioned on the homepage — [articy.com](https://www.articy.com/en/)
- **Arcweave's listicle (OLD)** calls articy:draft "a comprehensive game development tool… subscription model" — [Arcweave blog](https://blog.arcweave.com/top-10-tools-for-narrative-design)
- **iTechGuides 2026** ranks it #8 (7.9): "Studios managing complex narrative assets" — [iTechGuides](https://www.itechguides.com/best/game-narrative-design-software/)

### Inferences
- **Famous games and paid video:** articy's marketing spend goes on prestige association and paid video reach (the Mac launch). Social and community are under-invested: an unofficial Discord, 79 Bluesky followers, and a forum that users say was closed.
- **A durable anti-articy narrative:** the "subscription + abandoned old version" story persists in public reviews. A permanently free, no-account, open-format tool is the direct emotional counter-position.
- **The budget-percentage Enterprise pricing:** 0.4% of a €10M budget is €40K or more per project. It signals a pivot to AAA. Indies are served only by the €6.99 single-user tier.

### Gaps
- No articy:draft X-specific user reviews (no Steam listing, Reddit blocked, G2/Capterra not checked for articy).
- No Unity Asset Store or Fab ratings rendered.
- Single-user VAT treatment unclear.
- Forum closure not confirmed by articy.
- No funding or revenue data.

## What do they spend marketing effort on, and what visibly works (numbers)?

### Takeaway
- **Yarn Spinner** spends effort on daily, conversational Bluesky presence, a values-driven identity and a big game showcase. It gets the highest measurable engagement: 100–800 likes per hit post, 114 HN points.
- **Arcweave** spends on owned content and events (blog about 4 posts a month, Discord webinars, Arcjam, edu partnerships, AI messaging). It gets about 100 jam entries but single-digit social likes.
- **articy** spends on prestige titles, paid-looking YouTube reach, conferences and tutorials, with minimal social engagement.

### Cited Findings
- **Bluesky reach and 90-day activity (DATA, public API, 24 Dec 2026):**

  | Account | Followers | Own posts in 90 days | Best post (likes) | Source |
  |---|---|---|---|---|
  | Yarn Spinner | 2,978 | 306 | 803 | [bsky](https://bsky.app/profile/yarnspinner.dev) |
  | Arcweave | 345 | 27 | 11 | [bsky](https://bsky.app/profile/arcweave.com) |
  | articy | 79 | 26 | 13 | [bsky](https://bsky.app/profile/articydraft.bsky.social) |

- **Discord size (DATA):** Yarn Spinner about 2,987; Arcweave about 1,131; articy (unofficial) about 625 — [YS](https://discord.com/invite/yarnspinner); [Arcweave](https://discord.gg/atVXxAK); [articy](https://discord.gg/38qTWKsTTW)
- **YouTube subscribers (DATA):** articy 4.14K; Arcweave 950; Yarn Spinner 581 — [articy](https://www.youtube.com/@Articy); [Arcweave](https://www.youtube.com/@arcweave_official); [YS](https://www.youtube.com/@YarnSpinnerTool)
- **What works, Yarn Spinner:** a humour post (803 likes), a community or business offer (Mates' Rates, 267), an industry-solidarity post (215), launches (135–150), showcase updates (110) — [Bluesky links above](https://bsky.app/profile/yarnspinner.dev). The values blog post on HN got 114 points and 80 comments — [HN](https://news.ycombinator.com/item?id=46609279)
- **What works, Arcweave:** its own jam (105 entries / 1,299 ratings in 2026; 119 / 1,383 in 2025) — [itch 2026](https://itch.io/jam/game-writing-sig-arcjam-2026); [itch 2025](https://itch.io/jam/game-writing-sig-arcjam-2025). The AI-comparison post was its best Bluesky post at 11 likes — [Bluesky](https://bsky.app/profile/arcweave.com/post/3myf7umy7a22t)
- **What works, articy:** launch and trailer videos (234K and 163K views); a third-party influencer review (39K, OLD) — [YouTube](https://www.youtube.com/watch?v=o0hdUIofpLs); [YouTube](https://www.youtube.com/watch?v=nqYMdGlQviU)
- **Search-led traffic (DATA, Similarweb Nov 2026):**

  | Site | Visits | Main source | Source |
  |---|---|---|---|
  | yarnspinner.dev | 44.7K | 57% organic | [SW](https://www.similarweb.com/website/yarnspinner.dev/) |
  | arcweave.com | 29.4K | 47% direct | [SW](https://www.similarweb.com/website/arcweave.com/) |
  | articy.com | 27.7K | 47% organic | [SW](https://www.similarweb.com/website/articy.com/) |

### Inferences
- **Engagement follows identity, not volume:** Arcweave posts about as often as articy and gets similar single-digit engagement. Yarn Spinner's community-first tone gets 20–70× more likes per top post.
- **Games are the strongest proof for all three:** Yarn Spinner and articy both lean on famous shipped games. Arcweave lacks a breakout title and uses logos (EA, Netflix) and jams instead.

### Gaps
- X, LinkedIn, TikTok and Instagram metrics not visible.
- No ad-spend data (the articy paid-views inference is unverified).
- Similarweb is low-confidence below about 50K visits.

## What are users' top complaints about price, free-tier limits, accounts, learning curve, engine integration and collaboration?

### Takeaway
The best-documented complaints are about articy: subscriptions, abandoned old versions, Unity integration bugs and a closed forum, in 8 of 10 top-rated Steam reviews, mostly about articy:draft 3. Arcweave's limits (200 items, 3 projects, no commercial use on free, per-seat cost) are clear from its pricing page, but there are few public user voices (G2 n=2). For Yarn Spinner, the visible friction is Godot and Unreal maturity and GDScript access. Reddit, the main venue for such complaints, was inaccessible.

### Cited Findings
- **articy, price and subscription (6 of 10 reviews):** quotes as above — [Steam reviews](https://steamcommunity.com/app/570090/reviews/?browsefilter=toprated)
- **articy, engine integration (2 of 10)** and **support/forum (2 of 10)** — [Steam reviews](https://steamcommunity.com/app/570090/reviews/?browsefilter=toprated)
- **articy, accounts:** the free version needs a registration form and an emailed key — [articy free](https://www.articy.com/en/articydraft/free/)
- **articy, collaboration:** gated to team bundles from €56/month for 2 users; no free multi-user — [team bundles](https://www.articy.com/shop/pricing/team-bundles/)
- **Arcweave, free-tier limits (DATA, VENDOR page):** 3 projects; 200 items; 50 MB per project; no commercial use; no backup/import; no project history — [pricing](https://arcweave.com/pricing)
- **Arcweave, cost at scale:** a G2 reviewer says costs "sometimes goes higher if there are many concurrent users" (n=2 reviews; via search summary) — [G2](https://www.g2.com/products/arcweave/reviews)
- **Arcweave, accounts:** it's a cloud SaaS. An account is needed to use the editor (inferred from the "Get started" sign-up flow on the pricing page; I didn't sign up to verify) — [pricing](https://arcweave.com/pricing)
- **Yarn Spinner, engine integration:** GDScript-only users wanted features "without having to write C#" (35 comments) — [GitHub #85](https://github.com/YarnSpinnerTool/YarnSpinner-Godot/issues/85). Unreal is "pre-release" — [yarnspinner.dev](https://www.yarnspinner.dev/). Unity IL2CPP builds failed on 3.2.7 and earlier (fixed Aug 2026) — [help](https://www.yarnspinner.dev/help/)
- **Yarn Spinner, learning curve:** I found no direct user complaints. It's a script-first tool (a writing language plus a VS Code graph view), not a visual node editor — [yarnspinner.dev](https://www.yarnspinner.dev/)

### Inferences
- **Recurring pain points across tools:**
  1. paying or subscribing for something that used to be bought, or that ought to be free;
  2. integration breaking on new engine versions or IL2CPP;
  3. lock-in when a vendor ends a version or a community space;
  4. free tiers that block commercial use or cap size.
- **Dialogue Forge's current pitch** (free, no account, plain JSON, any engine) speaks to points 1, 3 and 4. Point 2 becomes Dialogue Forge's own risk once it ships its own Godot, Unity and React runtimes.

### Gaps
- No Reddit, Discord or forum threads were readable (blocked, or behind joining).
- No recent articy:draft X-specific reviews.
- Arcweave sentiment sample under 5 voices.
- No learning-curve complaints found for any tool.

## Which tactics are replicable by a solo developer with no budget?

### Takeaway
The tactics with the best measured return are free: a personal, opinionated Bluesky voice with lots of replies, a values or "why we…" blog post submitted to HN, a public showcase of games that use the tool, a small themed game jam on itch.io, and short engine-specific "get started" videos. Paid video promotion, conference sponsorships, edu sales and per-seat SaaS tiers are not replicable.

### Cited Findings
- **Bluesky conversation:** most of Yarn Spinner's 90-day posts are replies (178 of 306), and its humour post got 803 likes — [Bluesky](https://bsky.app/profile/yarnspinner.dev/post/3n52splzkgs2e)
- **Values post on HN:** 114 points and 80 comments — [HN](https://news.ycombinator.com/item?id=46609279)
- **Showcase pages:** a showcase update got 110 likes, and the page has about 90 games — [Bluesky](https://bsky.app/profile/yarnspinner.dev/post/3mxvfozv4nc2e); [yarnspinner.dev](https://www.yarnspinner.dev/)
- **A themed itch.io jam with a partner community:** 105–119 entries per edition. The IGDA Game Writing SIG co-hosted 2025 — [itch.io](https://itch.io/jam/game-writing-sig-arcjam-2025)
- **"Get started" video per engine:** Yarn Spinner's Unity getting-started video is its top video at 13K; the Godot one got 1K in its first month — [YouTube](https://www.youtube.com/watch?v=OoVBRmeUYMA); [YouTube](https://www.youtube.com/watch?v=upISAkPBahQ)
- **Free webinars on Discord** ("no registration") reach 42–184 views on YouTube, a modest return — [YouTube](https://www.youtube.com/@arcweave_official/videos)
- **Third-party roundups list small tools** (Dialogue Forge already appears as #14 on iTechGuides 2026: "Free teams needing dialogue and quest templates") — [iTechGuides](https://www.itechguides.com/best/game-narrative-design-software/)

### Inferences
- **Not replicable:** paid ads (the articy pattern), conference sponsorship, edu partnerships needing sales, and consulting offers like Mates' Rates, which need spare dev capacity.
- **The influencer route:** a Gamefromscratch-style "X is AWESOME… and Free!" review earned articy 39K views. Pitching a free tool to such channels costs nothing (they covered the free tier specifically).

### Gaps
- No data on conversion from any channel to downloads or sign-ups.
- No data on jam cost or prize budgets (Arcjam 2026 prizes were announced 17 Nov but not read).

## How do the three compare, and what gaps could a small, free, visual, engine-agnostic tool own?

### Takeaway
None of the three offers all four of: free with commercial use and no account, visual node-graph editing, plain open JSON, and first-party runtimes for Godot, Unity and web.
- Yarn Spinner is free but script-first, and its new runtimes are YSPL-licensed and partly paid.
- Arcweave is visual but needs an account, caps free projects and forbids commercial use on free.
- articy is visual and free for commercial use but desktop-only, needs registration, is capped at 700 objects, has no Godot support and carries subscription baggage.

### Cited Findings

| Tool | Positioning (own words) | Free tier | Paid from (checked 24 Dec 2026) | Licence | Engines (official) | Community size | Social reach | Traffic (SW Nov 2026) | Funding |
|---|---|---|---|---|---|---|---|---|---|
| Yarn Spinner | "Write your game's dialogue. Run it in Unity, Godot or Unreal." | Core free, no caps; credit required under YSPL | YS+ Unity $60 itch / $75 Asset Store; YS+ Godot $30+; consulting $5K/month | MIT core; YSPL (no competing tools, no AI training) for GDScript and Unreal | Unity (mature, v3.3.2); Godot C# (v0.3.x); Godot GDScript (alpha, paid +); Unreal (pre-release, UE 5.7+) | Discord about 2,987; GitHub 2,903 stars | Bluesky 2,978; YT 581; Mastodon 314 (dormant) | 44.7K | None found (4-person Pty Ltd) |
| Arcweave | "Build interactive stories at the speed of thought" | 3 projects × 200 items; 50 MB; no commercial use; engine exports included | Pro $15/member/month yearly ($18 monthly); Team $25 ($30) | Proprietary SaaS; MIT plugins | Unity v4.0.1, Godot v3.2.0, Unreal v3.0.0 (all Nov 2026); REST API and MCP on Team | Discord about 1,131; Arcjam 105 entries | Bluesky 345; YT 950 | 29.4K | Seed about $850K (Dec 2023) |
| articy:draft X | "Narrative design for interactive projects"; "single source of truth" | 700 objects per project; unlimited projects; commercial OK; registration required | €6.99/month or €69.99/year single user; teams from €56/month (2 users); 0.4% of budget at €10M+ | Proprietary desktop app (Windows/macOS) | Unity importer (free), Unreal importer v1.7.0; no Godot | Unofficial Discord about 625; forum reportedly closed | Bluesky 79; YT 4.14K | 27.7K | None found |

Sources: the sections above ([yarnspinner.dev](https://www.yarnspinner.dev/), [arcweave.com/pricing](https://arcweave.com/pricing), [articy single-user](https://www.articy.com/shop/pricing/single-user/), [team bundles](https://www.articy.com/shop/pricing/team-bundles/), GitHub, Bluesky, Discord and Similarweb links as cited).

### Inferences
Gaps a small, free, visual, engine-agnostic tool could own:
1. **"Visual + free for commercial use + no account":** Arcweave fails on commercial use and accounts, articy on registration and the desktop install, and Yarn Spinner isn't visual-first.
2. **"Free official Godot GDScript runtime under a permissive licence":** Yarn Spinner's is alpha, YSPL and paid "+"; articy has none; Arcweave's is MIT but tied to a SaaS account and export.
3. **"A web/React player":** none of the three ships a first-party web runtime as a product.
4. **"No lock-in / never abandoned":** plain JSON as a promise against the articy:draft 3 upgrade-path and forum-closure grievances.
5. **"Solo-dev voice":** none of the three is a one-person project. Yarn Spinner shows that an indie voice with values out-performs corporate posting by a wide margin.

Implications for Dialogue Forge (short list; not recommendations):
- **Don't use YSPL code:** Yarn Spinner's YSPL code (GDScript and Unreal) can't legally be reused or adapted, because a dialogue editor is a "Competing Product". The MIT core and Unity code remain MIT.
- **Godot is the least-defended engine:** the planned Godot addon lands where Yarn Spinner GDScript is still alpha and paid, articy is absent, and Arcweave's plugin repo has only 17 stars.
- **The comparison is clear-cut:** Arcweave's "no commercial use on free" and the 200-item cap set up an easy, factual comparison with Dialogue Forge's free tier. Check Dialogue Forge's own Free limits (cloud projects, MB) before claiming "unlimited".
- **Proof matters:** a public "made with Dialogue Forge" showcase and a small itch.io jam are the most measurable no-budget tactics seen here.
- **AI positioning is polarised:** Arcweave sells AI credits and MCP; Yarn Spinner's anti-AI post got 114 HN points. Whatever stance Dialogue Forge takes is itself marketing content.
- **Roundups already list it:** Dialogue Forge appears in at least one 2026 roundup (iTechGuides #14), which AI assistants may cite. Its description there ("free… dialogue and quest templates") is the current third-party framing.

### Gaps
- AI-assistant descriptions not tested.
- No conversion or revenue data for any competitor.
- Reddit sentiment unavailable for all three.
- Other 2026 roundups not read: e.g. [gamineai.com "16 Free Narrative and Branching Dialogue Tooling Picks (2026)"](https://gamineai.com/resources/16-free-narrative-branching-dialogue-tooling-picks-ink-yarn-json-pipelines-2026).
