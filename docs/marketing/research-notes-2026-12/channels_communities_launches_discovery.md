# Channels, communities, launches and discovery for a free, solo-built gamedev tool (Dialogue Forge), as of 24 Dec 2026

Method notes for the report writer:
- Labels: **DATA** = measured (by the source, or by me through a public API on 24 Dec 2026); **EXPERT OPINION** = practitioner or staff view, not measured; **VENDOR MARKETING** = published by a company selling a related service. "OLD (>24 months)" = published before 24 Dec 2024.
- "My query" = a public, unauthenticated API call I made on 24 Dec 2026 (Discord invite endpoint, HN Algolia, npm downloads, OpenUPM, Godot Asset Library API, GitHub API, itch.io public pages). No logins, posts or sign-ups.
- **Reddit's robots.txt is `User-agent: * / Disallow: /`** ([reddit.com/robots.txt](https://www.reddit.com/robots.txt), checked 24 Dec 2026), so I did not fetch any subreddit page, sidebar or wiki, or any Reddit mirror. All Reddit rules and sizes below are second-hand and should be checked by hand in the live sidebar before posting.
- I deliberately did not repeat findings already in `docs/marketing/search-and-ai-discovery.md` (Sistrix/SE Ranking CTR, Ahrefs AI Overview CTR, Pew, SparkToro zero-click, Ahrefs 75k-brand correlations, the llms.txt studies, the AI-referral share of 0.14–0.32%, ChatGPT at 900M weekly users, OAI-SearchBot basics, GEO-bench).

## 1. Reddit: sizes, self-promotion rules, weekly threads, sitewide changes, example tool posts

### Takeaway
Reddit stopped showing subscriber counts in September 2025, so every "members" figure published since then is a stale or modelled third-party number, and those numbers disagree by up to 2× (r/IndieDev: 250K–484K). On the second-hand evidence, r/gamedev is now explicitly "not for self-promotion". r/Unity3D allows asset/tool posts with a flair, a twice-a-week cap and no bare store links. r/godot routes promotion through flairs. I found no reliable data on tool-launch posts in these subs (upvotes, traffic) because Reddit can't be read automatically.

### Cited Findings
**Sitewide changes**
- DATA (platform change): In September 2025 Reddit replaced the public "Member count" on subreddit pages with two 7-day metrics: **Visitors** (unique users) and **Contributions** (non-removed posts and comments). Moderators can still see subscriber totals in Insights. Weekly visitors also now cap moderation at five communities with more than 100,000 weekly visitors each. Reported 9–11 Sept 2025 — [Tubefilter, 10 Sep 2025](https://www.tubefilter.com/2025/09/10/reddit-new-performance-metrics-member-count-visitors-contributions/amp/); [Social Media Today, Sep 2025](https://www.socialmediatoday.com/news/reddit-updates-subreddit-activity-metrics/759689/).
- EXPERT OPINION / VENDOR MARKETING: no 2025–2026 sitewide self-promotion rule change was found. Sources say the "9:1"/10% guideline stopped being sitewide policy years ago (often dated to 2017). The rules that apply sitewide are Rule 2 (follow community rules, don't spam) and Rule 5 (be authentic). Some subs still impose 10% ratios themselves: r/gaming says "allow 10% max on submissions" and r/Games says "No more than 10% of your reddit account's submissions…". Sources: [Redreplier blog, 2026](https://redreplier.com/blog/reddit-self-promotion-rule) and [Newtation blog, 2026](https://www.newtation.ai/blog/reddit-self-promotion-rules/) (both sell Reddit-marketing services), and [OneUp, 12 Dec 2026](https://oneup.today/blog/best-subreddits-to-promote-your-indie-game) for the r/gaming and r/Games quotes. I did not verify against Reddit's own rules page.
- VENDOR MARKETING (DATA claim): an analysis of the rules of 562 subreddits found that 46 name a specific thread or post for promotion, feedback or launches — [GrowReddit blog, 2025](https://www.growreddit.com/blog/reddit-self-promotion-threads).
- Unverified claim: Reddit removed four subreddits that a vendor (OtterlyAI) had built for a GEO experiment, under Rule 2, for injected engagement — [Newtation blog, 2026](https://www.newtation.ai/blog/reddit-self-promotion-rules/). I found no primary source.

**Sizes (all second-hand; none can be checked against Reddit, which no longer shows them publicly)**

| Subreddit | Hive Index (undated, read 24 Dec 2026) | OneUp (pub. 12 Dec 2026; rules read Mar–Nov 2026) | Steam Page Analyzer (pub. 7 Sep 2026; counts "checked 2 Jul 2026") | DeadSubs (pub. 3 Sep 2026; "approximate") | Other |
|---|---|---|---|---|---|
| r/gamedev | 2.1M | 2,000,000 | 1.9M | 1.8M+ | — |
| r/IndieDev | 484K | 450,000 | 260K | 250K+ | — |
| r/Unity3D | 488K | 480,000 | — | 400K+ | — |
| r/GameDevelopment | 444K | — | — | 360K+ | — |
| r/gamedesign | 308K | — | — | 250K+ | — |
| r/godot | not listed | — | — | 240K+ | ~374,230 (a "late Sep 2026" rules snapshot, unverified: the source page now redirects to an unrelated sales page) |
| r/unrealengine | not listed | — | — | 265K+ | 292,439 (same unverified snapshot) |
| r/RPGMaker | — | — | — | — | 77,163 (same unverified snapshot) |
| r/RenPy | — | — | — | — | 39,126 (same unverified snapshot); ~41,000 (another list) |
| r/interactivefiction, r/visualnovels, r/narrativedesign, r/SideProject | not found | | | | |

Sources: [Hive Index r/gamedev](https://thehiveindex.com/communities/r-gamedev/), [r/IndieDev](https://thehiveindex.com/communities/r-indiedev/), [r/Unity3D](https://thehiveindex.com/communities/r-unity3d/), [r/gamedesign](https://thehiveindex.com/communities/r-gamedesign/), [r/GameDevelopment](https://thehiveindex.com/communities/r-gamedevelopment/); [OneUp](https://oneup.today/blog/best-subreddits-to-promote-your-indie-game); [Steam Page Analyzer](https://www.steampageanalyzer.com/blog/reddit-indie-game-marketing); [DeadSubs](https://www.deadsubs.com/best/game-dev-subreddits); the r/godot, r/unrealengine, r/RPGMaker and r/RenPy snapshot came from a search summary of [mediafa.st](https://www.mediafa.st/best-subreddits-for/game-development) / [subredds](https://www.subredds.com/game-development-subreddits/) / threadfox pages. Treat it as low confidence.

**Rules by subreddit (second-hand; check the live sidebar)**
- **r/gamedev**: the rules are quoted as "This community is not for self-promotion." Showcases are pointed to r/indiegames, r/playmygame or r/gamedevscreens, and a post that is only a link to a game page "will result in a ban" — [OneUp, 12 Dec 2026](https://oneup.today/blog/best-subreddits-to-promote-your-indie-game). An older cached copy of the r/gamedev "good posts" wiki (undated) says self-promotion was permitted but overly self-serving posts get removed, and that AutoModerator false positives are common — [wiki mirror](https://cal1.lr.ggtyler.dev/r/gamedev/wiki/good_posts). That is an older rule set, superseded by the 2026 wording. EXPERT OPINION: postmortems with real numbers do well there — [Steam Page Analyzer, 7 Sep 2026](https://www.steampageanalyzer.com/blog/reddit-indie-game-marketing).
- **r/IndieDev**: sources conflict. ReplyHey says promotion is restricted. Thread Otter says it needs mod permission or a designated thread. Okara lists it as allowed. OneUp says the only written rule covers capsule-comparison posts and doesn't mention promotion. Capsule comparisons are limited to Wednesdays — [ReplyHey](https://www.replyhey.com/subreddits/indiedev), [Thread Otter](https://www.threadotter.com/subreddit-rules/indiedev), [Okara, 2026](https://okara.ai/blog/subreddits-that-allow-self-promotion), [OneUp](https://oneup.today/blog/best-subreddits-to-promote-your-indie-game).
- **r/Unity3D**: the rules are quoted as "Posts should be more than just links to storefronts or download pages", with a limit of two posts a week per game or project and a flair required — [OneUp, 12 Dec 2026](https://oneup.today/blog/best-subreddits-to-promote-your-indie-game). The flair wiki (via mirror, undated) defines **Resources/Tutorial** as "tutorials, assets, and useful information for other users". It also suggests asset-store posts go to r/UnityAssets. A mod discussion floated moving self-promotion into recurring megathreads, and I couldn't confirm whether that was adopted (Telegram mirror of a mod post, date unknown) — [t.me/s/r_Unity3D/56643](https://t.me/s/r_Unity3D/56643).
- **r/godot**: a March 2024 mod announcement limited promotion to themed promo flairs and said posters must reply to comments or the post may be deleted — OLD (>24 months), seen via a search summary of a mirror ([mirror](https://redlib.belloworld.it/r/godot/comments/1bemlw5/first_batch_of_changes_rules_flairs)). A godot-ModTeam removal page cites "commercial posts or job offers are currently not allowed" (undated). I found no plugin-specific rule.
- **r/unrealengine, r/gamedesign, r/GameDevelopment, r/interactivefiction, r/RenPy, r/visualnovels, r/RPGMaker, r/narrativedesign, r/SideProject**: no rule text found in any accessible source.
- **Weekly threads**: r/gamedev has historically run Feedback Friday, Screenshot Saturday, Soundtrack Sunday and Marketing Monday threads (user-started, later official; 2017 mod post, OLD) — via search summary of [Gamezebo](https://www.gamezebo.com/game-development/how-to-get-reddit-to-notice-your-game/) and [redlib mirror of 2017 post](https://redlib.hbubli.cc/r/gamedev/comments/7fpqqu/weekly_threads_101_making_good_use_of_rgamedev). I couldn't confirm they still run in 2026. r/Games has a weekly "Indie Sunday" slot — [Steam Page Analyzer](https://www.steampageanalyzer.com/blog/reddit-indie-game-marketing).

**Results data (games, not tools)**
- DATA (developer-reported, OLD): *Laysara: Summit Kingdom*'s r/gaming post got 73,000 upvotes, 3.2M views and 11,000 wishlists in 24 h (~30,000 in a week). The developer had made 11 non-promotional posts first. Reported by Chris Zukowski, Jan 2022, and summarised in [Steam Page Analyzer, 7 Sep 2026](https://www.steampageanalyzer.com/blog/reddit-indie-game-marketing).
- DATA (developer-reported via GameDiscoverCo): *Power of Ten* got "30–40 extra wishlists a day for a few days" from Reddit — same source.
- **Tool-launch posts in the named subs with upvotes and comments: not found.** Reddit can't be read automatically, and no secondary source listed any.

### Inferences
- With member counts gone, the visible signal of a subreddit's size is now weekly visitors and contributions. Read them by hand in each sidebar on the day you post.
- For a dialogue tool, the plausible formats are a Resources/Tutorial-flaired post in r/Unity3D (with images or video, not a bare link) and a flaired, comment-engaged post in r/godot. r/gamedev looks unsuitable for direct promotion in 2026 but still takes data-rich postmortems.
- The 2× disagreement on r/IndieDev's size suggests some trackers count subscribers (an all-time total) and others something closer to active users. Don't rank subs on these numbers.

### Gaps
- Live sidebar rules and weekly visitors/contributions for all 13 subs: blocked by robots.txt. They need a manual check.
- Any example of a dialogue or narrative tool launch post in these subs with upvotes and comments: not found.
- Whether r/gamedev's weekly threads still exist in 2026: not confirmed.

## 2. Discord: sizes of engine and narrative servers, promotion rules, and whether your own server helps

### Takeaway
The big general gamedev servers have 85k–142k members: Unity official 140k, Game Dev League 142k, Unreal Source 127k, Brackeys 104k, Godot official 86k. Narrative-tool servers are 1k–24k: Ren'Py 24k, Twine 10.6k, inkle 9.3k, Yarn Spinner 3k, Dialogic 3k, Arcweave 1.1k. Every server's promotion and showcase rules sit behind a login or rules screen, so I couldn't read them. For a small tool's own server, there is only practitioner advice, no data.

### Cited Findings
**Sizes (DATA, my query of `https://discord.com/api/v10/invites/{code}?with_counts=true`, 24 Dec 2026; this path is allowed by [discord.com/robots.txt](https://discord.com/robots.txt))**

| Server (invite code) | Members | Online now | Notes |
|---|---|---|---|
| Game Dev League (`gamedev`) | 141,595 | 27,047 | general gamedev |
| Official Unity Discord (`unity`) | 140,193 | 29,381 | "the official Unity Discord server"; server created 11 Sep 2018 (decoded from its ID) |
| Unreal Source (`unrealsource`) | 126,792 | 27,666 | "The largest independent community for Unreal Engine developers"; the old `unreal-slackers` invite returns "Unknown Invite" |
| Brackeys Community (`brackeys`) | 104,446 | 17,271 | general gamedev |
| Godot Engine (`godotengine`) | 85,523 | 23,300 | "The official Godot Engine community server!"; server created 1 May 2024 (decoded from its ID) |
| Ren'Py (`6ckxWYm`) | 23,886 | 4,904 | Ren'Py and VN development |
| Aseprite (`Yb2CeX8`) | 14,883 | 4,352 | tool's own server |
| Excalidraw (`UexuTaE`) | 13,397 | 1,051 | tool's own server |
| Twine Games (`n5dJvPp`) | 10,557 | 1,640 | "The Official Twine Discord server" |
| inkle (`inkle`) | 9,258 | 1,379 | studio and ink |
| Material Maker (`PF5V3mFwFM`) | 3,237 | 839 | solo-dev tool |
| Dialogic (`DjcDgDaTMe`) | 3,058 | 877 | Godot dialogue addon |
| Yarn Spinner Community (`yarnspinner`) | 2,987 | 722 | |
| Orama Interactive (Pixelorama) (`GTMtr8s`) | 1,930 | 260 | |
| Little Nebula (Nathan Hoad, Dialogue Manager) (`zwBVQdJchX`) | 1,913 | 391 | |
| Arcweave (`atVXxAK`) | 1,131 | 173 | closest competitor (browser-based) |

Invite codes were taken from each project's GitHub README via the GitHub API, or from known vanity codes. Official Epic/Unreal and IF or narrative-design community servers: no working invite found (gap).

- Ratio check (DATA, my query): Discord members per GitHub star are Dialogic 3,058 / 6,271 stars, Dialogue Manager 1,913 / 4,069, Yarn Spinner 2,987 / 2,903, Material Maker 3,237 / 6,672, and Excalidraw 13,397 / 138,012 (GitHub API, 24 Dec 2026).
- Rules: the official Godot Discord's rules are behind a rules-acceptance gate (a user report on itch.io). Godot's community page says listed communities must uphold the Code of Conduct but gives no promotion rules — [godotengine.org/community](https://godotengine.org/community). Unity's server listing describes the space but no promotion rules — [Discord server listing](https://discord.com/servers/official-unity-discord-489222168727519232). **Published promotion or showcase-channel rules: not found for any server** (they can't be read without joining, which was out of scope).
- Running your own server (no measured data found):
  - VENDOR MARKETING: "there's no wrong time to start a community on Discord" — [Discord developer docs](https://docs.discord.com/developers/game-development/how-to-create-a-community-for-your-game).
  - EXPERT OPINION: "most indie servers are ghost towns because they were built too big, too soon, and left to run themselves"; early on, a server "lives or dies on the developer's own presence" — [Bugnet blog](https://bugnet.io/blog/how-to-run-a-discord-community-for-your-game) (sells dev tooling).
  - EXPERT OPINION: don't start one as "an overworked indie game dev without a community manager", or make most channels read-only — [PC Gamer](https://www.pcgamer.com/please-stop-making-discord-servers-for-things-that-shouldnt-be-discord-servers) (date not captured).
  - EXPERT OPINION (OLD): the Excalidraw founder grew contributors by giving commit access to anyone whose PR was merged and replying fast. That was GitHub, not Discord — [Vjeux, 15 Jan 2020](https://blog.vjeux.com/2020/uncategorized/reflections-on-excalidraw.html).

### Inferences
- In every case measured, the tool's own server stays small: around 0.5–1 member per GitHub star for addon-sized tools. It works as a support channel for existing users, not as a way to reach new ones.
- To reach new people, the large engine servers matter (85k–140k), but their showcase rules are unknown until you read them inside the server.

### Gaps
- Promotion and showcase rules of the Godot, Unity, Unreal Source, Game Dev League, Brackeys, Ren'Py and Twine servers: not readable without joining.
- Any data (not opinion) on whether an early own server improves retention or growth for a small tool: not found.

## 3. Game jams and itch.io: how tools get discovered, and tool-run jams

### Takeaway
itch.io's Tools section holds 57,515 tools, sorted by an unpublished "Popular" algorithm that staff say rewards outside traffic. The "dialogue" tag has 243 tools, led by Yarn Spinner+ and several Godot dialogue addons, and Dialogue Forge's direct competitors already sit there. Jams run by tools are small unless co-hosted with an existing community: Arcweave's own jam got 11 entries, while its jam with the IGDA Game Writing SIG got 119. Big general jams (GMTK: 9,512 entries) dwarf every narrative jam.

### Cited Findings
**itch.io Tools discovery**
- DATA (my query, 24 Dec 2026): [itch.io/tools](https://itch.io/tools) shows 57,515 results. Sorts: Popular (default), New & Popular, Top sellers, Top rated, Most Recent. Filters: price (Free, On Sale, Paid, ≤$5, ≤$15), platform including "Play in browser", "When" (last day/7/30 days), and an **AI-assistance filter** (No AI, AI Assisted, AI Graphics/Audio/Text/Code). The page has no labelled staff-pick section. The top 15 include Tiled (#7, free), Pixelorama (#8), Aseprite (#13, $19.99), GB Studio and PICO-8.
- DATA (my query, 24 Dec 2026), tool tag sizes: [dialogue](https://itch.io/tools/tag-dialogue) 243; [narrative](https://itch.io/tools/tag-narrative) 286; [interactive-fiction](https://itch.io/tools/tag-interactive-fiction) 302; [visual-novel](https://itch.io/tools/tag-visual-novel) 658; [godot](https://itch.io/tools/tag-godot) 3,510; [unity](https://itch.io/tools/tag-unity) 2,693. The top of "dialogue" by Popular is Yarn Spinner+ for Unity, Drafft Classic, Dialogue Designer, Monologue – Dialogue Editor, Godot Dialogue System 2, Yarn Spinner+ for Godot, Godot Dialogue Manager, Super Text Mesh, Gossip 2, Loreline Writer and DIISIS. The top of "narrative" includes articy:draft X FREE.
- itch.io's robots.txt disallows `/search` ([itch.io/robots.txt](https://itch.io/robots.txt)), so I didn't query on-site search.
- EXPERT OPINION (itch.io forum, staff and users): "Popular" mixes historical and recent activity. "New & Popular" pushes stale projects down. Staff say the Recent list is not where most projects get discovered, and that promoting a project outside itch.io helps its Popular placement. The formula is not published — [forum thread "how are metrics weighted for popular and new popular"](https://itch.io/t/4379248/how-are-metrics-weighted-for-popular-and-new-popular); [forum thread "diversify the results of browse popular"](https://itch.io/t/3850233/diversify-the-results-of-browse-popular). These are summarised from search results, and I didn't verify which posts are staff-authored.
- EXPERT OPINION (staff, OLD, 15 Mar 2018): most front-page content is hand-picked by staff ("We don't want [algorithms]"). The weekly "itch.io Recommends" blog highlights 3 projects. "Fresh Games" comes from users' collections. The post talks only about games, not tools — [itch.io blog "How we curate"](https://itch.io/blog/27336/how-we-curate).
- Unverified (search summary): tool developers can claim tool pages and link them to the projects made with them, giving exposure from browse pages. I didn't find the primary itch.io page.

**Jams (DATA, my query of public itch.io jam pages, 24 Dec 2026)**

| Jam | Host / tie-in | Entries | Ratings |
|---|---|---|---|
| [GMTK Game Jam 2025](https://itch.io/jam/gmtk-2025) | GMTK (general) | 9,512 | 197k |
| [Brackeys Game Jam 2025.2](https://itch.io/jam/brackeys-14) | Brackeys (general) | 2,264 | — |
| [Godot Wild Jam #80](https://itch.io/jam/godot-wild-jam-80) | Godot community | 198 | 3,697 |
| [NaNoRenO 2024](https://itch.io/jam/nanoreno-2024) / [2025](https://itch.io/jam/nanoreno-2025) / [2026](https://itch.io/jam/nanoreno-2026) | Ren'Py/VN community | 147 / 182 / 94 | — |
| [Game Writing SIG Arcjam 2025](https://itch.io/jam/game-writing-sig-arcjam-2025) (21–24 Nov 2025) | IGDA Game Writing SIG + Arcweave; "judges… will look for… imaginative uses of Arcweave" | 119 | 1,383 |
| Arcweave "Lost Frequencies" Arcjam (Feb–Mar 2025) | Arcweave alone | 11 submissions (per [Arcweave Arcjams page](https://arcweave.com/arcjams)) | — |
| [inkJam 2025](https://itch.io/jam/inkjam-2025) (8th edition, 26 Sep–12 Oct 2025) | Community-run; states it is *not* associated with inkle | 16 | 88 |
| [WS24/25 – Yarn Spinner](https://itch.io/jam/ws2425-yarn-spinner) | University course jam (Game Design // UE), not Yarn Spinner | 22 | — |

- Rules on promoting a tool inside someone else's jam: **not found**. The examples above are tool-required jams (Arcjam), not sponsorships of general jams.
- DATA: Yarn Spinner sells "Yarn Spinner+" add-ons on itch.io — [yarnspinner.itch.io/yarn-spinner](https://yarnspinner.itch.io/yarn-spinner).

### Inferences
- For a dialogue tool, the realistic itch.io surface is the dialogue, narrative and interactive-fiction tags (243–302 tools each), not the global Tools list. With only a few hundred tools, a well-tagged free browser tool can plausibly reach the first page of a tag.
- Co-hosting a jam with an existing community gave 10× the entries of a tool's own jam (Arcweave: 119 vs 11). Narrative jams cluster at 15–200 entries, so a jam is a modest channel.
- NaNoRenO's drop from 182 to 94 entries (2025 to 2026) suggests VN jams aren't growing. That rests on one year of data.

### Gaps
- itch.io download or view numbers for any tool (not public).
- Participation (the "joined" counts) for these jams couldn't be parsed. I report entries only.
- Any published sponsor rule from GMTK, Brackeys or Godot Wild Jam on tool promotion: not found.

## 4. Engine asset stores, plugin listings and npm as discovery channels

### Takeaway
The Godot Asset Library is being replaced by the Godot Asset Store: stable since 22 May 2026, built into Godot 4.7, with reviews but no public download counts. OpenUPM *requires* an open-source licence, the Unity Asset Store *requires* Unity's standard EULA, and awesome-godot requires a free/libre licence. All three are friction points for FSL-1.1-MIT. Download data shows the dialogue niche is concentrated in Yarn Spinner and ink: Yarn Spinner gets 1,491 OpenUPM downloads a month while most packages get under 20, and inkjs gets 398k npm downloads a month while other dialogue runtimes get hundreds.

### Cited Findings
**Godot**
- DATA/official: the Godot Asset Store "is live and stable and will be fully integrated in Godot 4.7" (22 May 2026). The old Asset Library stays up for older engines but is deprecated and will become read-only "in the near future". Assets were not migrated automatically. Features: user reviews and ratings, publisher analytics, multiple versions, a changelog page and custom tags. Paid assets are "on the roadmap" — [Godot Foundation, 22 May 2026](https://godotengine.org/article/introducing-the-godot-asset-store/). The docs and guidelines still call it "currently in beta", which conflicts with the announcement — [Godot docs](https://docs.godotengine.org/en/stable/community/asset_store/what_is_asset_store.html), [store guidelines](https://store.godotengine.org/guidelines/).
- Store listing rules (official): the licence must match the listing and ship inside the download, and the licence file must contain the text plus a copyright line with year(s) and holder. "Descriptions cannot just be a URL to your repository." Tags can't be the asset's name. A **16:9** thumbnail is required and must not be dominated by text. **No licence whitelist is stated**, so the guidelines don't say whether source-available licences are accepted — [store.godotengine.org/guidelines](https://store.godotengine.org/guidelines/).
- DATA (my read, 24 Dec 2026): the Dialogue Manager store page shows "Reviews (63)", all positive, but **no download count**. It has a Patreon "Donate" button and was last updated 20 Dec 2026 — [store page](https://store.godotengine.org/asset/nathanhoad/dialogue-manager/).
- Legacy Asset Library rules (official): licence chosen from "a variety of free and open source software licenses". Approval is manual and "may take up to a few days". One engine version per entry. The repo must be on GitHub, GitLab or Bitbucket — [Godot docs](https://docs.godotengine.org/en/stable/community/asset_library/submitting_to_assetlib.html).
- DATA (my query of the [AssetLib API](https://godotengine.org/asset-library/api/asset?filter=dialogue&godot_version=any)): 36 assets match "dialogue" for any version (19 for 4.4). Results are ordered by last update by default, so every release bumps an asset up. Every result shows rating 0, and no download counts are exposed. **Dialogic** (6,271 GitHub stars, the most-starred Godot dialogue addon) appears only as a Godot 3.5 entry, so its Godot 4 version isn't on the AssetLib.

**OpenUPM (Unity)**
- Rule (official): "The package must be open-source and hosted on GitHub". Submission PRs that follow the template are merged automatically after CI. No featuring mechanism is described — [OpenUPM docs](https://openupm.com/docs/adding-upm-package.html).
- DATA (my query of [api.openupm.com/packages/extra](https://api.openupm.com/packages/extra), 24 Dec 2026): 4,367 packages; downloads in the last 30 days have a **median of 14**, mean 244.6, 90th percentile 70 and 99th percentile 5,429. Dialogue packages: `dev.yarnspinner.unity` **1,491** (864 stars); `com.inkle.ink-unity-integration` 143 (733 stars); `com.studio23.ss2.dialoguesystem` 46; `com.yontalane.dialog` 44; `com.storyflow.unity` 37; `com.fluid.dialogue` 13 (218 stars). Cross-checked against `https://package.openupm.com/downloads/point/last-month/dev.yarnspinner.unity` (1,491, 24 Nov–23 Dec 2026).

**Unity Asset Store**
- Rule (official support): Asset Store assets must use the standard Unity Asset Store EULA, and custom licences are not allowed unless the publisher is a Verified Solution — [Unity support](https://support.unity.com/hc/en-us/articles/115005853223-Is-it-possible-to-add-a-custom-license-to-my-asset); [Asset Store EULA FAQ](https://assetstore.unity.com/browse/eula-faq).
- Discovery surfaces: [Top Free](https://assetstore.unity.com/top-assets/top-free) and [Top Downloaded](https://assetstore.unity.com/top-assets/top-download) pages, a Free filter, and sorting by Popularity, Name, Price, Rating and Recently Updated. How "Popularity" is calculated isn't published.
- Listing guidance (official, partly dated): card image uploaded at 420×280, with only the asset title and publisher logo as text; no Unity logos or sale banners; images that are only Editor screenshots are barred. "If your screenshots do not communicate that then it will not sell" — [Unity support "What makes a great key image"](https://support.unity.com/hc/en-us/articles/210122403-What-makes-a-great-key-image-and-are-there-any-size-restrictions-); [Unity blog](https://blog.unity.com/games/create-asset-store-listings-that-showcase-your-skills).

**Unreal Fab**: discovery mechanics and licence rules for free listings were **not found**.

**npm (DATA, my query of `https://api.npmjs.org/downloads/point/last-month/{pkg}`, 24 Nov–23 Dec 2026)**

| Package | Downloads / month |
|---|---|
| inkjs (ink runtime) | 398,634 |
| yarn-bound (Yarn runtime wrapper) | 1,884 |
| react-dialogue-tree | 630 |
| twine-utils | 468 |
| ldtk | 197 |
| ink-react | 114 |
| @excalidraw/excalidraw (for scale) | 9,022,063 |

How npm search ranks packages in 2026: **not found**.

**GitHub releases as a distribution channel (DATA, my query of the GitHub releases API, 24 Dec 2026; release asset download counts only)**

| Repo | Total release downloads | Last 12 months |
|---|---|---|
| klembot/twinejs | 2,076,220 | 252,641 |
| mapeditor/tiled | 1,145,482 | 100,955 |
| deepnight/ldtk | 726,981 | 0 (no release since Jan 2024; v1.5.3 alone 380,622) |
| Orama-Interactive/Pixelorama | 370,452 | 217,871 |
| inkle/inky | 316,230 | 46,837 |
| RodZill4/material-maker | 97,557 | 60,714 |
| Dialogue Manager, Dialogic, Phantom Camera | 0 (they ship source zips or through the stores, so there's no count) | — |

**Curated "awesome" lists (DATA, my read of CONTRIBUTING files via the GitHub API, 24 Dec 2026)**
- [awesome-godot](https://github.com/godotengine/awesome-godot) (11,144 stars): "Projects must have a free/libre license" (it links to the GNU licence list).
- [Calinou/awesome-gamedev](https://github.com/Calinou/awesome-gamedev) (3,292 stars): "this list *only* contains freedom-respecting things!"
- [awesome-unity](https://github.com/RyanNielson/awesome-unity) (7,081 stars; last push Jan 2025): "not meant to be used as a list to advertise your own assets. Free or open-source assets should be prioritized".
- [magictools](https://github.com/ellisonleao/magictools) (18,111 stars): its contributing examples include proprietary entries (e.g., "SceneKit – Apple proprietary 3D game engine") with a :free: marker, so proprietary but free tools are accepted.

**Licence precedent in this niche**
- DATA/official: Yarn Spinner moved its *newer* products to the **Yarn Spinner Public License v1.0** (2026). It is not OSI-approved, as the page says ("we do not comply"). It bans building a "Competing Product" (such as a public dialogue tool or Yarn compiler) and AI training; existing tools stay MIT. Stated reason: the project costs about 3× what it earns in a good sales month — [yarnspinner.dev/yspl](https://yarnspinner.dev/yspl). Its HN submission got 2 points (DATA, HN Algolia item 48986234, 20 Jul 2026).

### Inferences
- FSL-1.1-MIT likely fails awesome-godot's and awesome-gamedev's free/libre test and OpenUPM's "must be open-source" rule. FSL isn't an OSI or FSF-listed licence; this inference comes from the licence definitions and wasn't tested with maintainers. The Godot Asset Store states no whitelist. The legacy AssetLib's licence list is FOSS-only. The Unity Asset Store would impose its own EULA in any case.
- If the Unity package or Godot addon (the runtime, not the editor) carries a permissive licence such as MIT, all these channels open. The HN and awesome-list evidence suggests runtimes are what these channels list anyway.
- The Godot Asset Store shows reviews but not downloads, and the AssetLib sorts by "updated". On both, frequent releases and a high review count are the visible signals. Dialogue Manager has 223 GitHub releases and 63 reviews.
- On OpenUPM a new dialogue package should expect tens of downloads a month (median 14) unless it's the category default.

### Gaps
- Godot Asset Store search ranking, featured slots and whether non-OSI licences are accepted: not documented.
- Unity Asset Store and Fab conversion data for free tools; Fab's free-listing licence rules: not found.
- npm search ranking factors in 2026: not found.

## 5. Product Hunt and Show HN for developer tools, 2025–2026

### Takeaway
Product Hunt now auto-launches at midnight PT. Moderators pick what's "featured" above the fold, and since Dec 2025 the leaderboard ranks by points (upvotes plus comments). Outcome data is self-reported and small-n: launches typically bring tens to a few hundred signups. Show HN is a lottery with a median of 2 points; only ~6% of posts reach 50+, and the effect decays within ~48 h. Narrative and dialogue tools have historically scored 1–4 points, while general-interest visual tools (pixel-art editors, level editors) reach 100–600.

### Cited Findings
**Product Hunt rules and mechanics**
- Official (help centre, dated 10 Mar 2026): "Our primary focus is on digital products and services". "We only feature products that are currently available." Not featured: waitlisted products, Kickstarter projects, most hardware, directories or lists, templates, boilerplates, courses, books, services and others. Open source, plugins and dev tools aren't mentioned — [PH Featuring Guidelines](https://help.producthunt.com/en/articles/9883485-product-hunt-featuring-guidelines).
- Official: the homepage is "curated by our team". Fitting the guidelines doesn't guarantee being featured — [PH help: homepage](https://help.producthunt.com/en/articles/484923-how-do-things-end-up-on-the-homepage).
- Official changelog ([producthunt.com/changes](https://www.producthunt.com/changes); the page omits years, which I inferred from its order):
  - **2 Sep 2025**: "Launch Now" was replaced by "Create Draft", and posts "will automatically go live at midnight PT".
  - **11 Oct 2025**: the "Featured | All" toggle was replaced by a "See all" expander, and "Moderators still choose what is featured above the fold". Newsletters became "The Leaderboard" (Mon–Fri) and "The Roundup" (Sun).
  - **11 Dec 2025**: the leaderboard ranks by **points**, "based primarily on upvotes with comments as an additional factor". A launch-day dashboard was added.
  - **28 Aug 2026**: "Coming Soon" pages retired.
- EXPERT OPINION (PH staff, Gabe Perez): "the curation has become even more necessary with the rise of AI development". This was said in a one-day "Randomized Leaderboard Day" experiment post (27 March; year not shown) — [PH forum](https://www.producthunt.com/p/general/introducing-randomized-leaderboard-day-on-product-hunt).
- Weak DATA, OLD: the claim that "only 10% get featured as of Sept 2024 (Tetriz.io data)", against 60–98% in 2020–2023, comes from a directory vendor's blog and isn't verified — [awesome-directories via scour.ing](https://scour.ing/p/https://awesome-directories.com/blog/product-hunt-launch-guide-2025-algorithm-changes).

**Product Hunt outcomes (all self-reported by makers; small n)**
- Nitrode (AI game engine): #3 Product of the Day on 28 Jul 2025 with 324 upvotes and 48 comments. It's the only gamedev tool found with confirmed rank data; traffic and signups weren't reported — [hunted.space / PH](https://hunted.space/dashboard/nitrode-ai-game-engine/launches/nitrode).
- Jots (developer journaling app): #3 Product of the Day on 2 Jun 2025 → 150 new signups and a PH newsletter feature — reported in PH forum threads ([PH forum](https://www.producthunt.com/p/general/what-s-your-real-conversion-outcome-from-a-product-hunt-launch)).
- Corbado (developer tool, Jan 2024, OLD): #4 Product of the Day and #1 Developer Tool of the week → "2x the traffic" and "4x" usual daily signups around launch day — [Corbado blog](https://www.corbado.com/blog/launch-developer-tool-product-hunt) (VENDOR).
- Other undated postmortems: 676 visits / 87 signups ("not mind-blowing"); 350 visitors / 2 signups; 330 uniques / 15 signups — [Indie Hackers: Songrender](https://www.indiehackers.com/product/songrender/product-hunt-post-mortem-330-uniques-15-signups--LzgjKO59aAEK1SsIIiH), and PH and DEV posts listed in [this PH thread](https://www.producthunt.com/p/general/how-do-you-actually-measure-the-success-of-a-product-hunt-launch).

**Show HN rules (official)** — [news.ycombinator.com/showhn.html](https://news.ycombinator.com/showhn.html)
- "Show HN is for something you've made that other people can play with."
- Off topic: "blog posts, sign-up pages, newsletters, lists". "Don't post landing pages or fundraisers."
- Asks makers to avoid barriers such as "signups or emails".
- "New features and upgrades ('Foo 1.3.1 is out') generally aren't substantive enough to be Show HNs."
- "Don't post quickly-generated one-offs; anybody can do that now."
- Asking friends to upvote or comment is "not ok".
- Posts appear on /shownew and move to /show after a small points threshold.

**Show HN outcomes**
- DATA (blog analysis, 23 Apr 2026, Daniel King; 188,085 Show HN posts 2012–Apr 2026 from HN Algolia; star analysis on 491 of the top 500 repos) — [Show HN by the Numbers](https://danfking.github.io/blog/2026/04/23/show-hn-by-the-numbers/):
  - Points: median 2, mean 13.5, 90th percentile 24, 99th percentile 263; 50+ points is the top 6%.
  - Volume: 28,302 Show HNs in 2025, about 3× the ~10k/year of 2012–2019.
  - Best posting slot: Monday 00:00 UTC, with a 10.8% chance of 50+. Worst: Thursday 06:00 UTC, 2.6%.
  - Stars: about 1.4 GitHub stars per HN point at the median, sublinear. Star half-life is about 24 h, and 92% of the effect is over within 48 h. Correlation between score and stars r = 0.29.
  - Caveats: final scores only; star counts are capped (lower bounds); the article has some internal arithmetic inconsistencies.
- Weak DATA: about 12.77% of 2025 Show HN launches were active commercial businesses 12+ months later (about 1,000 sampled, weighted to 24,513), and viral (100+ point) posts commercialised *less* often. The page has internal date inconsistencies, so trust is low — [SaaS City](https://saascity.io/blog/show-hn-vs-launch-hn-12-month-commercialization-study).
- Anecdotal DATA (founder postmortems, dates not captured): a front-page Show HN brought about 6k page views and about 500 unique HN visitors; another about 11.5k HN visits — [Indie Hackers](https://www.indiehackers.com/post/front-page-of-hn-the-full-postmortem-traffic-lessons-surprises-cbe9e0a7f6), [Indie Hackers](https://www.indiehackers.com/post/first-place-on-hackernews-stats-traffic-and-regs-46b8b95333). Vendor guides claim 5k–30k visitors in 24 h, and others 500–2,000. These ranges are unsourced and conflict — [daily.dev for Business](https://business.daily.dev/resources/hacker-news-marketing-developer-tools-show-hn-launch-day-sustained-coverage/) (VENDOR).

**Gamedev and narrative examples on HN (DATA, my query of [HN Algolia](https://hn.algolia.com/api/v1/search?query=dialogue&tags=show_hn), 24 Dec 2026)**

| Post | Points / comments | Date |
|---|---|---|
| Show HN: Friendly tool for writing game dialogue (we just hit 1.0!) | 1 / 0 | 2020-01-13 (OLD) |
| Show HN: Try Yarn Spinner, open source narrative game dev tool, in a web browser | 2 / 0 | 2022-03-27 (OLD) |
| Show HN: Yarn Spinner 3 Beta 1 is out | 1 / 0 | 2024-12-03 (OLD) |
| Show HN: CAML-Lint – a linter for narrative/quest JSON used in game design | 2 / 0 | 2026-01-09 |
| Show HN: Fine-tuned Qwen2.5-7B on 100 films for probabilistic story graphs | 101 / 20 | 2026-02-08 |
| Show HN: I built an offline, open-source desktop Pixel Art Editor in Python | 214 / 63 | 2025-08-11 |
| Show HN: Stipple Effect – a scriptable pixel art editor to make game art faster | 165 / 34 | 2024-08-13 (OLD) |
| Show HN: Unity like game editor running in pure WASM | 644 / 159 | 2023-09-26 (OLD) |
| Show HN: Stable Diffusion powered level editor for a 2D game | 395 / 89 | 2023-06-12 (OLD) |
| *LDtk: A modern and open-source 2D level editor* (not a Show HN; posted by a third party; links to itch.io) | 296 / 54 | 2021-06-20 (OLD) |
| *Twine is an open-source tool for telling interactive, nonlinear stories* (third-party posts) | 338 / 72 and 281 / 50 | 2022, 2019 (OLD) |
| Arcweave posts (all) | 1–4 points | 2019–2026 |
| Show HN: Excalidraw – Sketch Hand-Drawn Like Diagrams | 30 / 6 | 2020-01-25 (OLD) |

### Inferences
- On HN, narrative and dialogue tools have consistently scored 1–4 points. The high scorers are visual, broadly appealing tools, or posts framed around a technical angle. A Dialogue Forge Show HN should be priced as a ~6% chance of 50+ points, with any star or traffic bump gone within two days.
- Show HN rules favour a browser tool that works without signing up, which Dialogue Forge already is. A "v1.7 is out" framing would fall foul of the "Foo 1.3.1 is out" rule. The framing needs to be the tool itself, or the engine runtimes as something new to try.
- On PH, being featured is an editorial decision, and since late 2025 ranking is by points. The only gamedev tool with confirmed numbers (Nitrode, 324 upvotes) was AI-branded. I found no data on a non-AI dialogue tool on PH.

### Gaps
- Published traffic or signup numbers from a gamedev tool's PH or Show HN launch: not found.
- The share of PH launches featured in 2025–2026 from a reliable source: not found.
- Whether HN or PH treat source-available (non-OSI) projects differently: no rule found on either. HN commenters' reactions to FSL: not studied.

## 6. SEO and AI-assistant visibility: what's new or missing beyond the existing doc

### Takeaway
New since or missing from the existing doc:
- "Best X" listicles are the most-cited page type in ChatGPT's software answers (43.8%).
- ChatGPT cites pages whose titles match the query, and search results dominate what it cites.
- Reddit's share of ChatGPT citations has collapsed twice (Sept 2025 and Aug 2026), even though Reddit and Wikipedia still lead some citation rankings. On Google AI Mode, Fandom tops the list.
- Bing Webmaster Tools now reports AI citations (Copilot and Bing only).
- AI referral traffic now reaches ~79% of sites, but typically at 2–5 visits per 100 organic visits.

### Cited Findings
**Which sources get cited**
- DATA (VENDOR-published, 4 Dec 2025, Glen Allsopp; 750 top-of-funnel prompts in software, products and agencies; 26,283 source URLs) — [Ahrefs](https://ahrefs.com/blog/best-lists-research/):
  - "Best X" blog lists were **43.8%** of all cited page types.
  - Freshness: 79.1% of 1,100 lists were last updated in 2025.
  - 35% of cited best lists were on low-authority domains.
  - For *software*, first-party pages cited were general landing pages 37.2%, blog lists 34%, homepages 15.6% and documentation 7.6%.
  - Brands placed higher on lists were more often recommended. Ahrefs calls this a correlation, possibly list-structure bias.
- DATA (VENDOR-published, 15 Apr 2026, Louise Linehan; **1.4M ChatGPT prompts**; the page says "ChatGPT 5.2 prompts from February 2025", which is likely a typo for 2026) — [Ahrefs](https://ahrefs.com/blog/chatgpt-citations-study/):
  - About 50% of retrieved URLs were cited.
  - The "search" channel produced 88% of cited URLs. Reddit-channel URLs had a **1.93%** citation rate and made up 67.8% of *non-cited* URLs. YouTube had 0.51%.
  - Title–prompt similarity was 0.602 for cited pages and 0.484 for non-cited.
  - Natural-language URL slugs had an 89.78% citation rate, against 81.11% without.
  - Cited search pages had a median age of about 500 days.
- DATA (VENDOR-published, 14 Apr 2026; about **600,000 citation events**, US, Jan–Feb 2026) — [Similarweb](https://aisearch.similarweb.com/blog/most-cited-domains-llms/):
  - ChatGPT: wikipedia.org 13.15%, reddit.com 11.97%, openai.com 6.21%, youtube.com 2.67%, github.com 1.62% (#15), fandom.com 1.29%.
  - Google AI Mode: **fandom.com 7.16%**, wikipedia 5.21%, youtube 4.91%, reddit 4.19%, github 1.48% (#9).
- DATA (VENDOR-published, 26 Aug 2026, Cecilia Meis) — [Semrush](https://www.semrush.com/blog/reddits-citations-in-chatgpt-fall/):
  - 2025 (Semrush, 230k+ prompts): Reddit appeared in about 60% of ChatGPT responses in early Aug 2025 and about 10% by mid-Sep 2025.
  - 2026 (Promptwatch data): Reddit's share held at 3.8% from 18 Jul to 7 Aug 2026, slid after an 8 Aug change in how ChatGPT fans out queries, and averaged **0.5% on 14–17 Aug (−86%)**. Promptwatch calls this provisional.
  - Over the same period Reddit fell 11% in AI Overviews and 31% in AI Mode.
  - Explanations conflict: Kevin Indig ties the 2025 drop to Google removing `num=100`; Semrush suggests Reddit moved earlier in the pipeline. Axios also covered the drop on 20 Aug 2026 (the page returned 403 to me).
- Conflicting, unverified (search summaries only): LLM Pulse (11.4M answers) puts YouTube at 11.5% of answers overall but #27 on ChatGPT; GEOly (8.8M ChatGPT citations, Q3 2026) puts Reddit at 13.8% of ChatGPT citations; Peec AI (30M sources) ranks Reddit first across engines — [LLM Pulse](https://llmpulse.ai/blog/domains-ai-cited-most-2026/), [GEOly](https://www.geoly.ai/research/ai-citation-sources), [Search Engine Land on Peec AI](https://searchengineland.com/ai-search-engines-cite-reddit-youtube-and-linkedin-most-study-473138) (403 to me). **Which to trust:** Similarweb and Semrush/Promptwatch disclose their samples and windows. The Reddit share depends heavily on date (before or after Aug 2026) and engine, so no single figure holds.

**How ChatGPT search picks sources (official)**
- OpenAI says ChatGPT "typically rewrites your query into one or more targeted queries that it sends [to] those providers" and "sometimes partners with other search providers". The page links Microsoft's privacy statement and Shopify's policy but names no provider. Ranking: "ChatGPT considers how closely a page matches your question, how recent the information is, and what you're trying to do". Inclusion requires allowing OAI-SearchBot and OpenAI's published IP ranges. The page was updated the day before I read it — [OpenAI Help: ChatGPT search](https://help.openai.com/en/articles/9237897-chatgpt-search).
- Bing's role (reported, not confirmed by OpenAI for 2026):
  - OpenAI's VP of Engineering said in a Nov 2024 AMA that Bing is "an important one" (OLD).
  - A Peec AI log analysis (21 May–21 Jul 2026) reportedly found an OpenAI-owned index ("Labrador") plus three outside scraping providers.
  - The Information (2025) reported OpenAI used Google results via SerpApi.
  - All of this comes via secondary summaries ([Ethos Engine](https://ethosengine.io/insights/chatgpt-search-index-which-route-your-questions-take), [agenzy.lt](https://www.agenzy.lt/blog/does-chatgpt-use-bing-or-google)); treat it as uncertain.
- Official (Microsoft): **Bing Webmaster Tools "AI Performance"** went into public preview on **10 Feb 2026**. It shows citations, cited pages and grounding queries across Copilot, Bing AI summaries and "select partners" (unnamed), but no clicks and no ChatGPT data. **June 2026** added Intents, Topics, Citation Share and Compare — [Bing blog, Feb 2026](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); [Bing blog, Jun 2026](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare).

**How much traffic AI sends (new figures only)**
- DATA (VENDOR-published, 12 Nov 2026, SE Visible; **28,500 random sites**, Jan 2025–Sep 2026) — [SE Ranking / SE Visible](https://visible.seranking.com/blog/ai-traffic-adoption-study/):
  - Sites with any AI traffic: 39.7% → **79.2%**, and 99.7% of sites with 1,000+ monthly organic visits.
  - Typical ratio in Sep 2026: **2–5 AI visits per 100 organic visits**. 20% of sites get 5+ per 100.
  - ChatGPT sent about 3 of every 4 AI referrals (Jan–Apr 2026).
- DATA (VENDOR-published, Jun 2026, via search summary): ChatGPT 74.78%, Gemini 11.56%, Perplexity 7.23%, Copilot 3.51% and Claude 2.62% of AI referral traffic — [SE Ranking](https://seranking.com/blog/ai-traffic-research-study/). Another tracker (Previsible) gives ChatGPT 92.4%, which conflicts.
- EXPERT OPINION / anecdotal (developer tool): Vercel's CEO said ChatGPT went from about 1% to about 10% of Vercel sign-ups within about six months (2025). This is reported second-hand and I didn't find the original quote — [Sequoia "Training Data" podcast page](https://sequoiacap.com/podcast/training-data-guillermo-rauch); [secondary summary](https://wpsuites.com/blog/chatgpt-marketing-vercel-signups-strategy).

### Inferences
- Dialogue Forge's own ratio (39 ChatGPT vs 11 Google first sessions, from the existing doc) is far outside the 2–5 per 100 norm. That fits a tiny site whose few mentions are in AI answers, and it isn't a stable base.
- For "best dialogue editor" and "Twine/Godot dialogue alternative" prompts, the evidence points at fresh third-party "best X" lists and title-matched pages on the tool's own site as the citation pool. Reddit's weight in ChatGPT is now unstable.
- Fandom being the top AI Mode source shows AI Mode favours gaming-adjacent wikis. Wiki mentions in engine or plugin wikis could plausibly matter for Google's AI surfaces. That's an untested inference.

### Gaps
- Any AI-visibility study specific to game development or niche developer-tool queries: not found.
- Perplexity's current source selection (official docs): not checked.
- OpenAI's 2026 confirmation of its search providers: not found.

## 7. Case studies: small or solo-built tools that grew, with numbers

### Takeaway
The pattern in the numbers:
- The breakout tools started with an audience the maker already had: Excalidraw's founder's Twitter, LDtk's "Dead Cells director" story.
- They removed friction: Excalidraw "actively prevent[ed]… login".
- They spread through third parties: HN posts by others, YouTube coverage, embedding. Excalidraw's npm package now gets 9M downloads a month.
- The Godot addons that became category defaults (Dialogue Manager, Dialogic, Phantom Camera) grew alongside the engine, with frequent releases and multiple listings (GitHub, itch.io, AssetLib or Store, YouTube).
- The makers' own accounts of which channels drove growth are mostly missing.

### Cited Findings
- **Excalidraw** (non-gamedev free browser tool):
  - Started 1 Jan 2020. The initial push was the founder posting progress videos to his existing large Twitter audience. He "had to actively prevent people from adding title selection and login", gave commit access to anyone whose PR was merged, and reached about **12k unique active users, ~1.5k stars and 26 contributors in two weeks** — EXPERT OPINION + DATA, OLD — [Vjeux, 15 Jan 2020](https://blog.vjeux.com/2020/uncategorized/reflections-on-excalidraw.html).
  - Monthly active users went from 60K to 170K in year two, about 350K in year three and about 850K in 2024 (OLD) — [Excalidraw blog: year two](https://plus.excalidraw.com/blog/year-two), [year three](https://plus.excalidraw.com/blog/year-three), [2024](https://plus.excalidraw.com/blog/excalidraw-in-2024).
  - Today (DATA, my query): 138,012 GitHub stars; Discord 13,397; `@excalidraw/excalidraw` 9,022,063 npm downloads a month. Its 2020 Show HN got only 30 points.
- **LDtk** (Sébastien Bénard, Dead Cells director; MIT):
  - Positioned as "2D level editor from the director of Dead Cells" — [deepnight.net](https://deepnight.net/?p=4268).
  - A third-party HN post linking to its itch.io page got 296 points and 54 comments (20 Jun 2021, OLD).
  - DATA (my query): 5,230 stars and 726,981 GitHub release downloads (v1.5.3 alone 380,622). No release since Jan 2024.
  - The maker's own account of channels: not found.
- **Pixelorama** (Orama Interactive; built in Godot; browser version):
  - DATA (my query): 11,555 stars; 370,452 release downloads, **217,871 in the last 12 months**; #8 in itch.io Top Tools; Discord 1,930.
  - Its HN posts scored 1–3 points, so HN wasn't its channel. The maker's account: not found.
- **Tiled** (Thorbjørn Lindeijer; free): DATA (my query): 13,198 stars; 1,145,482 release downloads; #7 in itch.io Top Tools. The maker's account of channels: not found.
- **Aseprite** (source-available EULA since v1.1.8 in 2016, OLD; paid):
  - The source stays public, but compiled redistribution isn't allowed — [Aseprite dev blog, 1 Sep 2016](https://dev.aseprite.org/2016/09/01/new-source-code-license/), [Wikipedia](https://en.wikipedia.org/wiki/Aseprite).
  - DATA (my query): 41,783 stars; Discord 14,883; #13 in itch.io Top Tools at $19.99. Sales figures: not found.
  - This is the closest licence analogue to FSL: a source-available gamedev tool with a big community.
- **Dialogue Manager** (Nathan Hoad; MIT):
  - DATA (my query): 4,069 stars; 223 GitHub releases; own Discord 1,913; 63 positive reviews on the Godot Asset Store.
  - Also sold pay-what-you-want on itch.io ($10 suggested; 309 itch followers). The maker makes YouTube videos on Godot addons — [itch.io page](https://nathanhoad.itch.io/godot-dialogue-manager), [GitHub Sponsors](https://www.github.com/sponsors/nathanhoad).
  - Revenue and channel attribution: not found.
- **Phantom Camera** (ramokz; MIT): DATA (my query): 3,740 stars, 58 releases. Its README credits YouTube overviews by GameFromScratch and others in English, Spanish and Portuguese. Listed on both the AssetLib and the new Store — [GitHub](https://github.com/ramokz/phantom-camera). Download numbers: not public.
- **Material Maker** (RodZill4; MIT; solo): DATA (my query): 6,672 stars; 97,557 release downloads (60,714 in the last 12 months); Discord 3,237. The maker's account: not found.
- **Dialogic** (Godot dialogue addon; MIT): DATA (my query): 6,271 stars; Discord 3,058. Its Godot 4 version isn't on the AssetLib (only the 3.5 version is), so it grew without the engine listing.
- **Yarn Spinner**:
  - DATA (my query): core repo 2,903 stars; OpenUPM 1,491 downloads a month; Discord 2,987; sells Yarn Spinner+ on itch.io.
  - Official: the project costs about 3× what it earns in a good month, which prompted the 2026 YSPL — [yarnspinner.dev/yspl](https://yarnspinner.dev/yspl).
  - So even the category leader among dialogue runtimes is commercially fragile.

### Inferences
- In this niche, "growth" mostly means becoming the default answer inside one engine's ecosystem (Dialogue Manager or Dialogic for Godot, Yarn Spinner or ink for Unity). That status shows up as GitHub stars, store reviews and Discord size, not web traffic.
- The free-browser-tool pattern (Excalidraw) relied on an existing audience and zero-friction use. Its compounding channel was embedding (the npm package), which is analogous to a React player.

### Gaps
- First-person growth-channel accounts from the makers of LDtk, Pixelorama, Tiled, Material Maker, Dialogue Manager and Phantom Camera: not found in accessible sources. Their Reddit and X posts were out of reach.
- Sales or revenue for Aseprite and Dialogue Manager: not found.

## 8. Cross-channel: implications for a solo-built free gamedev tool

### Takeaway
On this evidence, engine-ecosystem listings and third-party mentions compound. Launch sites and HN spike for one to two days, and Reddit is rule-bound and unmeasurable from outside. The FSL licence closes several FOSS-only lists unless the runtimes are licensed separately.

### Cited Findings
- See sections 1–7. Key numbers: the OpenUPM median is 14 downloads a month while Yarn Spinner gets 1,491; Show HN's median is 2 points, 6% reach 50+, and 92% of the star effect is gone in 48 h; "best X" lists are 43.8% of ChatGPT's software citations; Arcweave got 119 jam entries co-hosted against 11 solo; Reddit hid member counts in Sep 2025; awesome-godot and OpenUPM require free or open-source licences.

### Inferences
1. **Licence split matters for reach.** OpenUPM ("must be open-source"), awesome-godot ("free/libre") and awesome-gamedev rule out FSL code. A permissively licensed Godot addon, Unity package and npm player would qualify where the FSL editor can't. The Unity Asset Store imposes its own EULA either way.
2. **The Godot Asset Store is new, built into the 4.7 editor, shows reviews rather than downloads, and has few dialogue entries.** Listing there early, keeping releases frequent and collecting reviews matches what visibly ranks. The AssetLib sorts by "updated", and Dialogue Manager has 63 reviews and 223 releases.
3. **Expect small numbers from package registries.** A new dialogue package on OpenUPM or npm typically sees tens to hundreds of downloads a month. The value is the listing as a mention or link, not the traffic.
4. **Show HN and Product Hunt are low-probability, short-lived spikes.** For dialogue tools, past HN posts got 1–4 points. If done, frame the post as "try it in the browser, no signup" (which fits the HN rules) and don't frame it as a version announcement.
5. **AI visibility follows third-party "best X" lists and title-matched pages more than Reddit**, whose ChatGPT share has collapsed twice. Being added to existing "best dialogue/narrative tools" lists and keeping /compare fresh lines up with the strongest measured signals. Bing Webmaster's AI Performance report is the only first-party citation data available (Copilot/Bing only).
6. **itch.io tag pages are small enough to rank on** (dialogue tag: 243 tools). Competitors are already there, and staff say outside traffic is what lifts Popular.
7. **Jams: co-host rather than host.** A tool-required jam with an existing community (Arcweave plus the IGDA SIG) got about 10× the entries of a solo jam.
8. **Own Discord: for support, not acquisition.** Comparable tools' servers hold about 0.5–1 member per GitHub star, and advice warns of empty servers when the founder isn't present.
9. **Reddit: verify rules by hand on the day of posting.** Use Resources/Tutorial-style posts in r/Unity3D and flaired posts in r/godot, and avoid direct promotion in r/gamedev (quoted as "not for self-promotion").

### Gaps
- No measured "results per hour" exists for any channel for a gamedev tool. Any ranking by results per hour has to be built from the proxies above.
