# Market and audience for a branching-dialogue tool for games (as of 24 December 2026)

*How these notes were made.* Labels: **DATA** = measured counts or survey results; **EXPERT OPINION** = analysts' or consultants' views; **VENDOR MARKETING** = figures an engine or tool maker publishes about itself. **OLD (>24 months)** = published before 24 Dec 2024. Where I queried a public source myself on 24 Dec 2026, the finding says "queried 24 Dec 2026":
- the Gamalytic public API (robots.txt allows all; cache timestamp 2026-12-24 14:00 UTC);
- Steam store search (robots.txt allows `/search/results`);
- itch.io browse pages (robots.txt blocks only `/search`, which I didn't use);
- the Discord public invite API (`/api/v*/invite` is allowed in robots.txt);
- the Bluesky public AppView API;
- the RedPulse subreddit tracker.

I didn't fetch Reddit itself: its robots.txt is `Disallow: /`. SteamDB returned HTTP 403 to automated fetches, so SteamDB figures here are second-hand. I didn't log in anywhere, post anything or use any paywalled content.

---

## 1. Engine market shares and trend, 2023 → 2026 (Steam, itch.io, jams, surveys, vendors)

### Takeaway
- **Steam releases:** Unity is still about half of all releases (≈49–51%).
- **Unreal:** it dominates revenue and AAA (≈20–28% of releases, ≈31% of units sold).
- **Godot is the fastest-growing engine:**
  - **Steam:** ≈1% of releases in 2020, ≈6–7% in 2025, 8.6% of unreleased games, and 17.4% of October 2026 Next Fest demos.
  - **GMTK jam:** it overtook Unity in 2026 (47% vs 34%).
- **Developer surveys:** results depend on who is sampled.
  - GDC's US/AAA-skewed sample shows Unreal > Unity and Godot at only ≈5–6%.
  - JetBrains' hobbyist-heavy sample shows Godot at 31% among hobbyists.

### Cited Findings

**Steam releases: analytics firms (DATA)**

**VGI / Sensor Tower, Big Game Engines Report 2025**
- Published Jan 2025; covers 2024. Sample: engine data for "over 13,000 games on Steam", counting only games with ≥1,000 lifetime units.
- **Share of 2024 Steam releases:** Unity 51%, Unreal 28%, Godot 5%, GameMaker 4%, Ren'Py 2%, other (mostly custom) 10%.
- **Share of units sold in 2024:** other/custom 41%, Unreal 31%, Unity 26%, Godot 1%, GameMaker 1%, Ren'Py ≈0%.
- Godot, RPG Maker, GameMaker and similar engines are "just over 10% of all games released, but barely 2% of the actual units sold."
- Custom engines fell from 71% of releases (2012) to 13% (2024).
- Small public engines' growth: "Over 2/3 of the growth since 2020 has been driven by Godot."
- Source: [VGI report PDF (Sensor Tower)](https://app.sensortower.com/vgi/assets/reports/The_Big_Game_Engines_Report_of_2025.pdf); [Sensor Tower blog, Jan 2025](https://sensortower.com/blog/the-big-game-engines-report-of-2025).
- Caveat: VGI's engine detection is its own "estimations and tagging". The ≥1,000-unit filter drops the long tail, where Godot is relatively strong.

**GameDiscoverCo engine scan (Simon Carless, 17 Mar 2026)**
- Sample: "over 33,000 Steam games", using an adapted SteamDB (xPaw) file-structure detector. It includes all games with over $500k lifetime revenue, thousands of others, and all free games or games with free demos.
- **Godot:** 0.9% of scanned games (2020) → 7.1% (2025), and 8.6% of unreleased games.
- **Unity:** "regularly 50–51%" of released games, dipping to 49.4% in 2025.
- **Unreal:** ≈15% (2020) → ≈20% (2025), and ≈18.5% of unreleased games.
- "No obvious engine": 27% (2017) → 13% (2025). GameMaker lost ≈2 points of share.
- Games with over $500k revenue: Unity 53.7%, Unreal 22.5%, Godot 4.1%.
- Source: [GameDiscoverCo newsletter](https://newsletter.gamediscover.co/p/hows-pc-game-engine-usage-changing).
- Caveat: the sample is biased toward big earners and free or demo games.

**GameDiscoverCo, Steam Next Fest demos (DATA)** (reported 10 Nov 2026)

| Festival | Unity | Godot | Unreal | Unknown |
|---|---|---|---|---|
| February 2026 | 52.2% | 9.0% | 17.9% | not given |
| June 2026 | not given | 12.6% | not given | 12.9% |
| October 2026 (>7,000 demos) | 45.9% | 17.4% | 12.3% | 17.7% |

- Top 100 October demos by peak concurrent players: Unity 53%, Unreal 28%, Godot 6%.
- Top 1,000 by peak concurrent players: Godot 12%.
- "The lower a game ranks by CCU, the higher the share of Godot and unknown engines."
- Sources: [Game Dev Reports summary of GameDiscoverCo](https://gamedevreports.substack.com/p/gamediscoverco-ai-and-game-engines); the February figure is from [indiegame.com citing GameDiscoverCo](https://indiegame.com/en/archives/22795?amp=1).
- Caveat: detection misses frameworks such as Three.js.

**Godot Foundation figures (VENDOR, Godot's own blog; SteamDB-derived)**
- Godot games released on Steam: 375 (2023), 819 (2024), 1,229 (2025).
- Clay John calls this "strong signs of exponential growth". He says the data "is approximate, and it can change when SteamDB updates their algorithm."
- Sources: [Godot blog "Godot usage and engine growth", Clay John, 6 May 2026](https://godotengine.org/article/godot-growth-stats-2026/) (its charts are images); the per-year counts are as reported by [GamesRadar](https://www.gamesradar.com/games/roguelike/steam-stats-for-slay-the-spire-2s-engine-godot-show-strong-signs-of-exponential-growth/) and [80.lv](https://80.lv/articles/godot-sees-major-growth-in-adoption-in-recent-years-report-says).
- My calculation: 1,229 ÷ 20,451 Steam games in 2025 (Gamalytic) ≈ **6.0%**, consistent with GameDiscoverCo's 7.1% of its scanned sample.

**SteamDB technology pages**
- SteamDB returned 403 to my fetches, so I have no first-hand SteamDB per-engine counts for Unity, Unreal, Ren'Py or RPG Maker in 2025–2026 ([SteamDB tech](https://steamdb.info/tech/)).
- One aggregator (Ziva) claims 618 → 1,500 → 2,864 Godot titles for "2023–24 / 2024–25 / 2025–26". This is unverified and uses a non-calendar window, so treat it as weak.

**itch.io "made with" counts (DATA, queried 24 Dec 2026, all-time)**

| Engine or tool | Projects tagged "made with" |
|---|---|
| Unity | 394,844 |
| Godot | 182,242 |
| Construct | 60,503 |
| GameMaker | 30,672 |
| Twine | 24,884 |
| GDevelop | 23,300 |
| Unreal Engine | 13,291 |
| Ren'Py | 13,067 |
| bitsy | 12,797 |
| RPG Maker | 11,553 |
| PICO-8 | 10,657 |
| LÖVE | 3,865 |
| Pygame | 2,383 |
| TyranoBuilder | 1,208 |

- Excluding jam entries: Unity 265,428, Godot 99,238, Ren'Py 8,315.
- Sources: [itch.io made-with-unity](https://itch.io/games/made-with-unity), [made-with-godot](https://itch.io/games/made-with-godot), [made-with-renpy](https://itch.io/games/made-with-renpy), [made-with-twine](https://itch.io/games/made-with-twine), [exclude-jam/made-with-godot](https://itch.io/games/exclude-jam/made-with-godot).
- My calculations:
  - **Jam games:** Godot ≈83,004 vs Unity ≈129,416, so Godot is 39% of Godot+Unity jam games.
  - **Outside jams:** Godot is ≈37% of Unity's count.
- Caveats:
  - "Made with" is optional and self-declared.
  - Counts are inflated by the late-2026 surge of new pages (section 2).
  - **Conflict:** Godot's own May 2026 post reported a manual count of ≈36,000+ Godot titles on itch.io as of Feb 2026 ([Automaton](https://automaton-media.com/articles/newsjp/20260507-441607/); [search summary of the Godot post](https://godotengine.org/article/godot-growth-stats-2026/)). That is far below the 182k I saw. I can't reconcile the two: the definitions may differ, or 2026 uploads may have inflated the count. Trust the itch.io live count for "pages tagged", and treat both numbers as upper and lower bounds.

**GMTK Game Jam engine shares (DATA, organiser figures)**
- **2026:** Godot 47% (~4,910 games), Unity 34% (~3,602), GameMaker 5% (498), Unreal 3% (319), other 11%. Unity had been "most used for the previous nine years straight." Godot's share by year: 16% (2022), 19% (2023), 37% (2024), 39% (2025), 47% (2026). Source: [Game World Observer, 29 Jul 2026, citing GMTK's Bluesky post](https://gameworldobserver.com/2026/07/29/unity-is-no-longer-the-leader-godot-has-become-the-most-popular-engine-at-gmtk-game-jam-2026).
- **2025:** Unity 41%, Godot 39%, other or no engine 11%, GameMaker 5%, Unreal 4%. Sources: [GMTK Bluesky post (via search summary)](https://bsky.app/profile/gamemakerstoolkit.com/post/3lvkrymak5s26); Carless cites "39% of GMTK Jam 2025 games… up from 13% in 2021" ([GameDiscoverCo](https://newsletter.gamediscover.co/p/hows-pc-game-engine-usage-changing)).

**Global Game Jam jammer surveys (weak, second-hand)**
- 2025: Unity 64%, Godot 20%, Unreal 11%, GameMaker 3%.
- 2026: Unity 56%, Godot 29%, Unreal 9%, GameMaker 2%.
- Both come from blog or aggregator summaries ([search summaries; e.g. Substack "A Free Game Engine Is Taking the Power Back"](https://recognizingpatterns.substack.com/p/a-free-game-engine-is-taking-the)), not GGJ's own publication. Treat as unverified.
- Godot's own post says GGJ shows "consistent growth" for Godot, with a lower share than GMTK ([Godot blog](https://godotengine.org/article/godot-growth-stats-2026/)).

**Developer surveys: GDC (DATA)**

**GDC 2025 State of the Game Industry**
- Published Jan 2025. Sample: over 3,000 developers, 86 countries, 58% in the US.
- Primary engine: Unity 32%, Unreal 32% (both 33% in 2024), proprietary 13%, Godot 4%, multiple/other 8%, N/A 10%.
- Source: [GDC 2025 report PDF (InvestGame mirror)](https://investgame.net/wp-content/uploads/2025/03/0794a269-d5c4-4994-9bcf-8c5730d0815e_2025_GDC_State_of_the_Game_Industry_report-1.pdf).

**GDC 2026 report (January 2026)**
- Sample: over 2,300 respondents, ±3% margin of error.
- Primary engine: Unreal 42%, Unity 30%, proprietary 19%, Godot ≈5% (read from an unlabeled chart).
- Unreal is 59% at AA studios and 47% at AAA.
- Newer indie studios: Godot 11%. Older indie studios: Unity 54%.
- Sources: [GDC article](https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/); [report PDF (InvestGame)](https://investgame.net/wp-content/uploads/2026/01/2026-01-29-dec052f4_d88e_48ce_9f83_a18ce2f2a6e5_541400_GDC26_PDF_SOTI_Report.pdf).

**GDC State of the Game Industry, November 2026**
- Sample: more than 2,600 professionals from 69 countries; the engine question went only to developers (~1,200).
- Unreal 35% (from 42%), Unity 28% (from 30%), proprietary 23% (from 19%), Godot 6% overall.
- Godot is 11% at indie studios (from 7%).
- Sources: [GDC page](https://gdconf.com/state-of-the-game-industry-november-2026/); [Game Dev Reports summary, 19 Nov 2026](https://gamedevreports.substack.com/p/gdc-the-state-of-the-game-industry-52b).
- **Caveat:** the sample shifted toward the US (63%, from 54%) and AAA (36%, from 31%). Year-on-year changes partly reflect who answered.
- **Sources disagree on the Godot figure:**
  - GDC's page says "11% of respondents work at indie studios using" Godot.
  - Game Dev Reports gives 6% overall and 11% among indie-studio employees.
  - I trust Game Dev Reports' reading because it separates the overall share from the indie subgroup.

**Developer surveys: JetBrains, Stack Overflow, Godot (DATA)**

**JetBrains State of Game Development 2025** (multi-select; respondents: 75% hobbyist, 22% mid-size/indie, 4% AAA)

| Engine | AAA | Mid-size/indie | Hobbyist |
|---|---|---|---|
| Unity | 64% | 63% | 57% |
| Unreal | 55% | 38% | 28% |
| Godot | 19% | 18% | 31% |
| GameMaker | 7% | 3% | 5% |

- Changes from 2024: Godot among hobbyists rose from 9% to 31%; Unreal among AAA rose from 33% to 55%.
- Sample size isn't given on the landing page.
- Sources: [JetBrains State of GameDev 2025](https://lp.jetbrains.com/the-state-of-gamedev-2025/); [JetBrains blog, 29 Jan 2026](https://blog.jetbrains.com/dotnet/2026/01/29/game-dev-in-2025-excerpts-from-the-state-of-game-development-report/).

**Stack Overflow Developer Survey 2025**
- GDScript (Godot's language) is used by 3.3% of all respondents and 2.9% of professional developers.
- I couldn't find engine rows (Unity/Unreal/Godot) on the truncated page.
- Source: [SO 2025 Technology](https://survey.stackoverflow.co/2025/technology).

**Godot Community Poll 2025** (run by the Godot Foundation; self-selected Godot users)
- 9,661 respondents: 86.8% hobbyist, 71.5% solo, 25.3% in teams of 2–5.
- 57.1% previously used Unity, 23.8% Unreal, 19.4% GameMaker.
- GDScript 77.9%, C# 16.4%.
- Export targets: Windows 95.8%, Linux 68.4%, Web 42.6%.
- Sources: [Ziva summary](https://ziva.sh/blogs/godot-community-poll-2025); [raw form analytics](https://docs.google.com/forms/d/e/1FAIpQLScKWGJoLEeNW1qrsDfZRfk7gHultapacH5ZhQmo9XRZADW1IQ/viewanalytics).

**Vendor figures (VENDOR MARKETING)**
- **Godot:** each release reaches "the 2ish million download mark". The community "doubled in size in the last couple of years" but growth "appears to be slowing down in the last year." Its tracking covers mainly English-language networks, excludes Discord and doesn't track China. Source: [Godot blog](https://godotengine.org/article/godot-growth-stats-2026/).
- **Unity 2026 Game Development Report (Mar 2026):**
  - Based on a survey of 300+ developers plus ecosystem data said to cover ~5 million developers ([Digital Today](https://www.digitaltoday.co.kr/en/view/34682/unity-releases-2026-game-development-report)).
  - 64% of studios with 10–49 staff are focusing on smaller projects. 62% use AI for coding, 44% use AI "for writing and narrative design", and 5% don't use AI ([Wccftech](https://wccftech.com/unity-2026-game-development-report-points-to-smaller-teams-making-games-in-less-time-with-ai/)).
  - Third-party "monthly active creator" figures for Unity (1.3M / 2.7M / 3.2M) conflict, and I couldn't trace any of them to Unity, so they are excluded.

### Inferences
- **The engines that matter most for indie narrative games:** for the solo and small-team segment (Steam's long tail, itch.io, jams), it's Unity first and Godot second, and the gap is closing fast. Godot overtakes Unity in jams before commercial releases, which suggests a pipeline effect: jam and hobbyist users later ship commercial games. GameDiscoverCo's 8.6% unreleased share and 17.4% of Next Fest demos are leading indicators.
- **Unreal** matters mostly for AA/AAA and for high-revenue games, less for the solo and small-team narrative segment.
- **Ren'Py and RPG Maker** are small shares of all Steam releases (Ren'Py ≈2% in 2024) but central to visual novels and RPGs. Twine is a sizable itch.io community: ≈25k projects, more than Ren'Py's ≈13k.
- **GDC vs JetBrains/GMTK:** these aren't contradictory. They sample different people (US/AAA professionals vs hobbyists and jammers).

### Gaps
- No first-hand SteamDB per-engine yearly counts (403). No full-year 2025 VGI engine report found: only the Jan 2025 edition, covering 2024.
- Engine shares among *narrative* games specifically (for example the Visual Novel or Choices Matter tags crossed with engine) were not found. Gamalytic's API doesn't expose engine.
- No official GGJ 2026 engine survey found; second-hand only.
- Stack Overflow 2025 engine rows not found on the public page.

---

## 2. Indie releases per year: Steam 2024, 2025, 2026 to date; itch.io

### Takeaway
- **Steam releases:** ≈19,000 in 2024, ≈20,000–21,400 in 2025 (counts vary by tracker), and ≈34,800–35,200 in 2026 to date. 2026 is up ≈65–72% on 2025, the biggest jump on record, driven largely by low-effort and AI-assisted releases.
- **Steam Indie tag:** about half of releases through 2025 and 60% in 2026.
- **itch.io:** ≈1.97 million game pages in total. New pages per day roughly doubled from Aug to Oct 2026 (≈3,000 → 6,000–8,000), but downloads and purchases did not.

### Cited Findings

**Steam: 2024 (DATA)**
- Press counts: "nearly 19,000" (TechSpot, PC Gamer), "19,000" (Kotaku), "over 18,000" (Tom's Hardware), as compiled by Zukowski ([How To Market A Game, 8 Jan 2026](https://howtomarketagame.com/2026/01/08/how-many-games-were-released-in-2025/)).
- Gamalytic (queried 24 Dec 2026) gives **17,315** for 2024 ([Gamalytic API](https://api.gamalytic.com/steam-games/list?limit=1&date_min=1704067200000&date_max=1735689599999)). It is lower probably because it excludes games Valve has since removed. Zukowski notes trackers differ because of how they handle removed games.

**Steam: 2025 (DATA)**
- SteamDB live counts during the year: 19,112 as of 13 Dec 2025 ([SteamDB on X, 12–13 Dec 2025](https://x.com/SteamDB/status/1999420488271937702)).
- Full-year counts, as compiled by Zukowski ([How To Market A Game](https://howtomarketagame.com/2026/01/08/how-many-games-were-released-in-2025/)):

| Tracker | 2025 Steam releases |
|---|---|
| GameDiscoverCo | 20,558 |
| Gamalytic | 20,353 |
| VGI (Zukowski's choice) | 20,282 |
| SteamDB | 20,008 |

- Zukowski: 2025 growth was +11%, "the third-lowest since Steam Direct began".
- Later counts, Dec 2026: SteamDB 21,167 ([indietooling.com, 5 Dec 2026](https://indietooling.com/posts/steam-releases-30000-games-2026)); Gamalytic **20,451** (queried 24 Dec 2026, [API](https://api.gamalytic.com/steam-games/list?limit=1&date_min=1735689600000&date_max=1767225599999)).
- Nearly half of 2025's releases have fewer than 10 reviews ([SteamDB on X](https://x.com/SteamDB/status/1999420488271937702)).

**Steam: 2026 to date (DATA)**
- SteamDB: 30,527 as of 4 Dec 2026 ([indietooling.com](https://indietooling.com/posts/steam-releases-30000-games-2026)).
- SteamDB: 34,823 by ≈21 Dec 2026 ([TalkEsport](https://www.talkesport.com/news/steam-replay-2026-new-games-playtime/); [Geekiki](https://geekiki.com/blog/steam-recorde-34823-lancamentos-2026-43-7-ia-generativa?lang=en)).
- Gamalytic: **35,212** (queried 24 Dec 2026; the window runs to 31 Dec, so it may include a few scheduled releases).
- Including demos and DLC, Alinea projects ≈80,000 releases in 2026 vs ≈47,000 in 2025. October 2026 had 11,950 releases of all types ([indietooling.com, citing Alinea via Game Dev Reports](https://indietooling.com/posts/steam-releases-30000-games-2026)).
- Generative-AI disclosure among 2026 releases: 43.7% ([Geekiki](https://geekiki.com/blog/steam-recorde-34823-lancamentos-2026-43-7-ia-generativa?lang=en)) vs 40.6% as of 1 Dec (search summaries). These are second-hand. AI-disclosing releases rose from ≈40 a month in early 2025 to ≈230 in Nov 2026 ([indietooling.com](https://indietooling.com/posts/steam-releases-30000-games-2026)).
- **Sources disagree:** "230 a month" doesn't fit with "≈40% of 30k". These are likely different definitions or sources. Both are second-hand.

**Steam: indie share (DATA, Gamalytic "Indie" tag, queried 24 Dec 2026)**

| Year | Indie-tagged releases | Share of all releases |
|---|---|---|
| 2022 | 5,413 | 49.3% |
| 2023 | 5,891 | 45.8% |
| 2024 | 8,488 | 49.0% |
| 2025 | 10,554 | 51.6% |
| 2026 | 21,134 | 60.0% |

**Steam economics (DATA via secondary)**
- Median 2026 release earns ≈US$1,728 (≈US$15,000 in 2016). The top 1% of games take 84.6% of revenue ([indietooling.com, citing Alinea / Totally Human Media](https://indietooling.com/posts/steam-releases-30000-games-2026)).

**Zukowski's view (EXPERT OPINION, Jan 2026)**
- Steam may be entering "concave-down growth".
- He found no evidence of an AI flood in 2025. 2026's data contradicts that for 2026.
- He argues indies should make smaller, quicker games.
- Source: [How To Market A Game](https://howtomarketagame.com/2026/01/08/how-many-games-were-released-in-2025/).

**itch.io (DATA)**
- Pages created per day rose from ≈3,000 (Aug 2026) to "regularly surpassing 6,000" and nearly 8,000 (Oct 2026). itch.io says "the number of downloads and purchases has *not* doubled." Source: [Game Developer, 2 Nov 2026, citing itch.io's Bluesky](https://www.gamedeveloper.com/pc/number-of-game-pages-doubles-on-itch-io-as-ai-clones-flood-the-store).
- Total game pages:
  - ≈1,772,099 in early Nov 2026, with 432,180 under the "No AI" filter ([Game Developer](https://www.gamedeveloper.com/pc/number-of-game-pages-doubles-on-itch-io-as-ai-clones-flood-the-store));
  - **1,972,166** on 24 Dec 2026 ([itch.io/games](https://itch.io/games), queried).
- AI disclosure on itch.io is optional.

### Inferences
- Through 2025, Steam grew modestly (≈+10–18% a year). 2026 is an anomaly driven by volume rather than more serious developers: revenue per release keeps falling, and 40%+ of releases disclose AI.
- For estimating the human, serious-indie audience, 2025 (≈20k Steam releases, ≈10.5k Indie-tagged) is a cleaner baseline than 2026.
- itch.io's page count is no longer a reliable proxy for creators after Aug 2026.

### Gaps
- itch.io publishes no yearly uploads or unique-creator counts. Browse pages can't be filtered by year.
- No tracker publishes "unique developers releasing on Steam per year". It could be derived from Gamalytic's developer fields but wasn't attempted.

---

## 3. Games with branching dialogue: tag proxies (Steam, itch.io, Ren'Py, visual novels)

### Takeaway
- **Size of the branching-narrative segment:** releases tagged Choices Matter, Multiple Endings, Visual Novel or Interactive Fiction make up a stable **≈23–24% of Steam releases**: ≈2,965 games in 2023, 3,989 in 2024, 4,913 in 2025 and 7,551 in 2026 (21.4%).
- **Trend:** "Choices Matter" is the fastest-growing of these tags. Its share of releases rose to 11.5% in 2026.
- **itch.io all-time:** ≈62k visual novels and ≈50k interactive-fiction pages.

### Cited Findings

**Steam: yearly releases by tag (DATA, Gamalytic API, queried 24 Dec 2026, user tags)**
Source: [Gamalytic API, e.g. Visual Novel](https://api.gamalytic.com/steam-games/list?limit=1&tags=Visual%20Novel). Each cell is the number of releases, with the share of that year's releases in brackets.

| Tag | 2022 | 2023 | 2024 | 2025 | 2026 YTD | All-time |
|---|---|---|---|---|---|---|
| All games | 10,990 | 12,862 | 17,315 | 20,451 | 35,212 | 144,450 |
| Choices Matter | 1,123 (10.2%) | 1,376 (10.7%) | 1,818 (10.5%) | 2,186 (10.7%) | 4,065 (11.5%) | 13,118 |
| Multiple Endings | 1,047 (9.5%) | 1,246 (9.7%) | 1,698 (9.8%) | 2,107 (10.3%) | 3,305 (9.4%) | 11,616 |
| Visual Novel | 1,263 (11.5%) | 1,499 (11.7%) | 1,926 (11.1%) | 2,367 (11.6%) | 3,120 (8.9%) | 13,670 |
| Interactive Fiction | 718 (6.5%) | 793 (6.2%) | 1,083 (6.3%) | 1,394 (6.8%) | 1,874 (5.3%) | 7,242 |
| Story Rich | 2,245 (20.4%) | 2,638 (20.5%) | 3,482 (20.1%) | 4,077 (19.9%) | 5,719 (16.2%) | 24,913 |
| RPG | 2,110 (19.2%) | 2,658 (20.7%) | 3,475 (20.1%) | 3,929 (19.2%) | 6,030 (17.1%) | 26,954 |
| Dating Sim | 575 (5.2%) | 708 (5.5%) | 1,001 (5.8%) | 1,064 (5.2%) | 1,348 (3.8%) | 5,994 |
| Text-Based | 505 | 591 | 753 | 920 | 1,693 | 5,647 |

**Steam: union of the four branching tags (DATA, my inclusion–exclusion over Gamalytic intersections)**
The four tags are Choices Matter, Multiple Endings, Visual Novel and Interactive Fiction.

| Year | Games with at least one tag | Share of releases |
|---|---|---|
| 2023 | 2,965 | 23.1% |
| 2024 | 3,989 | 23.0% |
| 2025 | 4,913 | 24.0% |
| 2026 YTD | 7,551 | 21.4% |

- Overlaps in 2025: Choices Matter ∩ Visual Novel 825; Choices Matter ∩ Multiple Endings 998; Visual Novel ∩ Interactive Fiction 787. All four tags: 261.

**Steam: all-time counts from store search (DATA, queried 24 Dec 2026, Games category)**
- Choices Matter 19,498; Multiple Endings 16,802; Visual Novel 13,163; Interactive Fiction 9,685; Story Rich 35,725; RPG 39,079; Dating Sim 4,220; Indie 114,323; all games 199,948.
- Source: [Steam store search, e.g. tag 6426](https://store.steampowered.com/search/?tags=6426&category1=998).
- Caveat: store search includes "coming soon" pages (199,948 vs Gamalytic's 144,450), and adult-only content may be hidden from logged-out users. Use Gamalytic for released-game counts.

**Visual novels and Ren'Py (DATA)**
- Ren'Py was ≈2% of 2024 Steam releases and ≈0% of units sold ([VGI](https://app.sensortower.com/vgi/assets/reports/The_Big_Game_Engines_Report_of_2025.pdf)).
- 1,458 Visual Novel-tagged Steam releases in 2025 per one analysis ([Steam Page Analyzer](https://www.steampageanalyzer.com/niches/visual-novel)). Gamalytic gives 2,367; the difference is in methods.
- Volume publishers inflate the visual-novel counts: Bully Revenge Studios released 138 adult visual novels in 2025 ([How To Market A Game](https://howtomarketagame.com/2026/01/08/how-many-games-were-released-in-2025/)).

**itch.io (DATA, queried 24 Dec 2026, all-time, includes jam entries unless noted)**
- Visual Novel genre: **62,491** (42,206 excluding jam entries). An earlier undated snapshot showed 33,245, so the count roughly doubled through the 2026 upload surge.
- Interactive Fiction genre: **50,433**.
- RPG genre: 71,784.
- Tags: Story Rich 31,578; Text-based 17,370; Multiple endings 14,958; Dating Sim 6,158; Choices Matter 2,205.
- Tools: made with Ren'Py 13,067; made with Twine 24,884; made with TyranoBuilder 1,208.
- Sources: [genre-visual-novel](https://itch.io/games/genre-visual-novel), [tag-interactive-fiction](https://itch.io/games/tag-interactive-fiction), [tag-multiple-endings](https://itch.io/games/tag-multiple-endings).

### Inferences
- A conservative size for the "branching narrative" segment on Steam is **≈5,000 releases in 2025** (24% of releases), or 2,000–2,400 per individual tag.
- "Story Rich" and "RPG" are broader, ≈20% each, and many such games also have dialogue trees.
- The narrative share held steady (≈23–24%) through 2023–2025. 2026's dip in share reflects the flood of non-narrative releases (survivors-likes, AI-assisted games), not fewer narrative games: the absolute number still rose 54%.
- On itch.io, interactive fiction and visual novels together are ≈110k pages (overlapping), ≈5–6% of all pages. Many are text-first tools users (Twine, Ren'Py, ink).

### Gaps
- Tag-by-engine crossovers (for example the share of Visual Novel-tagged games built in Unity, Godot or Ren'Py) weren't available.
- No source measures "games that contain branching dialogue" directly. Tags are community-applied, capped at 20 per game, and noisy.
- SteamDB's per-year tag pages were not reachable (403).

---

## 4. Game jams: participants and entries, 2025–2026, including narrative jams

### Takeaway
- **Biggest online jam:** GMTK, with ≈10.5k entries in 2026 (up from 6.7k in 2023), now Godot-first.
- **Biggest in-person jam:** Global Game Jam, with ≈35–39k jammers a year.
- **Brackeys Game Jam** still runs twice a year with ≈1.4–2.3k entries. Ludum Dare 59 had ≈1.6k games.
- **Narrative competitions are small but dedicated:** IFComp 2025 had 85 entries, Spring Thing 2026 had 22, and visual-novel jams range from tens to ~200 entries.

### Cited Findings

**General jams (DATA)**

| Jam | Year | Entries | Source |
|---|---|---|---|
| GMTK Game Jam | 2023 | 6,677 | [itch.io/jam/gmtk-2023](https://itch.io/jam/gmtk-2023) |
| GMTK Game Jam | 2024 | 7,509 | [itch.io/jam/gmtk-2024](https://itch.io/jam/gmtk-2024) |
| GMTK Game Jam | 2025 | 9,512 | [itch.io/jam/gmtk-2025](https://itch.io/jam/gmtk-2025) |
| GMTK Game Jam | 2026 (22–26 Jul) | 10,503, with 223,337 ratings | [itch.io/jam/gmtk-jam-2026](https://itch.io/jam/gmtk-jam-2026) |
| Brackeys Game Jam | 2024.2 | 1,471 | [itch.io/jam/brackeys-12](https://itch.io/jam/brackeys-12) |
| Brackeys Game Jam | 2025.1 | 2,150 | [itch.io/jam/brackeys-13](https://itch.io/jam/brackeys-13) |
| Brackeys Game Jam | 2025.2 | 2,264 | [itch.io/jam/brackeys-14](https://itch.io/jam/brackeys-14) |
| Brackeys Game Jam | 2026.1 | 1,421 | [itch.io/jam/brackeys-15](https://itch.io/jam/brackeys-15) |
| Brackeys Game Jam | 2026.2 | 2,233 | [itch.io/jam/brackeys-16](https://itch.io/jam/brackeys-16) |
| Ludum Dare 59 "Signal" | 17–20 Apr 2026 | 1,637 games (367 Compo, 1,208 Jam) | [ldj.am/59](https://ldj.am/59) |

- GMTK 2025: the itch.io page shows 9,512 entries, while GMTK's own post reportedly cited 9,724. The difference is likely removed or disqualified entries ([search summary](https://bsky.app/profile/gamemakerstoolkit.com/post/3lvkrymak5s26)).
- Ludum Dare 59: Wikiwand lists 1,592 submissions and 2,947 sign-ups, a different count.

**Global Game Jam (DATA, partly second-hand)**
- **2025:** 35,371 registered participants, 795 sites, 97 countries, 12,098 games ([GamesMarket](https://www.gamesmarket.global/ggj2025-more-than-35000-jammers-joined-the-2025-global-game-jam-8234d329cc449b3bc5ac341298dfdd0e/); [Wikipedia](https://en.wikipedia.org/wiki/Global_Game_Jam)).
- **2026 (26 Jan – 1 Feb):** organisers said the jam "typically" has ≈40,000 participants across ≈800 sites in 100+ countries and would pass 500,000 lifetime participants ([Pocket Gamer.biz](https://www.pocketgamer.biz/global-game-jam-aims-to-surpass-500000-lifetime-participants-ahead-of-2026-event)).
- **2026 final totals:** I found no official figure. One aggregator claims 39,197 jammers, 824 sites and 9,874 games (unverified).

**Steam Next Fest** (not a jam, but a comparable indie event): October 2026 had more than 7,000 demos ([Game Dev Reports](https://gamedevreports.substack.com/p/gamediscoverco-ai-and-game-engines)).

**Narrative jams and competitions (DATA)**
- **IFComp 2025:** 85 entries, 33 parser and 52 choice/hypertext. Inform 7 (Glulx) accounted for 21. The parser-to-choice ratio has been ≈2:3 since Twine arrived in 2013. The winner, *Detritus*, was a Twine game. Sources: [intfiction.org dev-system post, 19 Oct 2025](https://intfiction.org/t/ifcomp-2025-games-by-development-system-belated-post/77360); [IFWiki](https://www.ifwiki.org/IFComp).
- **IFComp 2026:** the total wasn't found. The winner was *SCAVS* (David Hunter) ([IFComp 2026](https://ifcomp.org/comp/2026)). A "playable in the UK" subset lists 57 games because of Online Safety Act geoblocking, and there is a new rule on generative AI ([IFComp rules](https://ifcomp.org/rules/)).
- **Spring Thing 2026:** 22 entries, 19 in the Main Festival and 3 in the Back Garden ([Spring Thing 2026](https://www.springthing.net/2026/play.html)).
- **Visual-novel and narrative jams on itch.io:**

| Jam | Entries | Source |
|---|---|---|
| NaNoRenO 2025 | 182 | [itch.io/jam/nanoreno-2025](https://itch.io/jam/nanoreno-2025) |
| NaNoRenO 2026 | 94 | [itch.io/jam/nanoreno-2026](https://itch.io/jam/nanoreno-2026) |
| Yuri Game Jam 2025 | 92 | [itch.io/jam/yuri-game-jam-2025](https://itch.io/jam/yuri-game-jam-2025) |
| inkJam 2025 | 16 | [itch.io/jam/inkjam-2025](https://itch.io/jam/inkjam-2025) |
| Godot Wild Jam #90 (engine-specific, Feb 2026, for scale) | 129 | [itch.io/jam/godot-wild-jam-90](https://itch.io/jam/godot-wild-jam-90) |

### Inferences
- Jam volume across GMTK, Brackeys, Ludum Dare and GGJ is roughly **25–30k games a year** from ≈60–80k participants. These are rough sums, and participants overlap.
- GMTK's Godot majority makes jams the clearest Godot-first audience.
- Narrative-specific competitions are small: tens to low hundreds of entries.
- NaNoRenO halved from 2025 to 2026. This is one data point and could reflect jam-specific factors.

### Gaps
- itch.io "joined" counts for GMTK and Brackeys didn't parse from the pages, so participant numbers are missing.
- No official GGJ 2026 totals or GGJ engine survey found.
- IFComp 2026 entry count not found.
- Spooktober VN Jam and O2A2 slugs not found.
- No count of narrative-themed jams per year.

---

## 5. Narrative designers and game writers as a group

### Takeaway
- **Share of GDC respondents:** narrative/writing work was 17% of GDC 2025 respondents (multi-select), up from 14% in 2024 and the fastest-growing role. That implies a large minority of professional developers do some writing.
- **Layoffs:** narrative staff were the role hit hardest (19% laid off).
- **Tool use:** no independent survey of narrative tool use exists. The only data points are Unity's vendor survey (44% use AI for writing and narrative design) and IFComp's development-system counts.

### Cited Findings

**GDC role data (DATA)**
- **GDC 2025:** job roles were multi-select. Game Design 35%, Programming 34%, Production 31%, Visual Arts 20%, Business 19%, **Narrative/Writing 17%**, Community/Marketing 14%, QA 11%, Audio 10%.
  - "Game narrative jobs have seen the most year-on-year growth, going from 14% of developers in 2024 to 17%."
  - Layoff rate by role: **Narrative 19%** (the highest), Visual Arts 16%, Production 16%, Programming 12%, Game Design 9%, Business 6%. The overall rate was 11%.
  - Source: [GDC 2025 report PDF](https://investgame.net/wp-content/uploads/2025/03/0794a269-d5c4-4994-9bcf-8c5730d0815e_2025_GDC_State_of_the_Game_Industry_report-1.pdf).
- **GDC January 2026:** single primary role. "Game design (including narrative)" is 22%; no separate narrative share is given. 63% of game design and narrative respondents view generative AI negatively. Sources: [GDC 2026 PDF](https://investgame.net/wp-content/uploads/2026/01/2026-01-29-dec052f4_d88e_48ce_9f83_a18ce2f2a6e5_541400_GDC26_PDF_SOTI_Report.pdf); [GDC article](https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/).
- **GDC November 2026:** designers, including narrative, are among the largest groups, and 65% of game designers are negative on generative AI ([Game Dev Reports](https://gamedevreports.substack.com/p/gdc-the-state-of-the-game-industry-52b)).

**Unity 2026 report (VENDOR MARKETING)**: 44% of 300+ surveyed developers use AI "for writing and narrative design" ([Wccftech](https://wccftech.com/unity-2026-game-development-report-points-to-smaller-teams-making-games-in-less-time-with-ai/)). That is a self-interested sample of Unity users.

**IGDA (DATA)**
- The IGDA skipped its Developer Satisfaction Survey in 2025 because of funding, leaving a multi-year gap ([GamesBeat IGDA interview](https://gamesbeat.com/the-issues-game-developers-are-facing-in-2025-igda-interview)).
- The last edition is the 2023 survey, released May 2024 — **OLD (>24 months)** ([IGDA DSS](https://igda.org/resources-archive/developer-satisfaction-survey/)).
- The IGDA Game Writing SIG jobs page has "catalogued 189 positions" (date unclear) ([game-writing.com/jobs](https://www.game-writing.com/jobs/)).

**Labour data**: the US Bureau of Labor Statistics doesn't separate narrative designers; they fall under "writers and authors" ([search summary of BLS/O*NET via nuecareer](https://nuecareer.com/careers/narrative-designer)).

**Where narrative people gather (DATA, queried 24 Dec 2026)**
- **Discord:** inkle server ≈9,258 members (1,385 online); Yarn Spinner Community ≈2,988 (721 online); Ren'Py ≈23,886 (4,886 online); IGDA ≈12,356 ([Discord invite API](https://discord.com/api/v10/invites/inkle?with_counts=true)).
- **Bluesky followers:** inkle 7,032; Yarn Spinner 2,978; IGDA Game Writing SIG (@game-writing.com) 141; IFComp 309 ([Bluesky API](https://public.api.bsky.app/xrpc/app.bsky.actor.getProfiles?actors=inkle.co&actors=yarnspinner.dev&actors=game-writing.com&actors=ifcomp.org)).
- **Reddit:** r/interactivefiction ≈13,972; r/twinegames ≈12,968; r/RenPy ≈33,330 ([RedPulse](https://redpulse.io/subreddit-research/r/RenPy/)).
- r/narrativedesign and r/gamewriting sizes were not found: RedPulse returned 404 and search found nothing.
- Other venues: the "Narrative News" Substack jobs roundups ([Narrative News](https://narrativenews.substack.com/p/narrative-design-opportunity-roundup)) and the intfiction.org forum for interactive fiction ([intfiction.org](https://intfiction.org/c/competitions/7)).

**Tool use**
- There is no survey of narrative-tool market share (ink, Yarn Spinner, articy, Twine and others). Search found only vendor or SEO comparison pages ([e.g. Storyflow](https://storyflow.so/blog/best-tools-game-narrative-teams-2026)).
- Interactive-fiction proxies: Twine has ≈24.9k itch.io projects ([itch.io](https://itch.io/games/made-with-twine)). In IFComp, choice-based games outnumber parser games 3:2, and Inform 7 dominates parser games ([intfiction.org](https://intfiction.org/t/ifcomp-2025-games-by-development-system-belated-post/77360)).
- itch.io "made with" pages for ink, Yarn Spinner, articy, Dialogic and Naninovel returned no results. Those tools aren't listed as itch.io "made with" options, so this isn't evidence of low use.

### Inferences
- **Rough count of professional narrative workers:** if 14–17% of a professional population of ≈1–1.5 million (an unverified secondary estimate) do some narrative or writing work, that is on the order of 150–250k people. This is a **very rough order-of-magnitude inference**, not data.
- In GDC's US/AAA-skewed sample, narrative is a growing but layoff-exposed role. Laid-off writers may move to indie and freelance work, where free tools matter more.

### Gaps
- No headcount of narrative designers or game writers anywhere.
- No narrative-tool usage survey.
- No sizes for r/narrativedesign or r/gamewriting.
- No member counts for narrative-design Discords such as the IGDA Game Writing SIG server: I didn't know their invite codes.

---

## 6. Total game developer population

### Takeaway
- **Game developers:** the only published estimate is SlashData's **11.1 million** (Q1 2024, including hobbyists and students; **OLD (>24 months)**). SlashData's Nov 2025 game-development report is paywalled and exposes no updated public total.
- **All developers:** 47.2 million in 2025, per SlashData.

### Cited Findings
- **SlashData game developers:** "11.1 million game developers globally in Q1 2024", counted bottom-up from 20,000+ game-developer survey responses across six survey waves, GitHub and Stack Overflow accounts, and US/EU employment statistics. Published 1 Jun 2024. **OLD (>24 months)**. Sources: [SlashData blog](https://www.slashdata.co/blog/there-are-11-1-million-game-developers-in-the-world); [SlashData forecast page](https://www.slashdata.co/games-dei/game-developer-population-forecast).
- **SlashData "State of Game Development 2025"** (18 Nov 2025; Developer Nation wave 30, fielded June–July 2025): the public page gives no population total. It says the landscape is "heavily concentrated in North America and Western Europe, but China is emerging", and "over half of game developers fear AI will further reduce job opportunities" ([SlashData](https://www.slashdata.co/games-dei/the-state-of-game-development-2025)). The full report is paywalled.
- **SlashData all developers:**
  - 47.2 million in 2025, "up 50% since 2022", with growth slowing to ≈10% ([SlashData](https://www.slashdata.co/blog/global-developer-population-trends-2025-how-many-developers-are-there));
  - 46.05 million in Q1 2025 ([SlashData on X](https://x.com/SlashDataHQ/status/1907814779504222385));
  - a search summary also cited 48.4 million for Q3 2025, which I didn't verify at source;
  - a Nov 2026 blog infers ≈51.7–52.7 million from CNCF/SlashData cloud-native figures ([Coté](https://cote.io/2026/11/13/theres-52-72m-developers-in-the-world-estimate.html)). It is internally inconsistent and weak.
- **Make-up of community samples (DATA):** JetBrains' 2025 game-dev respondents were 75% hobbyist ([JetBrains](https://lp.jetbrains.com/the-state-of-gamedev-2025/)). The Godot poll was 86.8% hobbyist and 71.5% solo ([Ziva / Godot Foundation](https://ziva.sh/blogs/godot-community-poll-2025)). GDC 2025: 21% of respondents work alone, up from 18% ([GDC 2025 PDF](https://investgame.net/wp-content/uploads/2025/03/0794a269-d5c4-4994-9bcf-8c5730d0815e_2025_GDC_State_of_the_Game_Industry_report-1.pdf)).
- **Scale indicators:** Godot releases reach ≈2 million downloads each (VENDOR; [Godot blog](https://godotengine.org/article/godot-growth-stats-2026/)). GMTK 2026 had 10.5k entries ([itch.io](https://itch.io/jam/gmtk-jam-2026)). GGJ draws ≈35–40k jammers a year ([Pocket Gamer.biz](https://www.pocketgamer.biz/global-game-jam-aims-to-surpass-500000-lifetime-participants-ahead-of-2026-event)).

### Inferences
- The 11.1 million figure is mostly hobbyists and students. The audience that ships games is far smaller: ≈20k Steam releases in 2025, and itch.io creators number in the hundreds of thousands but aren't counted.
- A useful funnel for sizing:
  - ≈11M people who make games in any form;
  - ≈0.3–0.5M active on major gamedev subreddits or Discords (accounts overlap);
  - ≈50–80k jam participants a year;
  - ≈5k branching-narrative Steam releases a year.

### Gaps
- No public SlashData game-developer total for 2025 or 2026.
- No count of unique itch.io creators.
- No independent count of professional game workers worldwide (the ≈1–1.5M figure comes from a secondary site and is unverified).

---

## 7. Where these people hang out: Reddit, Discord, Bluesky/X and engine communities

### Takeaway
- **Reddit:** r/gamedev (≈2.0M) is the hub, with r/Unity3D, r/IndieDev, r/godot, r/unrealengine and r/gamedesign at ≈280–480k each.
- **Discord:** the largest servers are Game Dev League and the Official Unity server (≈140k each), Brackeys (≈104k) and two Godot servers (≈82–86k).
- **Bluesky:** gamedev attention concentrates on itch.io (167k followers), SteamDB, Godot and GMTK (≈41–47k each). Unity's official account has only ≈7.9k.
- **Narrative and interactive-fiction communities** are an order of magnitude smaller (≈10–35k).

### Cited Findings

**Reddit subscribers (DATA via third-party tracker RedPulse; pages rendered 24 Dec 2026, underlying data date uncertain)**

| Subreddit | Subscribers |
|---|---|
| r/gamedev | 1,991,627 |
| r/visualnovels (mostly readers) | 610,779 |
| r/IndieGaming | 465,535 |
| r/Unity3D | 451,993 |
| r/gamedevelopment | 416,735 |
| r/IndieDev | 368,082 |
| r/godot | 325,286 |
| r/indiegames | 294,713 |
| r/unrealengine | 284,450 |
| r/gamedesign | 284,429 |
| r/Unity2D | 182,551 |
| r/gameDevClassifieds | 139,747 |
| r/gamemaker | 105,774 |
| r/RPGMaker | 69,691 |
| r/RenPy | 33,330 |
| r/interactivefiction | 13,972 |
| r/twinegames | 12,968 |

- Sources: [RedPulse r/gamedev](https://redpulse.io/subreddit-research/r/gamedev/), [r/godot](https://redpulse.io/subreddit-research/r/godot/), [r/RenPy](https://redpulse.io/subreddit-research/r/RenPy/).
- **Trackers disagree:**
  - Subriff (≈Oct 2026): r/gamedev 2,073,066, r/Unity3D 481,608, r/IndieDev 457,569 ([Subriff](https://subriff.com/guides/best-subreddits-for-indie-game-promotion)).
  - Flockbay: r/godot ≈376,000 ([Flockbay](https://flockbay.com/blog/best-subreddits-to-promote-indie-game/)).
  - I couldn't check Reddit directly (robots.txt disallows). Treat all as ±15%. RedPulse's r/IndieDev figure looks low against two other sources.
- **Trend:** r/gamedev added ≈142k members in the past year per an aggregator ([Hive Index](https://thehiveindex.com/communities/r-gamedev/)). This is weak.

**Discord (DATA, Discord public invite API, queried 24 Dec 2026, approximate)**

| Server | Members | Online |
|---|---|---|
| Game Dev League (discord.gg/gamedev) | 141,594 | 27,016 |
| Official Unity Discord | 140,191 | 29,373 |
| Brackeys Community | 104,446 | 17,281 |
| "Godot Engine" (discord.gg/godotengine) | 85,523 | 23,331 |
| Godot Café | 81,800 | 20,859 |
| GameMaker | 27,763 | 6,674 |
| GDevelop | 24,667 | not recorded |
| Ren'Py | 23,886 | 4,886 |
| IGDA | 12,356 | not recorded |
| inkle | 9,258 | not recorded |
| Yarn Spinner | 2,988 | not recorded |

- Source: [Discord invite API example](https://discord.com/api/v10/invites/unity?with_counts=true).
- The Unreal Slackers invite code wasn't found, so its size is unknown.

**Bluesky followers (DATA, Bluesky public API, queried 24 Dec 2026)**

| Account | Followers |
|---|---|
| itch.io | 167,141 |
| SteamDB | 47,095 |
| Godot Engine | 46,155 |
| Game Maker's Toolkit | 41,062 |
| IGDA | 8,527 |
| Unity (unity.com) | 7,882 |
| inkle | 7,032 |
| GameMaker | 6,267 |
| Ludum Dare | 5,403 |
| Yarn Spinner | 2,978 |
| Ren'Py Tom | 1,386 |

- Source: [Bluesky getProfiles](https://public.api.bsky.app/xrpc/app.bsky.actor.getProfiles?actors=itch.io&actors=godotengine.org&actors=unity.com&actors=gamemakerstoolkit.com).
- itch.io announced its 2026 upload data on Bluesky ([Game Developer](https://www.gamedeveloper.com/pc/number-of-game-pages-doubles-on-itch-io-as-ai-clones-flood-the-store)), and GMTK publishes its jam engine stats there ([Game World Observer](https://gameworldobserver.com/2026/07/29/unity-is-no-longer-the-leader-godot-has-become-the-most-popular-engine-at-gmtk-game-jam-2026)). Both are signs that indie gamedev news now breaks on Bluesky.

**Bluesky platform scale (DATA, secondary, conflicting)**
- 27.5M monthly and 4.5M daily active users in early 2026, and a Comscore figure of usage "down 44%" (May 2026) ([MEAN CEO blog](https://blog.mean.ceo/bluesky-marketing-statistics/)).
- 4% of US adults use Bluesky vs 21% for X (Pew, as cited there).

**Zukowski on X/Twitter (EXPERT OPINION, second-hand)**
- In his informal client data, X drove only 0.08–1.78% of a game's traffic.
- He calls gamedev Twitter "basically LinkedIn for video games" and "very insular".
- Source: [Trapster summary](https://www.trapster.gg/blog/twitter-for-game-developers); original not retrieved.
- This is about reaching *players*. "Insular" means it reaches other *developers*, which is the relevant audience for a dev tool.

### Inferences
- **Godot's following relative to its usage share:** its Bluesky following is ≈6× Unity's official account, and its Discords are about the same size as Unity's. Godot users are disproportionately active in open social spaces, which makes them easier to reach than Unity's larger but quieter base.
- **Visual-novel makers** are reachable through r/RenPy (≈33k), the Ren'Py Discord (≈24k) and itch.io jams. r/visualnovels (≈611k) is mostly readers.

### Gaps
- No first-hand Reddit data, and no subscriber time series for 2023–2026.
- No sizes for r/narrativedesign, r/gamewriting or Unreal Slackers.
- No counts for X/Twitter gamedev, no Bluesky feed-subscriber counts, and no Godot Forum or Unity Discussions user statistics.

---

## 8. How developers choose and discover tools

### Takeaway
- **Learning and discovery channels:** developers lean on documentation (≈68%), GitHub (67%), YouTube (61%), open-source communities (43%) and social media (41%).
- **Early-career developers** rely more on social media and AI chat. Experienced developers prefer vendor resources.
- **No game-specific survey** on tool discovery was found.
- **Indie decisions are shaped by price and openness:** the post-Runtime-Fee shift to Godot, 57% of Godot users ex-Unity, and Godot's lead among hobbyists and jammers all point that way.

### Cited Findings

**Stack Overflow 2025 (DATA, ≈49k respondents)**
- Technical documentation is the most-used learning resource (≈68%). GitHub (67%) and YouTube (61%) are top learning and troubleshooting resources. 44% learned with AI-enabled tools (37% in 2024). Sources: [Tech Elevator summary of SO 2025](https://www.techelevator.com/learning-to-code-in-2025-insights-from-the-stack-overflow-developer-survey/); [SO 2025 survey](https://survey.stackoverflow.co/2025/).
- 46% don't trust the accuracy of AI tools' output (31% in 2024) ([Stack Overflow press release](https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/)).
- The respondent count is my estimate from per-question counts ([SO 2025 Technology](https://survey.stackoverflow.co/2025/technology)).

**SlashData Developer Nation wave 27 (Q3 2024, 9k+ developers) — OLD (>24 months)** (published 25 Oct 2024)
- Channels for staying up to date: open-source communities 43%, social media 41%, vendor resources (websites, newsletters, events) ≈40%, meetups and hackathons ≈14%, vendor events 3%.
- Developers with 10+ years' experience use vendor resources at 52% vs 32% for those with ≤2 years.
- Early-career developers rely on social media at ≈50% vs 31% for experienced ones, and on AI chatbots at 30% vs 22%.
- Source: [SlashData](https://www.slashdata.co/post/where-do-developers-go-to-stay-up-to-date).
- No newer public equivalent was found.

**Engine choice (DATA)**
- 57.1% of Godot poll respondents came from Unity ([Godot Community Poll 2025 via Ziva](https://ziva.sh/blogs/godot-community-poll-2025)).
- GDC 2025 said "few developers have moved on from Unity" after it reversed the Runtime Fee in Sept 2024 ([GDC 2025 PDF](https://investgame.net/wp-content/uploads/2025/03/0794a269-d5c4-4994-9bcf-8c5730d0815e_2025_GDC_State_of_the_Game_Industry_report-1.pdf)). Jam and hobbyist data since then show a large shift (section 1).

**Carless (EXPERT OPINION)**
- Godot's growth "hasn't come at the expense of Unity or Unreal… a scrappy newcomer that's grabbed market share - but not theirs, yet."
- Custom engines are fading as engines get cheaper and better.
- Source: [GameDiscoverCo, 17 Mar 2026](https://newsletter.gamediscover.co/p/hows-pc-game-engine-usage-changing).

**Zukowski (EXPERT OPINION)**: indies should make smaller, faster games and test what works ([How To Market A Game, Jan 2026](https://howtomarketagame.com/2026/01/08/how-many-games-were-released-in-2025/)). Smaller projects favour lightweight, free tooling.

**Unity (VENDOR MARKETING)**: 64% of studios with 10–49 staff are focusing on smaller projects ([Wccftech](https://wccftech.com/unity-2026-game-development-report-points-to-smaller-teams-making-games-in-less-time-with-ai/)).

**Platforms targeted (DATA)**
- Godot users: Web is a target for 42.6% ([Ziva / Godot poll](https://ziva.sh/blogs/godot-community-poll-2025)).
- GDC Nov 2026: PC 81% ([Game Dev Reports](https://gamedevreports.substack.com/p/gdc-the-state-of-the-game-industry-52b)).

### Inferences
- Discovery for a free developer tool runs through GitHub, documentation, YouTube tutorials and community or social posts more than vendor channels. This matches the stated data and the early-career skew of the hobbyist and jam audience.
- AI-trust erosion (46% distrust) plus strongly negative views among narrative and design staff (63–65%) suggests a tool positioned as non-AI or human-authored may resonate with writers. This inference rests on the sentiment data in sections 1 and 5.

### Gaps
- No game-developer-specific survey of tool discovery channels or decision factors (GDC doesn't ask; JetBrains' public page doesn't report it).
- No Zukowski or GameDiscoverCo primary data on where *developers* (as opposed to players) spend time; the X traffic figures are second-hand.
- SO 2025's "endorse a technology" or community-platform questions weren't retrievable: the community page returned 404.

---

## 9. Geography and language of game developers

### Takeaway
- **Survey geography:** GDC respondents are 54–63% US and only ≈18–25% European. GDC itself warns this over-represents the West.
- **SlashData:** describes developers as concentrated in North America and Western Europe, with China growing fast. No public percentages.
- **Russian-speaking gamedev:** sizeable but fragmented and partly emigrated. No reliable community-size figure was found.

### Cited Findings
- **GDC 2025 (DATA):** US 58%, UK 7%, Canada 6%, Australia 3%, Poland 1.6%, Brazil 1.6%, Sweden 1.4%, France 1.4%, Germany 1.3%, India 1.3%. GDC says the survey "may overly represent the experiences of developers in the West" ([GDC 2025 PDF](https://investgame.net/wp-content/uploads/2025/03/0794a269-d5c4-4994-9bcf-8c5730d0815e_2025_GDC_State_of_the_Game_Industry_report-1.pdf)).
- **GDC January 2026 (DATA, country of residence):** US 54%, Canada 8%, UK 6%, Sweden 3%, Australia 3%, France 2%, Spain 2%, Germany 2%, India 2% ([GDC 2026 PDF](https://investgame.net/wp-content/uploads/2026/01/2026-01-29-dec052f4_d88e_48ce_9f83_a18ce2f2a6e5_541400_GDC26_PDF_SOTI_Report.pdf)).
- **GDC November 2026 (DATA):** US 63%, Canada and Mexico 8%, Europe 18% (from 25%) ([Game Dev Reports](https://gamedevreports.substack.com/p/gdc-the-state-of-the-game-industry-52b)).
- **SlashData (DATA, qualitative):** "heavily concentrated in North America and Western Europe, but China is emerging as a rapidly growing force" ([SlashData, 18 Nov 2025](https://www.slashdata.co/games-dei/the-state-of-game-development-2025)).
- **JetBrains (DATA, qualitative):** game development is more professional in Japan, the US, Canada and South Korea, and mostly personal or experimental in Central Europe ([JetBrains](https://lp.jetbrains.com/the-state-of-gamedev-2025/)).
- **Godot (VENDOR):** its community tracking covers "mainly English-speaking social networks" and doesn't track China-based networks ([Godot blog](https://godotengine.org/article/godot-growth-stats-2026/)).
- **Russian-speaking gamedev (DATA, weak and second-hand):**
  - Moscow's Creative Industries Agency reported domestic game-development employment up 11% in 2025 ([GoHa.ru](https://www.goha.ru/shtat-rossijskih-razrabotchikov-videoigr-vyros-na-11-v-2025-godu-na-fone-spada-na-mirovom-rynke-dpPZrA)); the absolute figure is unverified.
  - The industry association RVI gained ≈50 members in 2025, and "300–700 game projects" are in development in Russia, per Danila Kamenev (Indie GO Fund) ([WN Hub](https://wnhub.io/news/other/item-49687)).
  - App2Top/WN track the relocation of Russian-speaking developers since 2022 ([WN Hub survey](https://wnhub.io/news/wn-researches/item-48226?scroll=comments)).
  - Coverage in July 2026 describes the industry as succeeding mainly *outside* Russia ([Novaya Gazeta Europe](https://novayagazeta.eu/articles/2026/07/02/rossiiskii-geimdev-byl-odnoi-iz-samykh-uspeshnykh-tsifrovykh-industrii-v-strane-on-vsio-eshchio-uspeshen-no-uzhe-ne-v-rossii)).
  - DTF (dtf.ru) hosts the main Russian-language gamedev blog community ([DTF studio list](https://dtf.ru/4026414-russkii-geimdev-spisok-studii-i-igr)).

### Inferences
- English-language surveys under-count non-Western developers. SlashData's 11.1M global base is likely much less US-centric than GDC's sample.
- **Localization:** a tool aimed at hobbyists and jammers will meet a large share of non-native English users (Brazil, Poland, India, East Asia, Russian speakers). Exact shares aren't published.

### Gaps
- No public percentage split of game developers by region or language (SlashData's is paywalled).
- No member counts for Russian-language gamedev Telegram, VK or DTF.
- No language breakdown for itch.io or GMTK participants.

---

## 10. Implications for Dialogue Forge: segment sizes and engine trends

### Takeaway
- **Core market:** the core addressable output is ≈5,000 branching-narrative Steam releases a year (≈24% of releases, a steady share) plus a much larger itch.io and jam long tail (≈62k visual-novel and ≈50k interactive-fiction pages on itch.io).
- **Engine priority:** Unity remains the largest engine for this audience, and Godot is the fastest-growing, now leading in jams. That supports shipping Godot and Unity plugins first.

### Cited Findings
- **Segment size:** branching-tag union of 4,913 Steam releases in 2025 (24.0%) and 7,551 in 2026 (21.4%) (section 3, from the [Gamalytic API](https://api.gamalytic.com/steam-games/list?limit=1&tags=Choices%20Matter)).
- **Godot momentum:** 7.1% of 2025 Steam games scanned and 8.6% of unreleased games ([GameDiscoverCo](https://newsletter.gamediscover.co/p/hows-pc-game-engine-usage-changing)); 17.4% of October 2026 Next Fest demos ([Game Dev Reports](https://gamedevreports.substack.com/p/gamediscoverco-ai-and-game-engines)); 47% of GMTK 2026 entries ([Game World Observer](https://gameworldobserver.com/2026/07/29/unity-is-no-longer-the-leader-godot-has-become-the-most-popular-engine-at-gmtk-game-jam-2026)); 31% of JetBrains hobbyists ([JetBrains](https://lp.jetbrains.com/the-state-of-gamedev-2025/)).
- **Unity's base:** ≈49–51% of Steam releases ([GameDiscoverCo](https://newsletter.gamediscover.co/p/hows-pc-game-engine-usage-changing); [VGI](https://app.sensortower.com/vgi/assets/reports/The_Big_Game_Engines_Report_of_2025.pdf)); ≈395k itch.io projects ([itch.io](https://itch.io/games/made-with-unity)).

### Inferences
- **Segment sizes (rough):**
  - **Indie and hobbyist devs who could use a dialogue tool:** millions in principle (SlashData 11.1M is OLD).
  - **Actively shipping branching-narrative games on Steam:** ≈5k games a year.
  - **Visual-novel and interactive-fiction makers on itch.io:** tens of thousands of projects.
  - **Jam participants:** ≈60–80k a year (GMTK, GGJ, Brackeys, Ludum Dare), Godot-heavy.
  - **Narrative and interactive-fiction community hubs:** ≈10–35k each (r/RenPy, Ren'Py Discord, inkle Discord, r/interactivefiction, r/twinegames).
- **Engines growing vs flat:**
  - Godot: steeply growing in the hobbyist, jam and small-commercial tiers.
  - Unity: large and slowly eroding, still number one in indie releases.
  - Unreal: growing at the top end; less relevant to solo narrative devs.
  - Ren'Py: the visual-novel incumbent (≈2% of Steam releases).
  - RPG Maker: niche but has a dedicated community (≈70k on r/RPGMaker).
- **Jams as an entry point:** GMTK (≈10.5k entries) and Brackeys (≈2.2k) are the densest gatherings of Godot and Unity hobbyists, and narrative jams (IFComp, NaNoRenO, inkJam) are small but targeted.
- **Where to find this audience:** Godot users are over-represented on Bluesky and Discord relative to their share of releases. Unity's official Bluesky presence is small (≈7.9k followers) even though its Discord is large (≈140k).
- **Distortion in 2026 counts:** the AI-driven release flood inflates Steam and itch.io totals. Use 2025 figures, or "No AI" filters, when sizing the human-authored narrative segment.

### Gaps
- There is no data on what share of branching-narrative games use external dialogue tools (ink, Yarn Spinner, articy, Dialogic) vs in-engine or hand-rolled systems. That is the key missing number for estimating penetration and will likely need a primary survey.
