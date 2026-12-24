# Marketing Strategy

**Owner:** Nikoloz · **Updated:** 24 Dec 2026 · **Review:** at each monthly Metrics snapshot
**Replaces:** the 6 Dec 2026 version. Its positioning and voice still hold; its numbers, channel table and launch plan don't.
**Evidence:** [marketing-research-2026-12.md](marketing-research-2026-12.md), cited below as "research §x"; the notes behind it are in [research-notes-2026-12/](research-notes-2026-12/). Every estimate that isn't measured is marked *judgement*.
**PDF:** [marketing-strategy.pdf](marketing-strategy.pdf), the same text laid out for reading.
**Tracking:** MK-xx rows in the Marketing sheet and the v1.7 deliverables (1.8-xx) in [release-roadmap.xlsx](../planning/release-roadmap.xlsx).
**Budget:** up to 10 hours a week, and $0 for paid acquisition.
**No target dates.** Work happens in the order written here. Gates are thresholds checked at snapshots, not deadlines.

---

## 1. Where we are

PostHog, 30 days to 24 Dec 2026. This is the first clean month: since v1.4.5, loading the demo no longer counts as building a branch.

| Step | People |
| --- | --- |
| Visited | 142 |
| Opened the editor | 64 |
| Created a project | 30 |
| Built a first branch | 11 |
| Previewed / exported | 22 / 12 |
| **Activated** (branch + preview or export) | **8**, about 2 a week |
| Came back after 7+ days | 8 |

| First source (131 new people) | New | Created a project | Activated |
| --- | --- | --- | --- |
| Direct / unknown | 57 | 7 | 2 |
| ChatGPT | 34 | 11 | 1 |
| Google | 22 | 9 | 3 |
| Everything else | 18 | 3 | 2 |

**Outside proof is close to zero:**
- 5 GitHub stars and 4 Bluesky followers.
- A trailer with 13 views, which 1 of 89 landing-page visitors played.
- An itch.io page with no ratings.
- No AlternativeTo page, and one roundup that names us and gets facts wrong (research §1).

**What this means:**
1. **There are two problems, not one.** Too few people arrive, and of those who create a project, only 11 of 30 build a branch.
2. **Proof is missing where developers look:** engine stores, tutorials, "best X" lists and the landing page itself.
3. **Google sends builders; ChatGPT sends browsers.** Google: 3 of 22 activated. ChatGPT: 1 of 34, and its weekly volume is falling (13–16 a week in October, 5–10 since). Judge channels by activation, not visits.

## 2. Goal

**North star: activated people per week.** Now about 2.

**Goal: milestone M2, 10 activated a week, four weeks running.** M3 (retention), M4 (community) and M5 (revenue) stay as they were, except that M4's jam no longer needs our own Discord (§8).

**The path to M2** (*judgement*, built from our funnel and the research analogues; replace with UTM data at each snapshot):

| Lever | Activated people a month |
| --- | --- |
| Today | ~8 |
| Fix the branch step (×1.4–1.6 on current traffic) | +3 to +5 |
| Godot Asset Store, OpenUPM and npm listings | +2 to +8 |
| 3–4 maker tutorials, each a video plus a guide page | +3 to +15 |
| Search hygiene and "best X" lists | +1 to +4 |
| Reddit posts at the launch waves | +0 to +10, in bursts |
| **Steady total** | **~17–50**, against the ~40 that M2 needs |
| Co-hosted jam | +10 to +60 in one burst |

M2 is reachable, but only after v1.7 ships and a few tutorials are live, and only if several levers land near their high end. It won't happen from social posting alone.

---

## 3. Positioning check: keep it, sharpen it for v1.7

**Keep the one-liner** "Free, zero-setup visual dialogue editor for game developers", **the tagline** "Branching dialogue, forged in your browser" and the brand voice. The free-tier contrasts are real (research §2):
- Arcweave's free plan forbids commercial use.
- ChatMapper caps free use at 3 projects of 300 nodes.
- articy needs registration and caps at 700 objects.
- NarrativeFlow has no free plan, and StoryFlow costs $29.99.
- Twine, Ink and Ren'Py each miss either the visual graph or engine-ready JSON.

**Sharpen:**

| Change | Why |
| --- | --- |
| After v1.7, lead with where it runs: "Write branching dialogue visually in your browser. Play it in Godot, Unity or on the web." New proof line: "Free · No signup · Godot, Unity and web players (MIT)". | Defaults are decided inside engine ecosystems (research §2.1, §4.8). |
| Show who makes it: one developer, with a face, on the landing page and YouTube. | It's the voice the solo tools that grew use (Dialogue Manager, StoryFlow). Judgement call. |
| Always pair the name with the domain: "Dialogue Forge (dialogueforge.org)". | Two itch.io tools, an npm package and an arXiv paper share the name (research §1.9). |
| Add one data-safety line: projects stay in your browser, export a backup any time, 5 free cloud projects. | Twine's browser version has a documented reputation for losing work (research §2.1). |
| Answer "I don't want to manage a flowchart" by showing the Timeline view. | Writers' main objection to graph tools (research §3.7). |
| Don't lead with AI. | 63% of design and narrative respondents view generative AI negatively (GDC, Jan 2026). The itch.io page already says "No generative AI was used." On 24 Dec 2026 Nikoloz dropped v2.0's "AI Narrative Assistant" for "Write It Your Way" (script view, importers, localization, voice-over export). |

**Still don't claim:**
- "open source": say "source-available", and note that the plugins are MIT;
- "platform";
- real-time collaboration;
- "Figma for dialogue".

**Why us** (updated; facts from research §2.2):

| Tool | Good at | Where we win |
| --- | --- | --- |
| Dialogue Manager (Godot) | The Godot default: 63 positive store reviews, a maintained stateless runtime | Visual graph instead of a text script; any engine, not only Godot |
| Dialogic 2 (Godot) | Visual timeline, big community | It's been alpha since 2022 and isn't in the Godot catalogs |
| Yarn Spinner | Shipped games, community, Unity | Visual; free GDScript runtime (theirs is alpha, paid and YSPL-licensed) |
| Pixel Crushers DS (Unity) | Complete feature set, support | Free and light ($95 list; "too cumbersome" in reviews) |
| StoryFlow | Visual, MIT plugins for three engines | Free, in the browser, no install |
| ChatMapper Cloud | Browser, visual, AI copilot | No project or node caps on the free plan, commercial use included |
| Arcweave | Collaboration, plugins | Free commercial use, no account |
| Twine / Ink | Huge communities | Engine-ready JSON plus plugins (Twine) / a visual graph (Ink) |

---

## 4. Segments, ranked

| # | Segment | Why this rank | Where they are | What they need to see |
| --- | --- | --- | --- | --- |
| 1 | **Godot solo and small-team devs** making dialogue-heavy games | Fastest-growing engine: 47% of GMTK 2026 entries, 7.1% of Steam games in 2025 (0.9% in 2020). Weakest incumbents. The visual-dialogue slot on the Godot Asset Store is thin (11 reviews after Dialogue Manager's 63). | Godot Asset Store, r/godot, the Godot Bluesky feed, Godot Discords, Godot Digest and the Nodeletter, YouTube "godot dialogue" searches | The addon running the demo in a Godot scene; GDScript snippets; a tutorial |
| 2 | **Unity indie devs** | Biggest base (about half of indie Steam releases), but the defaults are strong and paid: Pixel Crushers $95, Yarn Spinner+ $75 | OpenUPM, r/Unity3D (Resources/Tutorial flair), Game Dev Digest, YouTube | A free visual editor plus a UPM package; C# snippets |
| 3 | **Writers and narrative designers** who hand dialogue to programmers | 17% of GDC respondents and growing; strongly against AI; Timeline view; collaboration comes in v1.8 and a script view in v2.0 | IGDA Game Writing SIG, narrative newsletters, the "Game Narrative & Writing" Bluesky feed, jams | The Timeline, conditions without code, a clean hand-off file |
| 4 | **Twine and Ink users stuck at the engine hand-off** | The gap none of the incumbents fills; Twine's JSON exporters are stale | r/twinegames, r/interactivefiction, intfiction.org | "Visual like Twine, with JSON and engine plugins." Twine, ink and Yarn Spinner import come in v2.0 (2.0-08). |
| 5 | **Web game and visual-novel makers** (React player) | inkjs's 398,634 npm downloads a month show demand for web runtimes | npm, r/webdev-adjacent game communities, itch.io | A drop-in player and a demo page |
| 6 | **Jam participants and students** | Reached through jams, not directly | itch.io jams | A one-week brief they can finish |

**Not now:** Ren'Py users (Ren'Py is already their engine), Unreal (0 exports and no plugin), and Russian-language visitors (not re-measured; MK-21 stays P2).

---

## 5. Channels, ranked by expected activated people per hour

*Judgement estimates.* No public data measures results per hour for a gamedev tool (research §4). The basis: our own funnel (Google visitors activate at ~14%, others at 3–4%) plus the analogues in the research.

| Rank | Move | Effort | Expected effect (*judgement*) | Evidence | When |
| --- | --- | --- | --- | --- | --- |
| 1 | **Fix the branch step** (product work, done in dev time, not the 10 marketing hours) | 8–12 h once | +40–60% activations on all traffic | Own funnel: 30 created a project, 11 built a branch | Now (1.8-10) |
| 2 | **Godot Asset Store listing**, then OpenUPM and npm | 3–4 h per listing, once the plugin exists | 2–8 a month, recurring; reviews become proof | Dialogue Manager is #2 store-wide on reviews; the visual slot is thinly held | v1.7 (1.8-08) |
| 3 | **Maker tutorials**: a 5–8 min video (face and screen) plus a title-matched guide page | 8–10 h each | 1–7 a month each, growing; feeds Google and AI answers | One solo maker gets 20K–146K views per tutorial vs 1.5K–3.7K per Short; vendor channels get 200–13K; AI answers cite title-matched pages | Now (craft topics), v1.7 (engine topics) |
| 4 | **Search and proof hygiene** (one-off) | 3–5 h | Small volume, but the visitors activate best | Search Console: www duplicates and /projects indexed; sameAs missing YouTube and GitHub | Now |
| 5 | **Listings and "best X" lists**: AlternativeTo, roundups, magictools | 1–2 h each | 0.5–2 a month each, plus AI citations | "Best X" lists are 43.8% of the pages ChatGPT cites for software | Now (forms), after v1.7 (emails to authors) |
| 6 | **Co-hosted jam** | ~20 h across the jam | 10–60 in one burst, plus reviews and a showcase | Co-hosted Arcjam drew 119 entries; the solo one drew 11 | Gated: v1.7 shipped and a co-host agreed |
| 7 | **Reddit**, after an account warm-up | 1–1.5 h a week warming up; 2 h per post | High variance: 0–20 per good post | r/godot ≈325K; rules second-hand; no tool-launch data | Warm-up now; posts at the v1.7 waves |
| 8 | **Newsletters and one creator pitch** at launch | 1–2 h in total | Unknown; cheap | GameFromScratch covered free dialogue tools (10K–39K views, OLD) | v1.7 (outreach: needs the owner's OK) |
| 9 | **One-to-one outreach** (MK-18) | 2 h a week | 1–2 a week if replies hold (*judgement*, from the August plan) | — | Gated: after the branch fix and the Godot addon |
| 10 | **Bluesky through hashtag feeds** | ~1 h a week | 0–2 a month; builds a launch audience | Our tagged posts got 4–10 likes, untagged 0; the Game Dev feed's median is 3 | Now |
| 11 | **Show HN**, once, with a technical angle | 3 h | A lottery: the median Show HN gets 2 points | 188,085-post analysis; dialogue tools scored 1–4 | Gated: after the v1.7 community waves |
| — | Product Hunt | — | Skip: no dialogue editors launch there, and it costs a day | research §4.9 | — |
| — | X, Instagram, LinkedIn, Threads | — | Stop active posting (§10) | research §4.3 | — |
| — | Paid ads | $300–600 | Gated: D7 ≥ 15% and D30 ≥ 25% retention | No evidence found for ads on dev tools | Gated (MK-26) |

---

## 6. The content system (10 hours a week at most)

### Pillars

| Pillar | What | Example titles | Job |
| --- | --- | --- | --- |
| **Dialogue in your engine** | Tutorials named for the search | "Branching dialogue in Godot 4 with a free visual editor" · "Unity dialogue system without code" · "Play branching dialogue in React" | Search, YouTube, AI answers |
| **Branching craft** | Concept explainers for writers and designers | "A shopkeeper who remembers what you bought" · "Gate a choice behind a quest stage" · "5 branching patterns every RPG needs" | Bluesky feeds, writers, Shorts |
| **Built in the open** | Devlogs with face and numbers | "One dialogue runtime, three engines" · "What 142 visitors did in my editor" | r/gamedev postmortems, HN's technical taste, trust |
| **Made with Dialogue Forge** | Showcases of users' and jam games | Once there are entries | Proof, the jam |

### Cadence

- **One anchor every two weeks.** One devlog a month can be the anchor.
- **Bluesky:** 2–3 posts a week, each with 2–4 tags that qualify for the Game Dev, Godot and Game Narrative & Writing feeds.
- **Metrics:** a 15-minute check every week and a snapshot every month.

### One anchor becomes several pieces

| Step | Output | Where |
| --- | --- | --- |
| 1. Record once: face and screen, 5–8 minutes | YouTube video. The title is the search; the description's first line is the link with UTM tags; add chapters. | YouTube |
| 2. Reuse the script | A guide page on the site: title matched to the question, code in GDScript, C# or TS, the video embedded | Google, AI assistants |
| 3. Cut the best 30–60 seconds | One native Short (no music claims) and the same clip uploaded natively to Bluesky with feed tags | YouTube Shorts, Bluesky |
| 4. Spread over the week | 2–3 Bluesky posts: a screenshot, a code snippet, a question | Bluesky |
| 5. When someone asks | Answer Reddit questions with the guide link, only when it actually answers them | Reddit |
| 6. At releases | itch.io devlog, newsletter blurb, changelog | itch.io, newsletters |

**Rule:** never post the same file to six platforms. Instagram stops recommending mostly-unoriginal accounts, and native edits beat reposts (research §4.1).

**Video basics:**
- Show your face and the editor in the first seconds.
- Make the thumbnail the editor plus the engine logo, not text.
- Aim for 5–8 minutes.
- Answer every comment.

### The weekly budget

| Block | Before v1.7 | Launch waves | After |
| --- | --- | --- | --- |
| Anchor content (average) | 4–5 h | 3 h | 5 h |
| Launch tasks (listings, posts, replies) | — | 5 h | — |
| Bluesky posts and replies | 1 h | 1 h | 1 h |
| Reddit warm-up, then posts | 1.5 h | 1 h | 1 h |
| Proof, search and list fixes | 2 h (front-loaded) | — | 0.5 h |
| Outreach (MK-18, once ungated) | — | — | 1.5 h |
| Measurement | 0.5 h | 0.5 h | 0.5 h |
| Buffer | 1 h | 0.5 h | 0.5 h |
| **Total** | **≤ 10 h** | **≤ 10 h** | **≤ 10 h** |

If a week runs short, skip a cycle rather than publish a weak tutorial.

---

## 7. The v1.7 launch: "Drop it into your engine"

**One release, three waves: Godot, then Unity, then web.** Each wave gets its own posts and its own moment. Godot goes first because it's where the evidence is strongest (§4). The release ships when its "Done when" is met; the waves are only how it's announced.

### Before launch (while the plugins are built)

1. **Names** (MK-38): pick the npm name for the React player; the unscoped `dialogue-forge` is free, and `@magicborn/dialogue-forge` already exists. Pair the brand with the engine in plugin names ("Dialogue Forge for Godot").
2. **Landing page** (MK-32): add a "Runs in your engine" section with GDScript and C# snippets.
3. **Godot Asset Store pack** (1.8-08):
   - a 16:9 thumbnail showing the UI, with little text;
   - a description that is more than a URL;
   - tags that aren't the asset's name;
   - a LICENSE with a copyright line, inside the download;
   - a demo scene that plays the demo project;
   - a link tagged `utm_source=godot-asset-store`.
4. **Tutorial #1**, "Branching dialogue in Godot 4", recorded with the addon (MK-14, 1.8-07).
5. **Build in public:** share work-in-progress clips on Bluesky (#godot, #gamedev; Screenshot Saturday) and a devlog, "One runtime spec, three engines".
6. **Pre-launch check:** Vercel firewall and bot settings, usage limits, and that robots.txt and llms.txt return 200. December's pause and checkpoint hit exactly when a list maintainer visited.
7. **Email opted-in users** (1.4.5-10). Resend's free plan allows 100 emails a day, so send in batches if the list is longer.

### Wave 1: Godot

1. Publish the addon as a GitHub release in its own repo.
2. Submit it to the **Godot Asset Store**. The old Asset Library is optional: it's FOSS-only and adds little proof.
3. Publish the tutorial video and guide page, plus the changelog and What's New.
4. Post:
   - **r/godot:** a substantive post (the tutorial or how it works), with the flair the sidebar requires;
   - **Bluesky**, with feed tags;
   - an **itch.io devlog**.
5. Submit to **Godot Digest** and the **Nodeletter**.
6. With the owner's OK, send one short pitch to **GameFromScratch**.
7. Reply to every comment for 48 hours. Ask people who like it for an honest store review. No incentives, ever.

### Wave 2: Unity

1. List on **OpenUPM** (merged automatically once CI passes).
2. Publish tutorial #2 and its guide page.
3. Post in **r/Unity3D** with the Resources/Tutorial flair (at most 2 posts a week).
4. Submit to **Game Dev Digest**.

### Wave 3: Web

1. Publish the React player on **npm**, with a demo page.
2. Publish tutorial #3.
3. Then, once, a **Show HN** framed around the engineering: one runtime spec, shared test cases, three runtimes (MK-23).

**Not part of the launch:**
- Product Hunt.
- The Unity Asset Store: its EULA, and it's outside v1.7's scope.
- Anything paid.

**What counts as a good launch** (*judgement*):
- at least 10 activated in the 7 days after wave 1;
- at least 5 Godot Asset Store reviews within 60 days.

---

## 8. Community, AI discovery and SEO, partnerships

### Community: borrow communities rather than build one

- **Answer questions where people already are:** r/godot, r/Unity3D, r/gamedev, the Godot forum, the Bluesky feeds.
- **Use GitHub Discussions as the support and showcase hub** (MK-40). It's free, crawlable and needs no moderation. Our own Discord stays gated (MK-24); tools' own servers stay small early (research §4.5).
- **The jam, "One Conversation"** (MK-25). You want one, and the evidence supports a co-hosted jam:
  - **Brief:** one week; a game built around one branching conversation; any tool allowed; Dialogue Forge optional, with a spotlight for games that use it.
  - **Co-host:** an existing community, such as a narrative or Godot jam organiser, a game-writing group or a university club.
  - **Gate:** v1.7 has shipped, a co-host has agreed, and about 20 hours are free.
  - **Prizes:** spotlights only, on the landing page's showcase and in a YouTube showcase video. No money, and no promises about paid tiers.
  - **Optional warm-up:** before then, make a small jam game yourself with the addon. That gives devlog and tutorial material.

### AI discovery and SEO

**One-off fixes** (MK-32, MK-33):
- Add the YouTube URL to `lib/socialLinks.ts`. Today it's `null`, so YouTube is missing from the footer and from the Organization `sameAs`.
- Add GitHub and itch.io to `sameAs`.
- Point the GitHub repo's homepage to the domain without www, and make the YouTube description's first line the link.
- Give `/how-to-use` a descriptive H1 and structured data.
- Confirm `/projects` is noindex and remove it from Google.
- Check that `/compare` is indexed.
- Import the site into **Bing Webmaster Tools** (5 minutes) and read its AI Performance report monthly. Skip Yandex unless MK-21 justifies it.

**Ongoing:**
- **One guide page per real question,** titled the way people ask it ("How to load branching dialogue in Godot 4").
- **Lists** (MK-30):
  - Submit AlternativeTo through the free form, never the paid priority review.
  - Follow up the open magictools pull request.
  - Ask iTechGuides to correct its errors.
  - Once v1.7 ships, ask 2026 roundup authors to consider Dialogue Forge.
- **Monthly AI check** (MK-13): two ChatGPT prompts in a logged-out window, about 5 minutes, logged in Metrics row 83.
- **Keep the "don't" list:** no mass-produced pages, no bought links or reviews, no exaggerated claims about competitors.

### Partnerships (later, each with the owner's OK)

- **GameFromScratch** at wave 1.
- **Mid-size Godot tutorial channels:** send the addon early, with no payment.
- **A co-host** for the jam.
- **Engine newsletters.**

---

## 9. Measurement (Metrics sheet)

**Every week (15 minutes):**
- Read activated people this week by first source: the "new people by source, with activation" query, saved as a PostHog insight (MK-37). Running `scripts/posthog-dashboards.mjs` (MK-28) covers the rest.

**Every month:**
- Fill the next Metrics snapshot column and check M2.
- Read 4-week windows: at about 2 activated a week, one person moves a week by 50%.

**UTM tags on every link we control:**

| Where | utm_source | utm_medium | utm_campaign (example) |
| --- | --- | --- | --- |
| YouTube | youtube | video | tut-godot-01 |
| Bluesky | bluesky | social | craft-shopkeeper |
| Reddit | reddit | community | r-godot-v1-7 |
| Godot Asset Store | godot-asset-store | listing | addon |
| OpenUPM / npm | openupm / npm | listing | package / player |
| AlternativeTo and other lists | alternativeto (or the list's name) | listing | — |
| Newsletters | the newsletter's name | newsletter | v1-7 |
| Jam | jam | community | one-conversation |

**New Metrics rows** (proposed in §13):
- the created → branch rate;
- `trailer_play`;
- YouTube views (28 days) and subscribers;
- Godot Asset Store reviews;
- OpenUPM and npm downloads a month;
- itch.io views and downloads;
- Reddit account karma (the warm-up gate);
- Bing AI citations.

---

## 10. Stop doing

| Stop | Why | Instead |
| --- | --- | --- |
| Link posts on X | Median engagement is 0 for accounts without Premium (Buffer, 18.8M posts) | Keep the account; post a native clip occasionally, with no link |
| Instagram release posts | Rarely works for games (expert, OLD), and the originality rule penalises reposts | Pause; keep the handle |
| Bluesky posts without hashtags | 0 likes, against 4–10 with tags | 2–4 tags that qualify for the feeds |
| One clip to six platforms; the 3 vertical trailer cut-downs | A solo maker's Shorts get 1–5% of his tutorial views | One native clip per anchor |
| The 2:07 trailer as the landing hero | 1 of 89 visitors pressed play; average view 0:24 | An editor screenshot or a short silent loop |
| Monthly promo posts in r/gamedev (MK-19 as written) | r/gamedev's rules are quoted as "not for self-promotion" | Warm up the account, then post in r/godot and r/Unity3D within their rules; r/gamedev only for postmortems with numbers |
| Treating ChatGPT volume as the main channel | 1 of 34 activated, and falling | Judge by activation |
| v1.7 as a Product Hunt / Show HN launch | A lottery for this category | Engine stores, tutorials and communities; Show HN once, technical |
| A solo jam, or building a Discord first | 11 entries vs 119 co-hosted; empty servers | Co-host; GitHub Discussions |
| More llms.txt work beyond keeping it current | No measurable effect (research §4.11) | Title-matched pages and lists |

---

## 11. Risks

| Risk | Mitigation |
| --- | --- |
| 10 hours a week, and YouTube is "a full-time job" (expert, OLD) | One anchor every two weeks; skip a cycle rather than cut quality; reuse scripts as guide pages |
| The name collision | Always pair the name with the domain; consistent handles; decide the npm name before v1.7 |
| Downtime or bot blocks at launch | Pre-launch firewall and usage check; check robots.txt and llms.txt on launch day |
| Plugin upkeep (engine updates break integrations) | State the supported versions; keep a visible changelog; answer issues fast, because reviews reward it |
| Competitors move: ChatMapper Cloud, StoryFlow | Lean on what they lack: free commercial use, no account, an MIT GDScript runtime, a web player |
| Reddit account rules or bans | Warm up; read each sidebar by hand; no link-only posts |
| AI backlash | v2.0 has no AI features since 24 Dec 2026. Don't market AI, and keep the itch.io line "No generative AI was used" true |
| Small numbers mislead | Read 4-week windows; never decide on one week |
| Fear of losing work in the browser | The backup line in the messaging; an export reminder in the product |
| Temptation to buy or incentivise reviews | Never. Ask honestly, after real use |

---

## 12. Experiments

| # | Hypothesis | Effort | How to measure | Counts as a win | Linked |
| --- | --- | --- | --- | --- | --- |
| E1 | Guiding a new project to a first choice raises created → branch from 37% (11 of 30) | 2 h to diagnose (node counts on `preview_run` for people with no branch), then 6–10 h to build | PostHog: `first_branch_created` ÷ `project_created`, new people, 4 weeks before vs after | ≥ 55%, with ≥ 30 project creators | 1.8-10 |
| E2 | Showing the editor and engine code instead of the trailer poster raises landing → project created | 2–3 h | People with `landing_view` who also fire `project_created`, 4 weeks before vs after | +5 points over the baseline measured before the change | MK-32 |
| E3 | Posts with 2–4 feed tags reach strangers | 15 min × 8 posts | Bluesky API likes; PostHog `utm_source=bluesky` | Median ≥ 3 likes and ≥ 10 tracked visits across the 8 posts. Otherwise drop to 1 post a week. | MK-34 |
| E4 | A 5–8 min Godot tutorial (face and screen) with a guide page brings activated people | 8–10 h | `utm_source=youtube` plus the guide page as first page | ≥ 3 activated or ≥ 1,000 views within 30 days of publishing | MK-14 |
| E5 | A complete Godot Asset Store listing brings visits and reviews | 3–4 h | `utm_source=godot-asset-store`; the store's review count | ≥ 10 tracked visits a month and ≥ 3 reviews within 60 days of listing | 1.8-08 |
| E6 | After a warm-up, one substantive r/godot post brings activated people | 1 h a week of warm-up, then 2 h | `utm_source=reddit` | ≥ 5 activated within 7 days of posting | MK-35, MK-19 |
| E7 | AlternativeTo, a corrected roundup and one new roundup get Dialogue Forge named by ChatGPT | 3–4 h | Monthly 2-prompt check; referrals from the lists | Named in ≥ 1 of 2 prompts in two snapshots running, or ≥ 5 visits a month from lists | MK-30, MK-13 |
| E8 | A one-week co-hosted jam produces activated people and showcase games | ~20 h | Jam entries; `utm_source=jam` | ≥ 40 entries and ≥ 15 activated during the jam | MK-25 |
| E9 | A Show HN framed around the runtime spec beats the median | 3 h | HN points; `utm_source=hn` | ≥ 20 points or ≥ 10 activated within 48 hours. Otherwise don't repeat it. | MK-23 |

---

## 13. Roadmap changes

Applied to the roadmap workbook on 24 Dec 2026. Thresholds proposed here (Done when and targets) have the yellow fill, for Nikoloz to confirm. The v2.0 change came after a separate yes, because it touches the Pricing sheet; it's listed at the end of this section.

### New Marketing rows (in plan order)

| ID | Stage | Channel | Deliverable | Details | Done when | Priority | Status | Owner | Linked release | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MK-32 | Now | Website | Proof where developers look | Landing hero shows the editor (a screenshot or a short silent loop) instead of the trailer poster; a "Runs in your engine" section with GDScript and C# snippets; a "made by" line with a photo; GitHub and licence links. README's first screen says it's free, links the editor and gets a current image. YouTube URL in lib/socialLinks.ts (footer and sameAs). | Live on production; experiment E2 read after 4 weeks. | P0 | Not started | Nikoloz | v1.7 | Research §1.2, §1.4, §1.5: no UI screenshot, no engine code, no maker, no GitHub link; 1 of 89 landing visitors played the trailer (24 Dec 2026). |
| MK-37 | Now | Analytics | Weekly north-star check and UTM convention | Save the "new people by first source, with activation" query as a PostHog insight; read it weekly; tag every link we control (strategy §9). | Four weekly checks logged; every channel link carries UTM tags. | P0 | Not started | Nikoloz | — | 24 Dec 2026: ChatGPT 34 new → 1 activated; Google 22 → 3. Same need as MK-28. |
| MK-33 | Now | SEO | Search and identity hygiene | GitHub repo homepage → https://dialogueforge.org; YouTube description's first line is the link; add GitHub, YouTube and itch.io to Organization sameAs; descriptive H1 and structured data on /how-to-use; confirm /projects is noindex and remove it from Google; check /compare is indexed. | Search Console shows no www or /projects pages, and /compare is indexed. | P1 | Not started | Nikoloz | — | Search Console 11–22 Dec 2026: www duplicates and /projects (36 impressions) indexed; /compare absent from Pages. |
| MK-34 | Now | Social | Bluesky through hashtag feeds | 2–3 posts a week (work in progress, craft patterns, devlog), each with 2–4 tags that qualify for the Game Dev, Godot and Game Narrative & Writing feeds; reply to others; UTM on links. | 8 tagged posts published; experiment E3 read. | P1 | Not started | Nikoloz | — | Own data: 5 tagged posts got 4–10 likes, 6 untagged got 0. The Game Dev feed's median is 3 likes (research §4.3). |
| MK-35 | Now | Communities | Reddit account warm-up | About 1 h a week of genuine answers in r/godot, r/Unity3D and r/gamedev (dialogue, narrative and JSON questions); link a guide only when it answers the question; read each sidebar by hand. | The account meets each target subreddit's posting rules (karma, account age, flair). | P1 | Not started | Nikoloz | v1.7 | 24 Dec 2026: the owner has too little Reddit activity to post. Researchers couldn't read Reddit; rules are second-hand (research §4.4). |
| MK-36 | Now | Content | Content system: one anchor every two weeks | Pillars: engine tutorials, branching craft, built in the open, made with Dialogue Forge. Each anchor = a 5–8 min video (face and screen) + a title-matched guide page + one native 30–60 s clip + Bluesky posts. | 6 anchors published, each with UTM results in Metrics. | P1 | Not started | Nikoloz | — | Solo maker's tutorials 20K–146K views vs his Shorts 1.5K–3.7K (research §4.2). Within the 10 h a week budget. |
| MK-38 | Next | Brand | Name disambiguation and handles | Always write "Dialogue Forge (dialogueforge.org)" in listings and bios; pick the npm name for the React player (unscoped dialogue-forge is free; @magicborn/dialogue-forge exists); plugin names pair the brand and the engine; update the handles table in docs/brand/README.md. | Names decided and used in the v1.7 listings. | P1 | Not started | Nikoloz | v1.7 | Research §1.9: two itch.io tools called Dialogue Forge, an npm package, an arXiv paper; YouTube @DialogueForge is taken. |
| MK-39 | Next | Newsletters | Launch submissions and one creator pitch | At v1.7: submit to Godot Digest, the Nodeletter and Game Dev Digest; one short pitch to GameFromScratch with the addon and the tutorial. | Submitted; visits tracked with UTM. | P2 | Not started | Nikoloz | v1.7 | Outreach: needs the owner's OK at launch. GameFromScratch covered Dialogue Manager (10K views) and articy's free version (39K) [OLD]. |
| MK-40 | Next | Community | GitHub Discussions as the support and showcase hub | Turn on Discussions in the main repo (Q&A, Show and tell) and link it from /support. | Discussions live; the first 5 threads answered. | P2 | Not started | Nikoloz | v1.7 | Judgement call: crawlable, no moderation load. Tools' own Discords stay small early (research §4.5); MK-24 stays gated. |

### Changes to existing Marketing rows

| ID | Field | Old → new |
| --- | --- | --- |
| MK-31 | Status, Notes | In progress → **Done**. Notes + "24 Dec 2026: done. Research in docs/marketing/marketing-research-2026-12.md (notes in research-notes-2026-12/), strategy rewritten in docs/marketing/marketing-strategy.md, with a PDF of each next to them. Added MK-32 to MK-40 and 1.8-10. Nikoloz dropped v2.0's AI assistant; the replacement and its Pricing changes wait for a separate yes." |
| MK-14 | Deliverable, Details, Linked release, Notes | "Tutorial #1: reading the export in your engine" → **"Tutorial #1: branching dialogue in Godot 4 with the addon"**. Details → "5–8 min video (face and screen) plus a guide page with GDScript." Linked release stays v1.7. Notes + "Same item as 1.8-07 (Godot first). Was engine-neutral; Godot and Unity were picked on 24 Dec 2026 (1.8-01), and Godot is the growth engine (research §3.1)." |
| MK-16 | Status, Notes | In progress → **Done**. Notes + "24 Dec 2026: the 3 vertical cut-downs are cut: 1 of 89 landing visitors pressed play, and the average view was 0:24. A short product-only loop is part of MK-32." |
| MK-19 | Deliverable, Details, Done when, Status, Notes | "One useful post a month in each target community" → **"One substantive post per milestone in each engine subreddit"**. Stage stays Next. Details → "After MK-35: one substantive post per milestone in r/godot and r/Unity3D (a tutorial or how it works), within each subreddit's rules; r/gamedev only for postmortems with numbers." Done when → "3 posts, each within the rules, with UTM results." In progress → **Not started**. Notes (the old note was wrong) → "Correction 24 Dec 2026: no community post has been made yet (the account doesn't have enough Reddit activity); an earlier note here said one had. Reworked from the research: warm up first (MK-35)." |
| MK-18 | Stage, Notes | Next → **Gated**. Notes + "Gate: the first-branch fix (1.8-10) is live and the Godot addon has shipped, so the message offers a working plugin. The owner wants this later (24 Dec 2026)." |
| MK-23 | Deliverable, Details, Notes | "Product Hunt and Show HN" → **"Show HN (technical framing)"**. Details → "One Show HN after the v1.7 community waves, framed around the runtime spec and shared test cases. No Product Hunt." Notes + "Median Show HN 2 points; dialogue tools 1–4 (research §4.9). No dialogue-editor launches found on Product Hunt." |
| MK-25 | Details, Done when, Priority, Notes | Details → "Co-hosted 'One Conversation' jam: one week, any tool allowed, Dialogue Forge optional with a spotlight; co-hosted with an existing community." Done when → "40+ entries; 15+ activated with utm_source=jam." P2 → **P1**. Notes + "Gate changed 24 Dec 2026: v1.7 shipped and a co-host agreed (was: 100 activated users and a Discord). Co-hosted Arcjam 119 entries vs solo 11 (research §4.6). Prizes: spotlights only." |
| MK-29 | Notes | + "24 Dec 2026: Google Search Console verified (data from 11 Dec). Left: Bing Webmaster Tools (import from Google; AI Performance report). Yandex skipped unless MK-21 justifies it." Not started → **In progress**. |
| MK-15 | Status, Notes | Not started → **Done**. Notes + "YouTube live as @DialogueForgeTool; its URL goes into lib/socialLinks.ts under MK-32. LinkedIn: not planned (no evidence it reaches this audience)." |
| MK-13 | Notes | + "24 Dec 2026: the monthly check shrinks to 2 ChatGPT prompts in a logged-out window (5 min)." |
| MK-30 | Details | + "Next: AlternativeTo (free form only); ask iTechGuides to correct its errors; after v1.7, ask 2026 roundup authors to consider Dialogue Forge." |
| MK-17 | Notes | + "Correction 24 Dec 2026: the only Release Announcements topic found is dated 16 Dec 2026, with 0 replies." |
| MK-24 | Notes | + "GitHub Discussions first (MK-40)." |
| MK-26 | Notes | + "No evidence found for ads on dev tools (research §4)." |

### Deliverables (v1.7)

| ID | Field | Old → new |
| --- | --- | --- |
| 1.8-08 | Details, Notes | "Godot Asset Library, Unity Asset Store and npm pages" → **"Godot Asset Store (built into Godot 4.7; the old Asset Library is deprecated), OpenUPM and npm pages."** Notes + "Store rules: licence file with a copyright line in the download; description not just a URL; tags not the name; 16:9 thumbnail not dominated by text (research §4.8)." |
| 1.8-09 | Details | "…Product Hunt / Show HN candidate…" → **"Angle: “Drop it into your engine.” Three waves: Godot, then Unity, then web; Show HN once, after the waves; no Product Hunt. Steps in docs/marketing/marketing-strategy.md §7. See Release Checklist."** |
| 1.8-07 | Notes | + "Same item as MK-14 (Godot tutorial first)." |
| **1.8-10** (new) | — | v1.7 · Product · **First-branch onboarding** · Diagnose first (node counts on preview_run for people with no branch), then guide a new project to its first choice (a starter with one branch, or an "add a choice" prompt on the first node). · Done when: created → branch ≥ 55% over 4 weeks with ≥ 30 project creators (E1). · P1 · Not started · Nikoloz · Depends on: none · Notes: "30 created a project, 11 built a branch (30 days to 24 Dec 2026). Can ship as a patch before v1.7, so launch traffic doesn't hit the same leak." |

### Releases and Read Me

| Where | Field | Old → new |
| --- | --- | --- |
| Releases v1.7 | Marketing angle | "…Product Hunt / Show HN candidate." → **"…in three waves (Godot, Unity, web); Show HN once, no Product Hunt."** |
| Read Me | Companion docs | + "docs/marketing/marketing-research-2026-12.md (the evidence; PDFs of both next to them)" |

### Release Checklist (text only; no new rows)

| Step | Old → new |
| --- | --- |
| 17 | "30–60 s clip of the headline feature, cut to vertical" / "One recording → Reels, Shorts, X, Bluesky" → **"One native 30–60 s clip of the headline feature"** / **"YouTube Shorts and Bluesky (with feed hashtags)"** |
| 18 | "Posts on X, Bluesky and Instagram (plus YouTube and LinkedIn once live)" → **"Posts on Bluesky (feed hashtags) and YouTube; X and Instagram optional, no link posts on X"** |

### Metrics

**Snapshot 2** (column E), dated 24 Dec 2026, 30 days:

| Row | Value |
| --- | --- |
| People | 142 |
| New people | 131 |
| New people per week (8-week average) | ~24; the week of 14 Dec includes a likely bot spike |
| ChatGPT | 34 |
| Direct | 57 |
| Google | 22 |
| Other search | 7 |
| LinkedIn | 1 |
| Telegram | 2 |
| GitHub | 1 |
| X, Bluesky, Instagram | 0 |
| landing_view | 89 |
| Opened the editor | 64 |
| project_created | 30 |
| first_node_added | 28 |
| first_branch_created | 11 |
| preview_run | 22 |
| export_clicked | 12 |
| Activated | 8 |
| Activated, strict | 7 |
| Came back | 42 |
| Came back after 7+ days | 8 |
| Unity / Godot / Unreal / other | 3 / 3 / 0 / 4 (plus custom 2, web 1) |
| Bluesky followers | 4 |
| GitHub stars | 5 |
| Google clicks | 12 (12 days of data) |
| Google impressions | 204 |
| Google average position | 10.2 |
| Pages indexed | 7 |

Rows left blank because they weren't pulled: sessions, active per day, devices, languages, demo_loaded, activated and came back after 7+ days, speed, GA4, Clarity, X and Instagram, Bing, Yandex, AI assistants.

**New rows at the end**, under a "Channels and listings" heading:
- Project created → first branch (formula, grey; target 55%, yellow);
- trailer_play (Snapshot 2: 1);
- YouTube views, 28 days (Snapshot 2: 13);
- YouTube subscribers;
- Godot Asset Store reviews;
- OpenUPM downloads a month;
- npm downloads a month (React player);
- itch.io page views, and itch.io downloads (two rows);
- Reddit account karma;
- Bing AI citations.

### v2.0: Write It Your Way (approved 24 Dec 2026)

| Where | Change |
| --- | --- |
| Releases v2.0 | "AI Narrative Assistant" → **"Write It Your Way"**. Scope: script view, importers (Twine, ink, Yarn Spinner, plain text), localization, voice-over script export. New goal, Done when, gate, angle ("Write it your way.") and notes. |
| Deliverables | 2.0-00, 2.0-02, 2.0-03, 2.0-04 and 2.0-05 → **Cut**. 2.0-01 (localization) stays. 2.0-06 angle → "Write it your way." New: **2.0-07** Script view (P0), **2.0-08** Import from Twine, ink, Yarn Spinner and plain text (P0, includes B-04), **2.0-09** Voice-over script export (P1). |
| Backlog | B-04 Twine import: candidate release → v2.0 (part of 2.0-08). |
| Pricing | AI row 58 → "Script view" (free on every tier). AI actions a month (row 117): 20 / 500 / 2,000 → **0**, so the cost model still adds up. Import row 44 adds ink, Yarn Spinner and plain text in v2.0. Voice-over export (row 48): Idea → v2.0. AI wording removed from rule 3, the Pro and Premium descriptions and three notes. Typical cost per person: Pro $0.106 → $0.016; costs at 1,000 free people $60.27 → $56.67 a month. |
| Site | The public roadmap (lib/roadmap.ts) and the README list v2.0 as "Write It Your Way". |
