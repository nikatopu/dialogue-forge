# Marketing Strategy

**Updated:** 6 Dec 2026 · **Review:** at each monthly Metrics snapshot
**Replaces:** the Aug 2026 growth strategy ([archived](../archive/growth-strategy-2026-08.xlsx)). Its positioning, outreach templates, community list and competitor research still hold; its status and timeline don't.
**Tracking:** every item below has an ID in [release-roadmap.xlsx](../planning/release-roadmap.xlsx): the **Marketing** sheet (MK-xx) and the **Deliverables** sheet (release items).
**No target dates.** Work happens in the order written here. Milestones are thresholds to check at each snapshot, not deadlines.

---

## 1. Where we are

### Done since the August plan

| August plan said | Now |
| --- | --- |
| P0: no analytics, can't measure anything | **Done.** PostHog activation funnel, 8 events, cookieless, with UTM attribution (v1.4.3). Three tracking problems found on 6 Dec; fixes are in v1.4.5. |
| P0: decide on accounts and cloud save | **Was already done.** Google and GitHub sign-in with 5 cloud projects shipped in v1.3.0 (May). Local stays free and account-less. |
| Lock positioning, rewrite the landing hero | **Done.** New hero, trust chips, SEO, social card (v1.4.3). Brand guide (Aug 28). |
| Measure which engine people export for | **Collecting, but can't decide yet.** 7 of the 10 people who exported in the last 30 days picked "other". |
| Create social channels | **Done.** Instagram, X and Bluesky are live and in the footer (v1.4.4), with 5 posts so far. YouTube and LinkedIn aren't created yet. |
| Produce a trailer | **Script only** ([trailer-script.md](trailer-script.md)). |
| Outreach, community participation, 3 clips a week | **Didn't run.** Folded into move 3 below (MK-18, MK-19) and the per-release launch kits. |

### The numbers: PostHog, 30 days to 6 Dec 2026

PostHog is cookieless and sees every visitor except those with Do-Not-Track on. It's the source of truth. GA4 and Clarity only load after a visitor accepts cookies: GA4 counted 32 users over the same period, while PostHog counted 92 people.

**Reach**

| People | New people | Sessions | Active per day | New per week |
| --- | --- | --- | --- | --- |
| 92 | 81 | 206 | 5.5 | ~20, up from ~11 in September |

265 people have visited since tracking started on 25 Aug 2026.

**Where new people came from** (source of each person's first session)

| Source | People | |
| --- | --- | --- |
| ChatGPT | 39 | **42%.** Links carry `utm_source=chatgpt.com`. |
| Direct / unknown | 30 | |
| Google | 11 | |
| Other search (Bing, DuckDuckGo, Yahoo, Ecosia) | 6 | |
| LinkedIn | 3 | No company page yet: someone shared a link. |
| Telegram | 2 | |
| GitHub | 1 | |
| X, Bluesky, Instagram | 0 | 5 posts so far. |

**Funnel** (people)

| Step | People | |
| --- | --- | --- |
| Visited | 92 | |
| Opened the editor | 57 | 62% |
| Created a project | 27 | 29% of visitors, 47% of editor visitors |
| Added a first node | 24 | |
| Built a first branch | 21 | Inflated: loading the demo also counts (1.4.5-03) |
| Previewed | 16 | |
| Exported | 10 | |
| **Activated** (branch + preview or export) | **13** | About 3 a week. 9 if we only count people who also added a node themselves. |
| Came back at least once | 32 | 35% |
| Came back after 7+ days | 13 | Only 2 of them were activated; most activated people are too new to tell. |

**Engine split** (people who exported): other 7 · Godot 2 · Unity 2 · Unreal 0.

**Audience:** 95% desktop. Browser language: English 43%, **Russian 21%**, then Chinese, Portuguese and Spanish at 5–7% each. GA4's countries agree: Russia 6 · US 5 · Brazil 4 · Kyrgyzstan 3 · France 2 · Mexico 2 · Réunion 2.

**Speed** (PostHog web vitals, p75)

| Page | Time until the main content shows (LCP) | Response to clicks (INP) | Samples |
| --- | --- | --- | --- |
| `/` | 2.7 s | — | 16 loads |
| `/editor` | 2.4 s | 160 ms | 42 loads |
| Project pages | 3.4 s | **440 ms** | 8 loads |
| All pages | 2.45 s | 168 ms | 72 loads |

Google treats LCP up to 2.5 s and INP up to 200 ms as good. Layout shift is good everywhere. Clarity had reported 6–10 s LCP, but that came from 36 consenting page views, and PostHog's larger sample doesn't support it.

### Three tracking problems (fixes in v1.4.5)

1. **Early events are lost.** `landing_view` and `demo_loaded` fire as soon as the page mounts, before PostHog has finished loading, and `track()` drops them. `landing_view` was recorded in only 13 of the 95 sessions that started on the landing page (1.4.5-02).
2. **Loading the demo counts as building a branch.** The branch check runs on every graph change, so "Load demo" fires `first_branch_created` seconds after the editor opens (1.4.5-03).
3. **PostHog geolocates visitors.** The privacy page says the IP is discarded and no geolocation is derived from it, yet 754 of 826 exported events carry city and coordinates. Setting `$ip` to null in the browser doesn't stop PostHog from using the request's IP (1.4.5-04). Until this is fixed, don't use PostHog's location data; use browser language instead.

### What this means

1. **Reach is the constraint, not conversion.** 29% of visitors create a project and 13 activated in a month. The funnel works; not enough people reach it. Traffic is about four times what GA4 suggested and has doubled since September, but ~20 new people a week is still small.
2. **AI assistants are the main channel.** ChatGPT links brought 42% of new people, more than twice what every search engine together sent (17). Clear, factual pages that an assistant can quote are the cheapest growth available (MK-13, MK-20).
3. **Socials haven't driven visits yet.** Five posts, no tracked visits. That's normal at this size. Keep the accounts for launches and credibility, but don't spend outreach time there.
4. **Speed isn't the blocker it looked like.** The editor is fine; the landing page is just over the line; project pages respond slowly to clicks. It's a small v1.4.5 item, not a launch gate.
5. **The engine data can't pick an engine.** "Other" dominates. Add more engines to the picker (1.4.5-05) and make the first tutorial engine-neutral.
6. **The Russian-speaking share is real.** 21% of browsers. Find the source before acting on it (MK-21).

---

## 2. Positioning

From the [brand guide](../brand/README.md). Unchanged since August.

| | |
| --- | --- |
| **One-liner** | Free, zero-setup visual dialogue editor for game developers. |
| **Tagline** | Branching dialogue, forged in your browser. |
| **Proof line** | Free · No signup · Exports to any engine |
| **Primary audience** | Solo and small-team indie devs, narrative designers and game writers who want a visual tool and don't want to learn Ink or Yarn scripting. |
| **Secondary** | Visual-novel and interactive-fiction creators, RPG makers, modders, students, game-jam participants. |
| **The problem** | Branching dialogue is painful to write and to hand off. Docs and spreadsheets lose the structure; scripting languages shut out writers. |

### Why us

| Tool | What it's good at | Where we win |
| --- | --- | --- |
| Twine | Free, huge community | Engine export: Twine is built for HTML stories. |
| Ink, Yarn Spinner | Powerful, proven in shipped games | Visual: no scripting to learn. |
| articy:draft | Deep narrative database for studios | Price and weight: free, opens in a browser tab. |
| Arcweave | Browser graph, real-time collaboration, engine plugins | Free for commercial use; no account needed. |

**Don't claim** "Figma for dialogue", real-time collaboration, official engine plugins or "platform" until they exist. Say "exports JSON your engine can read."

### Messaging pillars

| Pillar | Proof to show | Where |
| --- | --- | --- |
| **Free and frictionless** | Open the site and be building in 30 seconds, no signup. | Landing hero, short clips, Reddit |
| **Exports to your engine** | JSON loading in Godot or Unity. | Engine communities, YouTube, docs |
| **See the whole conversation** | Before and after: messy doc vs clean graph. | Narrative-design communities, LinkedIn |
| **Local-first, cloud optional** | Works with no account; sign in only to sync. | FAQ, comparison page |

---

## 3. Goals

**North star: activated users per week.** Now about 3.

**Activated** = a person who fires `first_branch_created` **and** `preview_run` or `export_clicked`. After 1.4.5-03, loading the demo will no longer count as building a branch, so expect the number to drop by about a third (13 → 9 on the current data) before it grows.

| Milestone | Threshold | Now |
| --- | --- | --- |
| **M0: Baseline** | PostHog funnel and engine split in the Metrics sheet. | **Done** (6 Dec 2026) |
| **M1: Reach** | 50 people create a project in 30 days. | 27 |
| **M2: Activation** | 10 activated a week, four weeks running. | ~3 a week |
| **M3: Retention** | 25% of activated people come back after 7+ days. | 2 of 13; too early to read |
| **M4: Community** | Discord with 40+ members; first game jam. | Gated on M2 |
| **M5: First revenue** | Pro (cloud) beta; first 20 paying users. The core editor stays free. | Gated on M3 |

Check them at each monthly snapshot. Proposed supporting targets (yellow in the Metrics sheet): about 40 new people a week, p75 LCP ≤ 2.5 s everywhere, and "other" below 25% of exporters.

---

## 4. The plan: four moves, in order

### 1. Fix the numbers (now)

- Ship **v1.4.5**: the November sign-in fix (live on `main`, but missing from the changelog, so the app still reports v1.4.4) plus the three tracking fixes above (1.4.5-02 to 04).
- Add more engines to the export picker (1.4.5-05).
- Add an **email opt-in** for signed-in users (1.4.5-10). Today the privacy page says sign-in emails are used only to identify the account, so nobody on the user list can be emailed for anything but service messages. Off by default; offered in Settings and with a one-time prompt in the app, never by email.
- Create the PostHog dashboards with `scripts/posthog-dashboards.mjs` (1.4.5-06, MK-28).
- Lower priority: the GA4 clean-up (1.4.5-07) and the small speed pass (1.4.5-08, 09).

### 2. Be the answer when someone asks (now)

AI assistants already send the biggest share of new people. Give them better material:

- `/llms.txt` and a plain FAQ: free? commercial use? account needed? export format? where is my data? (MK-13)
- **Tutorial #1: reading the export in your engine.** A written guide and a video, with Godot and Unity code side by side (MK-14). It answers the objection the trailer script raises itself: "how will I use this in my engine?" It's engine-neutral because the data can't pick one engine yet.
- An honest comparison page: Dialogue Forge vs Twine, Ink, Yarn Spinner and Arcweave, saying when to use which (MK-20).

The research behind this, what a realistic ceiling for search and AI traffic looks like, and the full step list ordered by effort: [search-and-ai-discovery.md](search-and-ai-discovery.md).

### 3. Hand-acquire the first activated users (next)

Same playbook as August, now actually run:

- **10 personalized messages a week** to people building something with branching dialogue right now: itch.io creators, r/gamedev, engine Discords, Bluesky (MK-18). Templates and the CRM layout are in the archived workbook, sheets 8–9.
- **One useful post a month** in r/gamedev, r/IndieDev, r/interactivefiction and the top engine's subreddit, inside each community's rules (MK-19).
- **Founding Forgers** once outreach has produced about 10 activated users (MK-22).

### 4. Launch moments, once the basics work (gated)

In order: **trailer** (MK-16) → **itch.io page** (MK-17, with v1.5) → **Product Hunt and Show HN** (MK-23). Gate the big launches on two things: v1.4.5's tracking fixes are live, so the launch can be measured, and the trailer is done. A launch is one shot.

---

## 5. Channels

| Channel | Status | Job | Cadence | Next step |
| --- | --- | --- | --- | --- |
| Website | Live | Convert | — | FAQ, llms.txt, comparison page |
| ChatGPT and other assistants | Working: 42% of new people | Discovery | — | MK-13, MK-20 |
| Changelog + What's New | Live | Retain | Every release | Changelog entry for v1.4.5 |
| Email (opted-in users only) | **Not built** | Release news, feedback requests | Every release, at most | Opt-in first (1.4.5-10). Service messages only until then. |
| X | Live, 5 posts | Build in public | Every release, plus when there's something to show | Post every release clip |
| Bluesky | Live, 5 posts | Game-dev and IF community | Same as X | Same clips; reply more than you post |
| Instagram | Live, 5 posts | Short visual demos | Every release | Vertical cuts of each clip |
| YouTube | **Not created** | Tutorials, trailer, search | With each tutorial | Create it for MK-14 (MK-15) |
| LinkedIn | Not created | Credibility with studios | Occasional | Already sends a few visitors; low priority until v1.7 |
| itch.io | Not created | Discovery, devlogs, jams | Every release | Page with v1.5 (MK-17) |
| Reddit and Discords | — | Testers and feedback | 1 useful post a month each | MK-19 |
| Product Hunt, HN | — | One-off spike | Once | Gated (MK-23) |
| Own Discord | — | Community | — | Gated on 20+ engaged users (MK-24) |

**One recording, six formats.** Record one 30–90 s screen capture showing one feature. Cut it vertical for Reels, Shorts and TikTok, post natively on X and Bluesky, and reuse it in the release notes. The August workbook's sheet 7 has the full routine.

---

## 6. Every release is a marketing moment

Each release in the roadmap has a launch kit deliverable. The steps are in the **Release Checklist** sheet: changelog entry (it drives the What's New popup), one clip, posts, an itch.io devlog and one community post.

| Release (in order) | Angle | Who it's for |
| --- | --- | --- |
| v1.4.5 Sign-in & Tracking Fixes | Changelog only | Everyone |
| v1.5 Narrative Database | "Your cast, in one place." | VN and RPG writers |
| v1.6 Quest & Narrative Systems | "Quests and chapters, not just conversations." | RPG devs |
| v1.7 Collaboration Workspace | "Write with your team." | Small studios, co-writers |
| v1.8 Runtime Ecosystem | "Drop it into your engine." **The biggest launch on the roadmap.** | Engine communities, asset stores |
| v1.9 Analytics & QA | "Find the dead ends before your players do." | Narrative leads, QA |
| v2.0 AI Narrative Assistant | "Ship in more languages." | Teams localizing |

Releases have no target dates; they ship in this order (see decision 2 for a possible swap).

---

## 7. Measurement

| What | Source | Where it's recorded |
| --- | --- | --- |
| Funnel and north star | PostHog **Activation** dashboard | Metrics sheet, each snapshot |
| New people, sources, browser language | PostHog **Acquisition** dashboard | Metrics sheet |
| Engine split | PostHog Activation dashboard | Metrics sheet |
| Speed (LCP, INP) | PostHog → Web analytics → Web vitals | Metrics sheet; Release Checklist step 10 |
| Session recordings, rage clicks | Clarity (consenting visitors only) | As needed |
| Followers, GitHub stars | Each platform | Metrics sheet |

Both dashboards are created by [`scripts/posthog-dashboards.mjs`](../../scripts/posthog-dashboards.mjs). Take a snapshot about once a month: type the date in the Metrics sheet's next snapshot column, fill it from the dashboards, then check the milestones above.

---

## 8. Gated spend

None of these happens until its gate is met. The details from August still apply (archived workbook, sheets 12, 13 and 16).

| Move | Gate | Budget |
| --- | --- | --- |
| Paid ads test (Meta Reels) | D7 retention ≥ 15% and D30 ≥ 25% | $300–600 total, then stop and read the results |
| "One Conversation" game jam | 100 activated users and a Discord | Prizes are digital: spotlights, lifetime Pro |
| Pro (cloud) tier | M3 retention reached | ~$5–8 a month. The core editor and export stay free forever. |

---

## 9. Risks

| Risk | Mitigation |
| --- | --- |
| Solo bandwidth, plus other projects | No deadlines; work in the order above. One recording per feature, reused everywhere. Outreach in a fixed weekly slot when it's running. |
| Acting on wrong numbers | Ship the v1.4.5 tracking fixes before reading trends or launching. |
| The privacy page and PostHog disagree | 1.4.5-04 first; then check new events for `$geoip_*` properties. |
| Emailing users who never agreed to it | Only service messages until the opt-in ships (1.4.5-10); after that, opted-in users only, with an unsubscribe link in every email. |
| Community pushback on self-promotion | Help first, post rarely, follow each community's rules. |
| Building features nobody asked for | Go/no-go deliverables for v1.7 and v2.0; request counts in the Backlog sheet. |
| Devs pick tools with official engine plugins (Arcweave, Yarn Spinner, Ink) | Engine tutorial now (MK-14); bring v1.8 Runtime Ecosystem forward (decision 2). |

---

## 10. Open decisions

| # | Decision | Recommendation |
| --- | --- | --- |
| 1 | Which engine gets the first runtime? | Not yet: 7 of 10 exporters picked "other". Ship the longer engine list (1.4.5-05), then decide once about 30 people have exported. Make the first tutorial engine-neutral in the meantime. |
| 2 | Keep v1.7 Collaboration before v1.8 Runtime Ecosystem? | **Swap them** unless real team requests appear before v1.7 work starts. Runtimes help every user turn an export into a working game; real-time collaboration is expensive and is Arcweave's ground. |
| 3 | Brand colors: the guide's hex or the code's OKLCH? | Pick one before the trailer is filmed; see the note in [brand/README.md](../brand/README.md#color). |
| 4 | Where do portraits live for local projects? (blocks v1.5) | Cloud: Supabase Storage. Local: file references or IndexedDB. localStorage is too small for images. Decide before v1.5 starts. |
| 5 | Location data in PostHog | Turn it off to match the privacy page (1.4.5-04). If country data is worth having, change the privacy page first. |
