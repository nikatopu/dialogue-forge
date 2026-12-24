# Content and social channels for a small, free gamedev tool (2025–2026 evidence)

> **Correction (24 Dec 2026):** some YouTube numbers in this file were read from YouTube's RSS feeds, which YouTube's robots.txt disallows. The links now point to the public channel pages. Treat the YouTube counts marked "RSS-sourced" as unverified until re-checked there.


Research date: 24 December 2026. Scope: short-form video, long-form YouTube, social platforms, newsletters, creator partnerships, and case evidence for small developer tools aimed at game developers (context: Dialogue Forge, a free browser-based branching-dialogue editor, one person, near-zero budget, Godot and Unity plugins in the next release).

How to read the labels:
- **DATA**: a measured result. A vendor's own benchmark study is marked "DATA (vendor study)", with the sample size given.
- **PLATFORM STATEMENT**: a platform's own help page, blog post, or executive statement. It is a primary source for how that platform says it works, but it is not independent measurement.
- **EXPERT OPINION**: the view of a named practitioner or analyst.
- **VENDOR MARKETING**: promotional content, or a figure with no stated method.
- **OLD (>24 months)**: published before 24 Dec 2024.
- **Pulled from the public API or page on 24 Dec 2026**: numbers I collected myself from public, no-login endpoints (the Bluesky public AppView API, YouTube's public RSS feeds and channel pages (see the correction below), the Mastodon instance API, and the GitHub API). They are snapshots taken that day.

---

## 1. Short-form video (YouTube Shorts, Instagram Reels, TikTok): platform rules, benchmarks, and gamedev-tool evidence

### Takeaway
Platform rules shifted toward longer short-form and toward original content in 2025–2026: Shorts and Reels can both run up to 3 minutes and still be recommended, Instagram now withholds recommendations from accounts that mostly repost, and Instagram executives repeatedly name sends/shares as the key signal for reaching non-followers. The large benchmark studies agree that TikTok gives the most raw views and Reels the most shares, and that YouTube Shorts gives the fewest views per post. In gamedev specifically, the clearest numbers are on YouTube: educational Shorts from big channels can reach hundreds of thousands to over a million views, but a small tool-maker's Shorts get around 1,500–3,700 views, while that same tool-maker's long tutorials get 20,000–146,000 each.

### Cited Findings

**YouTube Shorts: platform rules**
- PLATFORM STATEMENT: on standard channels, square or vertical videos up to 3 minutes uploaded on or after 15 Oct 2024 count as Shorts (Official Artist Channels from 8 Dec 2025). A Short over 1 minute with any active Content ID claim is "blocked globally on YouTube": it can't be played or recommended. Shorts under 1 minute have no added limits. To keep a video out of Shorts, upload it at 16:9. — [YouTube Help, "Understand three-minute YouTube Shorts" (current page, read 24 Dec 2026)](https://support.google.com/youtube/answer/15424877?hl=en). The 3-minute rule itself dates from Oct 2024 (OLD in origin), but the help page is current.
- PLATFORM STATEMENT: since 31 Mar 2025, every play or replay of a Short counts as a view, with no minimum watch time. The old metric survives as "engaged views" in Advanced Mode, and YPP eligibility and earnings still use engaged views. — [TechCrunch, 26 Mar 2025](https://techcrunch.com/2025/03/26/youtube-is-changing-how-youtube-shorts-views-are-counted). This inflates Shorts view counts compared with long-form views and with pre-April-2025 Shorts.
- PLATFORM STATEMENT: YouTube says to "make your videos the appropriate length depending on the content." For short videos, relative watch time matters more; "absolute watch time is more important for longer videos." It also says "growth in views across uploads is not correlated with time between uploads", and it found "no correlation between break length and changes in views." — [YouTube Help, Performance FAQ (current)](https://support.google.com/youtube/answer/141805?hl=en)
- PLATFORM STATEMENT (secondary report, not verified against the original video): YouTube's Creator Liaison René Ritchie is quoted as saying a video should be "as long as it needs to be, but no longer", and Shorts product lead Todd Sherman as saying recommendations are independent of duration. — [Toptal](https://www.toptal.com/creator/post/youtube-shorts-length); [Piktochart](https://piktochart.com/blog/how-long-youtube-shorts/) (both VENDOR MARKETING blogs, undated)

**Instagram Reels: platform rules and statements**
- PLATFORM STATEMENT: from 21 Jan 2025, US creators can publish Reels up to 3 minutes, and "reels up to 3 minutes will be eligible to be seen by non-followers in places like the Reels tab and Explore" (before this, only Reels up to 90 seconds were). It also says: "One of the most effective ways to grow is to post original content consistently." Trial reels go to non-followers first. — [Instagram for Creators, "Finding success on reels in 2025", 21 Jan 2025](https://creators.instagram.com/blog/the-latest-with-instagram)
- PLATFORM STATEMENT (OLD, Dec 2024): Instagram launched trial reels in Dec 2024. A trial reel is not shown to followers. It can be shared to followers manually, or automatically if it performs well "based on the views it receives within the first 72 hours." — [Meta Newsroom, Dec 2024](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first/). A later expansion to all public accounts with at least 1,000 followers is attributed to Mosseri by [Social Samosa (date not confirmed)](https://www.socialsamosa.com/news-2/instagram-introduces-wider-access-trial-reels-9493132).
- PLATFORM STATEMENT: on 30 Apr 2026, Instagram extended its Reels originality rule (in force since 2024) to photos and carousels. Accounts that "primarily post unoriginal content" are no longer recommended, though posts to their followers are unaffected. Merely "adding a border, watermark, subtitles, or a credit in the captions" doesn't make a repost original. Eligibility comes back when "a significant percentage" of posts over a rolling 30 days are original. — [Instagram for Creators, 30 Apr 2026](https://creators.instagram.com/blog/rewarding-original-creators-on-instagram)
  - **Conflict:** press coverage reported a specific threshold of "10 or more times over the previous 30 days" ([Tubefilter, 30 Apr 2026](https://tubefilter.com/2026/04/30/instagram-removes-algorithm-recommendations-repost-content-aggregator); [PetaPixel, 30 Apr 2026](https://petapixel.com/2026/04/30/new-instagram-policies-target-reposted-content/), which returned 403 to my fetch). Instagram's own page gives no number. I trust Instagram's page for the rule and treat the "10 times" figure as unconfirmed.
- PLATFORM STATEMENT (OLD): Mosseri: "One of the most important signals we use in ranking is sends per reach" (share of viewers who DM the post to someone), and "don't force it as a creator." — [Search Engine Journal, 3 Jul 2024](https://www.searchenginejournal.com/instagram-algorithm-shift-why-sends-matter-more-than-ever/521389/). In Jun 2024 he said that when judging video performance, "I would look at sends per reach." — [Social Media Today, 10 Jun 2024](https://www.socialmediatoday.com/news/instagram-chief-shares-insights-into-its-algorithms-creator-monetization/718540/)
- PLATFORM STATEMENT (secondary, original video not checked): in a Jan 2025 video, Mosseri reportedly named watch time, likes and sends as the three most important signals: likes matter more for followers, sends more for reaching non-followers. He reportedly also said Instagram weighs watch time less than rivals do. — [Buzzincontent](https://www.buzzincontent.com/news/instagram-weighs-watch-time-less-than-rivals-shares-key-to-reaching-non-followers-mosseri-12759750) (date not confirmed on page)

**TikTok: platform guidance**
- PLATFORM STATEMENT (OLD): TikTok's Creator Rewards / Creativity Program pays only for videos over 60 seconds. At a late-2024 creator event, TikTok published "ten tips" for long-form video. — [Tubefilter, 27 Nov 2024](https://www.tubefilter.com/2024/11/27/tiktok-ten-tips-long-form-videos-creativity-summit-creator-rewards-program/)
- PLATFORM STATEMENT (OLD, 2021): TikTok's newsroom post on longer videos gives no ranking guidance. — [TikTok Newsroom, 21 Oct 2021](https://newsroom.tiktok.com/en-gb/discover-more-ways-to-create-with-longer-videos-on-tiktok)
- No 2025–2026 primary TikTok ranking guidance was found (see Gaps).

**Benchmark studies (note: definitions differ, so don't compare numbers across vendors)**
- DATA (vendor study): Metricool's 2026 short-form video report (published 26 Aug 2026; 6,177,375 videos from 375,462 accounts): TikTok "generates up to 42% more views than Instagram Reels" and "over 6 times more than YouTube Shorts." Reels lead in shares "across every account size" and in comments for most sizes. Detailed tables are gated behind a form. — [Metricool](https://metricool.com/short-video-report-2026). Per search snippets I could not open directly: for accounts with 10K–100K followers, Reels average 20.96 comments per video vs 13.95 on TikTok and 5.60 on Shorts; and for accounts up to 2,000 followers, TikTok gets nearly double Shorts' views ([Metricool ES](https://metricool.com/es/informe-video-corto/)).
- DATA (vendor study): Metricool's 2026 Social Media Study (39,762,999 posts, 1,059,949 accounts) headlines "Instagram Reels decline, YouTube views increase." — [Metricool press release](https://metricool.com/press-release-2026-social-media-study/). A later Metricool study, reported by others, says TikTok impressions per post fell 48% in 2026. — [Marketing4eCommerce](https://marketing4ecommerce.net/en/metricool-study-social-media-tik-tok-views-decline/) (secondary; sample not checked)
- DATA (vendor study): Socialinsider (published 16 Jan 2026, modified 4 Nov 2026; ~198M organic posts from 1.16M brand accounts with 1K–1M followers). Engagement rate by followers: TikTok 2.50% (2024) → 3.70% (2025); Instagram 0.50% → 0.48%; Facebook 0.15% → 0.15%; X 0.15% → 0.12%. The page contradicts itself: one section gives TikTok 3.73%, and a Q3 2026 section gives 2.50%. — [Socialinsider benchmarks](https://www.socialinsider.io/social-media-benchmarks)
- DATA (vendor study): Buffer's benchmark roundup (7 Jan 2026) gives TikTok 4.86% and Instagram 4.3% (accounts under 1K followers 5%; 10–50K 3.7%), and names Reels the Instagram format "for maximum reach." Instagram sample: 27M+ posts from 273K accounts. — [Buffer](https://buffer.com/library/social-media-marketing-statistics/). These rates differ from Socialinsider's by roughly 10× because the two calculate engagement rate differently. Use each only within its own dataset.
- DATA (vendor study): Dash Social H2 2025 gives Instagram Reels a 2.7% engagement rate per view vs 2.3% for single images. — [Dash Social PDF](https://pages.dashsocial.com/hubfs/social-media-benchmark/2025/H2/instagram.pdf)
- DATA (vendor study, OLD): Buffer's analysis of "millions" of TikToks (published 22 May 2024): "Videos longer than 3 minutes received, on average, more than double the views of videos between 6 and 10 seconds"; 0–3-second videos did worst. Figures are averages, not medians. — [Buffer](https://buffer.com/resources/best-tiktok-video-length/)
- VENDOR MARKETING: Hootsuite recommends 20–35 seconds for TikTok and 15–45 seconds for Shorts, and says "A 25-second video watched all the way through beats a 2-minute clip people quit halfway." No dataset is cited. — [Hootsuite blog](https://blog.hootsuite.com/how-long-should-a-social-media-video-be/). **Conflict:** this contradicts Buffer's measured (if old) result that longer TikToks average more views. I trust measured data over unsourced advice. Platform statements (YouTube: "appropriate length"; Instagram: 3 minutes is recommendable) point to length mattering less than retention.
- No 2025–2026 Hootsuite, Sprout Social, Later, Rival IQ or Emplifi study isolating hook length or the "first 3 seconds" with a disclosed sample was found. Sprout's "hook in the first three seconds" line is advice, not a measurement. — [Sprout Social video stats](https://sproutsocial.com/insights/social-media-video-statistics/)

**Gamedev evidence: Shorts vs long-form on the same channels (YouTube RSS / public pages, read 24 Dec 2026; RSS-sourced, re-check on the channel page; Shorts counts after Mar 2025 use the looser "view" definition)**
- DATA: **Brackeys** (1.95M subscribers). Long: "How to make 3D Games in Godot" (9 Feb 2025) 2,438,488 views; "Lighting in Godot for Beginners" (8 Jun 2025) 493,901. Short: "Lighting in Godot #gamedev #godot" (11 Jun 2025) 167,824; "3D Video Game Assets in 1 Minute" (11 Feb 2025) 247,871. — [Brackeys channel](https://www.youtube.com/channel/UCYbK_tjZ2OrIZFBvU6CCMiA); [channel](https://www.youtube.com/channel/UCYbK_tjZ2OrIZFBvU6CCMiA/about)
- DATA: **GDQuest** (324K subscribers). Explainer Short "Here's Why Gamedevs Stick 3D Characters in Capsules" (8 Nov 2024) 1,462,796 views, vs long "3D TUTORIAL: Make a Smooth 3D Character Controller in Godot 4" (9 Oct 2024) 316,882. "Your First 3D GAME From Zero in Godot 4" (11 May 2025) 523,075. Feature-news Shorts ("Godot 4.3 Can …", 15 Aug 2024) got 15.8K–62K. A 2025 VFX Short got 35,442. — [GDQuest channel](https://www.youtube.com/channel/UCxboW7x0jZqFdvMdCFKTMsQ)
- DATA: **Nathan Hoad** (solo author of the Godot Dialogue Manager addon; 7.6K subscribers, 541,155 lifetime views, 31 videos). His Shorts from Dec 2025–Jan 2026 tagged #gamedev #godot got 1,513–3,704 views each. His dialogue tutorials got 20K–146K each (details in section 2). — [Nathan Hoad channel](https://www.youtube.com/channel/UCZrNPqjLoBUY66z1hPm8Qug); [videos page](https://www.youtube.com/channel/UCZrNPqjLoBUY66z1hPm8Qug/videos)
- EXPERT OPINION / VENDOR MARKETING (games, not tools): guides for indie games say "before-and-after comparisons" and short gameplay or devlog progress clips work on TikTok, that "A devlog clip of you adjusting menu alignment for 15 seconds won't stop anyone from scrolling", and that reposted long-form "consistently underperform[s] natively edited short clips." — [presskit.gg field guide (undated)](https://presskit.gg/field-guides/tiktok-indie-game-marketing)

### Inferences
- For a dialogue tool, a Short is mainly a distribution experiment: its view count is inflated and it converts weakly. The tool-maker example (Nathan Hoad) shows Shorts at about 1–5% of his tutorial views. The Shorts that worked for big gamedev channels were *concept explainers* ("why capsules?") with broad gamedev appeal, not product demos.
- On Reels, Instagram's stated levers are sends/shares to non-followers and originality, and Metricool's data says Reels lead in shares. A clip a developer would DM to a teammate (say, a "write branching dialogue in 30 seconds" before/after) fits that mechanism better than a feature list.
- Trial reels test a clip on non-followers without exposing a tiny follower base to a flop. Access appears tied to a 1,000-follower minimum (unconfirmed), which a single-digit account wouldn't meet.
- Shorts over 1 minute that use claimed music are blocked. Tool demos should use royalty-free or original audio.

### Gaps
- No 2025–2026 TikTok Creator Academy or Newsroom page on ranking or length was retrievable. TikTok guidance above is OLD.
- No measured study (2025–2026) comparing devlog vs tutorial vs before/after short clips for *software tools* was found. The only comparisons are the channel snapshots above.
- Hootsuite, Sprout, Later, Rival IQ and Emplifi 2025–2026 short-form studies with disclosed samples on length or hooks were not found or were gated. Metricool's detailed tables are gated.
- Mosseri's Jan 2025 "three signals" video was not viewed directly.

---

## 2. Long-form YouTube for gamedev tools: what formats get views, search vs browse, length

### Takeaway
On YouTube, tutorials named after what developers search for ("beginner dialogue tutorial for Godot 4") get the most views for dialogue tools, at 5–8 minutes. Release-overview and promo videos get far fewer. Big engine-tutorial channels reach millions. Small tool channels, including vendors' own channels, mostly get hundreds to low thousands per video. The exception is the solo developer who teaches the broader problem as well as the tool. YouTube says search ranks on how well a video matches the query and how viewers engage with it, and that length should fit the content.

### Cited Findings
- PLATFORM STATEMENT: search ranks on "How well the title, description, and video content match the viewer's search" and on which videos get the most engagement for that search. "Search results are not a list of the most-viewed videos for a given search." Home and Suggested find videos for viewers based on "How well your video has interested and satisfied similar viewers", and "Suggested Videos are ranked to offer your audience videos they're most likely to watch next." "Not all videos are eligible to be recommended." — [YouTube Help, Performance FAQ](https://support.google.com/youtube/answer/141805?hl=en)
- PLATFORM STATEMENT (secondary): Creator Liaison René Ritchie clarified (2024) that Home recommendations depend mainly on how viewers who arrive from Home respond, so external or Google-search traffic doesn't hurt recommendation performance. — reported by [Search Engine Roundtable](https://www.seroundtable.com/youtube-seo-traffic-sources-37685.html) and [Search Engine Journal](https://www.searchenginejournal.com/does-google-traffic-affect-youtube-recommendations-what-to-know/540280/) (original post not opened)

**Dialogue-tool channels (DATA, pulled from YouTube public pages/RSS on 24 Dec 2026; RSS-sourced, re-check on the channel page)**
- **Nathan Hoad** (Godot Dialogue Manager, solo developer; [videos page](https://www.youtube.com/channel/UCZrNPqjLoBUY66z1hPm8Qug/videos)):
  - "Beginner dialogue tutorial for Godot 4": 146K
  - "Using Dialogue Manager 3 in Godot 4.3": 78K
  - "How I make cut-scenes for my game" (17 Aug 2024, 5:05): 69,815
  - "Dialogue Manager addon for Godot 4": 29K
  - "Dialogue balloons with portraits in Godot 4": 29K
  - "An overview of Dialogue Manager 4 for Godot" (16 Aug 2026, 8:31): 26,237
  - "Custom dialogue balloons in Godot" (11 May 2025, 5:18): 24,180
  - "Dialogue balloons with talk sounds in Godot 4": 20K
  - "Combat State Machines in Godot 4": 18K
  - "Dialogue in Godot for C# developers": 9.9K
  - Non-dialogue devlog-style videos for his own game: 366–9K
  - Channel: 7.6K subscribers, 541,155 lifetime views.
  - The addon's GitHub repo has 4,069 stars (created 26 Jan 2022). — [GitHub API](https://api.github.com/repos/nathanhoad/godot_dialogue_manager)
- **Yarn Spinner** (official channel: 581 subscribers, 29,379 lifetime views, 11 videos). "Getting Started with the Yarn Spinner 3 Dialogue Tool for Unity" (16 May 2025, 6:16) 13,340 views. "Get started with Yarn Spinner for Godot!" (31 Oct 2026) 1,048. Other videos 407–4,947. — [Yarn Spinner channel](https://www.youtube.com/channel/UCzn3VnKsje0td8QzyE_LlqA); [channel](https://www.youtube.com/channel/UCzn3VnKsje0td8QzyE_LlqA/about). Yarn Spinner's docs embed the getting-started video in the Unity quick start. — [Yarn Spinner docs](https://docs.yarnspinner.dev/yarn-spinner-for-unity/example-project-1)
- **Pixel Crushers** (Dialogue System for Unity; 3.27K subscribers, 1,072,505 lifetime views, 145 videos). 2026 how-to and integration videos got 219–803 views each, for example "Dialogue System for Unity 2.3 Quick Start" (18 Nov 2026) at 338. — [Pixel Crushers channel](https://www.youtube.com/channel/UCzjJjdKeVL0AkHJPZ5ybnKw)
- **Arcweave**: its site links to [youtube.com/@arcweave6449](https://www.youtube.com/@arcweave6449), but I couldn't resolve the channel's stats. The handle "@arcweave" belongs to an unrelated Minecraft-server channel.
- **Engine-tutorial channels for scale**: Brackeys' "How to make a Video Game – Godot Beginner Tutorial" (28 Apr 2024) 10,497,190 views; "How to program in Godot – GDScript Tutorial" 2,588,139. GDQuest's "Your First 3D GAME From Zero in Godot 4" 523,075. — channel links in section 1.
- **Name collision**: the YouTube handle **@DialogueForge** is held by an unrelated channel (11 subscribers; two Oct 2024 "fake text story" Shorts). — [YouTube channel](https://www.youtube.com/channel/UCCsz_TnnaRXHxiH4S1yet8g)
- EXPERT OPINION (OLD): Chris Zukowski: "Yes, you can get significant traffic from YouTube, BUT you must dedicate all of your time to posting videos… it is a full time job." (This was about devlogs for games.) — [How To Market A Game FAQ, 14 Mar 2023, updated 2 Nov 2023](https://howtomarketagame.com/?p=2892)

### Inferences
- Nathan Hoad's channel is the closest analogue to Dialogue Forge. His most-viewed video is a generic problem-solving tutorial ("beginner dialogue tutorial for Godot 4"), not a product pitch. That fits YouTube's statement that search ranks on matching the query. Engine-plus-task titles ("dialogue in Godot 4", "dialogue in Unity") are search terms with steady demand.
- Vendor channels (Yarn Spinner, Pixel Crushers) get low per-video views despite established products. A tool's own channel probably works mainly as docs embedded in onboarding (Yarn Spinner's pattern), not as a discovery channel. Exceptions are a broad getting-started tutorial and appearances on larger channels.
- Typical length of the best-performing dialogue-tool videos: about 5–8.5 minutes.
- Because Nathan Hoad's channel and repo grew together, it's plausible that tutorials helped adoption. This is correlation, not proof of cause.

### Gaps
- The traffic-source split (search vs browse vs suggested) for any gamedev tool channel isn't public. That data sits only in YouTube Studio.
- I couldn't get Arcweave's YouTube statistics or the full catalogues of the larger tool channels (only the 15 newest videos come through RSS).
- No official 2025–2026 Creator Insider video on tutorial or search traffic was viewed directly.
- Search summaries mention an Indie Hackers SaaS founder calling YouTube "our highest performing marketing channel", with videos found mostly through search. I didn't identify or open the specific post, so this is excluded from the findings.

---

## 3. X, Bluesky, Mastodon, LinkedIn, Threads for game developers: users, migration, feeds, links, hashtags, engagement

### Takeaway
Bluesky's active use has roughly halved since its late-2024 peak (about 10M mobile MAU in mid-2026). Even so, it hosts the most organized gamedev discovery layer of any network: opt-in hashtag custom feeds, the largest liked by 9,329 users, which deliver posts to people who don't follow you. X is still far larger, but independent data shows link posts from non-Premium accounts get roughly zero engagement since March 2025, even though X denies "deboosting." LinkedIn reach also drops with links (−16% to −28% impressions). Threads is growing in daily users. No gamedev-specific data on Threads or LinkedIn was found. Mastodon's main gamedev server is small: 4,332 monthly active users.

### Cited Findings

**User numbers and trends**
- DATA (Similarweb via TechCrunch, 11 Aug 2026):
  - Bluesky mobile MAU 10.4M in Jun 2026 (−27.2% YoY); mobile DAU about 3M in Jul 2026 (−25.6% YoY).
  - Quarterly average MAU fell from about 22.1M (Q4 2024) to 10.7M (Q2 2026), roughly −52%. DAU/MAU about 29%, similar to Threads.
  - Nearly 46M registered accounts; Bluesky doesn't publish active-user figures.
  - X: about 302M mobile MAU (Jun 2026, −3% YoY) and 123.7M mobile DAU (Jul 2026, −7%).
  - Threads: DAU 147M (Jul 2026, +21.3% YoY).
  - The data doesn't show Bluesky users going back to X.
  - — [TechCrunch](https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/)
- PLATFORM STATEMENT: Bluesky says its decline has slowed each quarter (company claim, reported in the same coverage). — [TechCrunch](https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/)
- DATA (Pew, 29 May 2025): Bluesky has caught on with many news influencers, but X remains more popular. — [Pew Research](https://www.pewresearch.org/short-reads/2025/05/29/bluesky-has-caught-on-with-many-news-influencers-but-x-remains-popular/) (read via search summary)

**Gamedev migration to Bluesky**
- EXPERT OPINION (OLD, anecdotal): *Game Developer* (Bryant Francis, 18 Nov 2024) interviewed developers who moved to Bluesky. Finji was setting up game accounts there "citing growth and engagement." Polygon Treehouse saw better engagement for Mythwrecked posts than on other platforms. Robert Yang said Bluesky isn't suppressing off-platform links. Developers praised custom feeds and starter packs. Monica Fan stayed on X because Asian developers hadn't moved. The article gives no follower or engagement figures. — [Game Developer](https://gamedeveloper.com/business/what-are-game-developers-getting-out-of-bluesky-)
- I found no 2025–2026 survey measuring how many game developers are on Bluesky vs X (see Gaps).

**Bluesky gamedev custom feeds and how hashtags feed them (DATA, Bluesky public API, 24 Dec 2026)**
- "Game Dev" by trezy.codes: **9,329 likes** (the most-liked gamedev feed). Its description reads: 'Opt in with "game", followed by animation, art, audio, design, dev, jam, lighting, music, narrative, or writing. Opt out with #Private, #NoFeed, or #NoGameDev.' — [API record](https://public.api.bsky.app/xrpc/app.bsky.feed.getFeedGenerator?feed=at://did:plc:4jrld6fwpnwqehtce56qshzv/app.bsky.feed.generator/game-dev); [feed page](https://bsky.app/profile/trezy.codes/feed/game-dev). Trezy also runs a games-industry labeler and recommends including #GameDev so an intro post shows up in the feed. — [atprotocol.dev](https://atprotocol.dev/tech-talk-trezy-games-industry-labeler-game-dev-feed/)
- Other feeds and like counts (all from the [popular-feeds API query](https://public.api.bsky.app/xrpc/app.bsky.unspecced.getPopularFeedGenerators?query=game%20dev)):
  - "Godot 💙" (steinmakesgames): 1,087 likes. Combines #godot, #godotengine, #gdscript, and godot + #gamedev.
  - "Indie Devs & Games" (patrickhenschel.de): 974.
  - "Game Dev 💙" (steinmakesgames): 684.
  - "Game Narrative & Writing" (gregbuchananwriter.com): 625.
  - "Invisible Game Devs 👻" (posts under 3 likes from the last 24 hours): 502.
  - "Screenshot Saturday" (trezy.codes; opt in with #ScreenshotSaturday): 454.
  - "Indie Dev" (idreesinc.com; personal projects, open source, gamedev): 350.
  - "Godot Tips & Tricks" (#GodotTips): 95.
  - "Unity Engine" (#Unity3D, #Unity2D, #UnityEngine): 49.
  - "Game Dev Daily #s" (follows #wishlistwednesday, #turnbasedthursday, #screenshotsaturday, #indiedevhour, #horrorfriday): 44.
- Volume and engagement in the feeds (DATA, my sample):
  - Trezy's Game Dev feed: about 487 posts between 15:06 and 17:16 UTC on 24 Dec 2026, roughly 200+ posts an hour. Across 492 recent posts, median likes were 3, the 90th percentile 7, and 14% had zero likes. Posts were only hours old, so these counts are biased low.
  - Trezy's Screenshot Saturday feed: 491 newest posts covering 19–24 Dec 2026, with 288 created on Saturday 19 Dec (the sample didn't reach the start of that day). Median likes 8, 90th percentile 18, max 1,090, 1% with zero likes. Roughly 221 of 491 had a video embed (crude detection).
  - — [getFeed API](https://public.api.bsky.app/xrpc/app.bsky.feed.getFeed?feed=at://did:plc:4jrld6fwpnwqehtce56qshzv/app.bsky.feed.generator/screenshot-sat&limit=100)
- Follower counts of dialogue and tool accounts on Bluesky (DATA, [getProfiles API](https://public.api.bsky.app/xrpc/app.bsky.actor.getProfiles?actors=yarnspinner.dev&actors=inkle.co), 24 Dec 2026):

  | Account | Followers |
  |---|---|
  | godotengine.org | 46,155 |
  | trezy.codes | 10,685 |
  | inkle.co | 7,032 |
  | gdquest.com | 4,576 |
  | yarnspinner.dev | 2,978 |
  | nathanhoad.net | 850 |
  | pixelcrushers.bsky.social | 600 |
  | arcweave.com | 345 |
  | articydraft.bsky.social | 79 |
  | dialogueforge.bsky.social | 4 (11 posts, account created 28 Aug 2026) |

- Search note: Bluesky's `searchPosts` endpoint on public.api.bsky.app returned 403, so I couldn't count hashtag posts directly. I used only the feed and profile endpoints.

**Mastodon (DATA, instance APIs, 24 Dec 2026)**
- mastodon.gamedev.place (the main gamedev server): 35,827 accounts, **4,332 active in the last month**, and about 11,800–12,500 posts a week in recent weeks. — [v1 instance](https://mastodon.gamedev.place/api/v1/instance); [v2 instance](https://mastodon.gamedev.place/api/v2/instance); [activity](https://mastodon.gamedev.place/api/v1/instance/activity)
- On mastodon.social, #ScreenshotSaturday on Sat 19 Dec 2026 drew 81 uses from 76 accounts. Other days that week saw 2–13. These counts cover only what that server sees. — [tag API](https://mastodon.social/api/v1/tags/screenshotsaturday)

**Links: X**
- DATA (vendor study): Buffer analysed 18.8M X posts from 71K accounts (published 14 Oct 2025). Since March 2025, link posts from regular (non-Premium) accounts have a median engagement rate "stuck at zero." As of Aug 2025, Premium link posts got about 0.28%, versus regular text about 0.40% and Premium text about 0.90%. Premium accounts get roughly 10× the reach of regular ones. The cause isn't established. — [Buffer](https://buffer.com/resources/links-on-x/)
- PLATFORM STATEMENT: X head of product Nikita Bier (Oct 2025): "For creators, a common complaint is that posts with links tend to get lower reach … the web browser covers the post and people forget to Like or Reply." X tested a new in-app link experience. — [Nieman Lab, Oct 2025](https://www.niemanlab.org/2025/10/x-makes-overtures-to-journalists-with-new-feature-designed-to-improve-reach-for-links/). Bier also said "Links are not deboosted." — [Roboin, 20 Oct 2025](https://roboin.io/article/en/2025/10/20/x-product-chief-denies-rumor-that-link-posts-are-deboosted/). Musk later replied "We haven't for over a year" (exact date not confirmed). — [Free Press Journal](https://www.freepressjournal.in/tech/x-product-head-nikita-bier-confirms-link-penalty-removed-over-a-year-ago-tells-mark-zuckerberg-he-can-post-them-directly)
- **Conflict:** X says there's no link penalty, while Buffer's large dataset shows near-zero engagement on non-Premium link posts. I trust the measured outcome (what a small account will experience) over the stated policy. The mechanism doesn't change the result.

**Links: LinkedIn**
- DATA (vendor study): Buffer, published 21 Dec 2026 (22.5M posts over 365 days, 362,033 channels; 3.1M+ link posts compared with no-link posts from the same account in the same month):

  | Link placement | Impressions | Engagements | Engagement rate |
  |---|---|---|---|
  | Preview card | −28% | −44% | 1.29% → 1.01% |
  | URL in the post text | −16% | −16% | unchanged |
  | Link in the account's own first comment | +15% | +6.5% | — |

  The first-comment result is "promising rather than proof" because those accounts chose the tactic themselves (n=107,045 posts). — [Buffer](https://buffer.com/resources/data-linkedin-links/)

**Engagement by platform**
- DATA (vendor study): Buffer analysed 1.7M posts from 56K users (published 10 Mar 2025). Median engagements per post: X 4, Threads 4–5, Bluesky 3–4. Averages: X 328, Threads 58, Bluesky 21. That gap means a few viral posts dominate on X. — [Buffer](https://buffer.com/resources/x-threads-bluesky-data/)
- DATA (vendor study): Buffer's 2026 engagement report estimates that replying to comments lifts engagement by +42% on Threads, +8% on X and +5% on Bluesky. — [Buffer State of Social Media Engagement 2026](https://buffer.com/resources/state-of-social-media-engagement-2026/) (figure read via search summary)
- DATA (vendor study): Buffer's 2026 roundup gives LinkedIn a 6.5% median engagement rate (6% → 8.01% over Jan 2024–Jan 2025) and X 2.15% (down from 3.47%). Text-only posts were X's best format, and PDF carousels LinkedIn's. — [Buffer](https://buffer.com/library/social-media-marketing-statistics/)

**Weekly hashtag rituals**
- DATA (from feeds, see above): #ScreenshotSaturday has dedicated Bluesky feeds (Trezy's, 454 likes) and a weekly spike on Mastodon. The "Game Dev Daily #s" feed also follows #wishlistwednesday, #turnbasedthursday, #indiedevhour and #horrorfriday.
- VENDOR MARKETING (undated): one guide calls X "still the home base for #ScreenshotSaturday" and says Bluesky and Mastodon are growing communities where it's active. It also recommends question-style captions over changelogs. — [Bugnet blog](https://bugnet.io/blog/how-to-use-screenshot-saturday-effectively). #IndieDevHour is described as a Wednesday 7pm GMT event on X in an undated, likely OLD Twitter hashtag guide. It surfaced in search, but I didn't open it, so which guide it was is unverified: [Big Boss Battle](https://bigbossbattle.com/?p=49741) or [Gamedev Dairy](https://gamedevdairy.substack.com/p/which-twitter-hashtags-can-maximize).
- I found no measured 2025–2026 engagement data for these hashtags on X.

### Inferences
- For a single-digit-follower account, Bluesky's opt-in hashtag feeds are the one place a post reliably reaches people who don't follow you. Trezy's Game Dev feed is liked by 9,329 users and admits posts by hashtag (#GameDev, plus game-narrative and game-writing tags per its rule), and there are separate Godot and Unity feeds. The flip side: the Game Dev feed carries 200+ posts an hour, so a post is visible only briefly, and the median post gets about 3 likes.
- Among dialogue-tool peers, Bluesky followings are modest: Yarn Spinner about 3K, inkle 7K, Arcweave 345. That suggests a ceiling for tool accounts in the low thousands even after years.
- On X, a small free account posting a link will probably get near-zero engagement. Native media with the link in a reply or bio is the measured workaround (Buffer says it is "not foolproof"). On LinkedIn, a URL in the text costs less reach than a preview card.
- Mastodon gamedev.place's roughly 4.3K monthly active users make it a niche, community-scale channel.

### Gaps
- No 2025–2026 survey of where game developers (as opposed to news influencers or the general public) post or read was found. The GDC 2026 State of the Industry survey covers marketers' platforms for games (section 4) but no X/Bluesky split.
- No gamedev-specific data on Threads or LinkedIn was found.
- No measured engagement for #ScreenshotSaturday, #WIPWednesday or #IndieDevHour on X in 2025–2026.
- Bluesky hashtag post counts couldn't be measured because public search returns 403.

---

## 4. Expert evidence on social media for game developers (Zukowski, Carless) and anything specific to tools

### Takeaway
Both leading game-marketing analysts treat social posting as a weak lever for games compared with festivals, streamers, demos and Steam features. Zukowski ranks Twitter last of six wishlist sources and says Instagram rarely works. GameDiscoverCo's recent data points to short-form video and organic visual platforms (YouTube, Twitch, TikTok) as where PC and console discovery happens. Neither publishes analysis specific to developer *tools*. Their evidence is about selling games to players, a different audience and funnel.

### Cited Findings
- EXPERT OPINION / DATA (OLD; survey of "over 100 games"): Zukowski ranks wishlist sources by effectiveness as "1. Festivals 2. TikTok (if you have the right type of game for it) 3. Streamers 4. Reddit 5. The Press 6. Twitter." On Instagram: "Nope… I have never seen significant visibility come from Instagram." YouTube is "a full time job." — [How To Market A Game FAQ, 14 Mar 2023 (updated 2 Nov 2023)](https://howtomarketagame.com/?p=2892)
- DATA (OLD, single case, developer's own estimate): for Infinitum: The Backrooms Story, the developer "figure[s]" 330K Instagram Reel views ≈ 1,000 wishlists, and estimated a 3.8M-view post would have brought about 15,000 had the Steam page been live. — [How To Market A Game, 11 Sep 2023](https://howtomarketagame.com/2023/09/11/three-inspiring-marketing-success-stories/)
- DATA: Zukowski's ten most recent posts (11 Aug – 19 Nov 2026) cover Steam Next Fest, festivals, wishlist inflation, AI cloners and Steam-page tools. None cover social platforms. — [How To Market A Game blog index](https://howtomarketagame.com/blog/)
- DATA: GameDiscoverCo's Steam Fan Snapshot (7 Apr 2026; about 10,000 initial responses): short-form video discovery "varies by >2x across different types of game," and one title (Webfishing) over-indexes at 69% on word of mouth. — [GameDiscoverCo newsletter](https://newsletter.gamediscover.co/p/what-the-steam-fan-snapshot-tells). Search snippets attribute a "36% of respondents" figure for short-form video as a key discovery method (ahead of traditional media sites at 28% and Reddit-style forums at 29%) to a GameDiscoverCo issue. I couldn't verify it in the text because the chart is an image.
- EXPERT OPINION (Carless/GameDiscoverCo, Aug 2025 issue, via search snippet): console and PC hits "spread via word of mouth and organic visual social media (like Twitch, YouTube, TikTok)." — [GameDiscoverCo](https://newsletter.gamediscover.co/p/we-dont-cover-mobile-game-discovery) (not opened)
- DATA (GDC 2026 State of the Game Industry; 2,300+ respondents): social media is the main user-acquisition channel for 65% of marketing respondents, then streamers 39%, paid ads 31%, events 30%, community platforms 28%, press and bloggers 25%. — [GameDev Reports summary, 16 Feb 2026](https://gamedevreports.substack.com/p/gdc-the-state-of-the-game-industry-fcf). By search snippet of the GDC release, marketers' top platforms were Instagram/Reels 66%, TikTok 64% and YouTube/Shorts 63%. — [BusinessWire, 29 Jan 2026](https://www.businesswire.com/news/home/20260129438528/en/2026-State-of-the-Game-Industry-Report-Reveals-Widening-Effect-of-Layoffs-Broader-Perspectives-on-Generative-AI-Unionization-Tariffs-and-More) (platform split not verified in full text)
- **Disagreement:** the GDC survey shows most game marketers *use* social media as their main channel, while Zukowski's and GameDiscoverCo's outcome data says it rarely *drives* results compared with festivals and streamers. Usage isn't effectiveness, so I weight the outcome-based evidence more.
- DATA (OLD, games): Code Monkey's tally of creator videos vs game sales (3 Nov 2024): 1M views from a kids-oriented YouTuber → about 300 copies; Northernlion's 72K-view video → $4.2K; Markiplier's 1.6M views → 4,800 copies (from 444 the prior week). — [Game Dev Report (Code Monkey)](https://gamedevreport.beehiiv.com/p/do-millions-of-views-convert-to-sales-and-robotic-fingers)

### Inferences
- The experts' main lesson that carries over: a creator or feature with the *right audience* beats volume of posting. For a tool, the "festival/streamer" equivalents are probably gamedev tutorial channels, engine communities, game jams and newsletters. This is an inference; neither expert says it.
- Their skepticism about Twitter/X and Instagram for games matches the measured link penalty on X (section 3).

### Gaps
- No Zukowski or GameDiscoverCo analysis of marketing developer tools, middleware or plugins was found.
- No 2025–2026 Zukowski post on Bluesky, Threads or short-form video was found among his recent posts. His newest platform ranking is OLD.
- Unverified snippets I didn't include as findings: a "95% of successful Steam games are not social media friendly" claim and an "891 likes → ~25 wishlists" example, both attributed to howtomarketagame.com in search summaries. The specific posts and dates weren't confirmed.

---

## 5. Newsletters that feature gamedev tools or accept submissions; subscriber counts; sponsorship costs

### Takeaway
There are several active gamedev newsletters: engine-specific (Godot's official Nodeletter, Godot Digest, the Unity-focused Game Dev Digest), discovery-focused (GameDiscoverCo), curated design reading (GMTK Digest) and narrative-design ones. Almost none publish subscriber counts or formal submission rules, so getting featured means contacting editors directly. Published sponsorship pricing for these lists wasn't found. Vendor benchmarks for niche newsletters cluster around $10–$25 CPM per subscriber, or $50–$250 a placement under 5K subscribers, with wide disagreement.

### Cited Findings
- **The Nodeletter** (official Godot): announced by the Godot team on the forum on 21 Jan 2025 ("We started a newsletter to keep you in the loop!"), subscribe at godot.news. Frequency and submission process aren't stated. A Nov 2025 reply says the user hadn't received an issue. — [Godot Forum](https://forum.godotengine.org/t/godot-newsletter/99024)
- **Godot Digest**: a "Bi-weekly newsletter about the Godot Game Engine and its community" by Sebastian Castro, on Substack. Subscriber count and submissions aren't stated. — [Godot Digest](https://godotdigest.substack.com/about)
- **Game Dev Digest**: "A free, weekly newsletter containing Unity game dev news…" (formerly "Unity3d Report"; a Marrone Games project). It lists an email contact but no submission or sponsorship terms or subscriber count. — [gamedevdigest.com](https://gamedevdigest.com/). Issues were mirrored on DEV Community; the series there ends at #57 (Aug 2020). — [DEV](https://dev.to/gamedevdigest/series/4330). InboxReads puts subscriber stats behind a paywall. — [InboxReads](https://inboxreads.co/stats/game-dev-digest)
- **GameDiscoverCo**: weekly free newsletter plus a paid tier (member sections, data suite, Discord, eBooks). The Pro service is "used by 110+ game companies". No subscriber count, sponsorship or submission terms are stated, and the focus is PC and console *game* discovery, not tools. — [GameDiscoverCo About](https://newsletter.gamediscover.co/about)
- **GMTK Digest** (Game Maker's Toolkit): a "premium monthly newsletter" at $3 a month via Patreon, with 100+ issues (latest Nov 2026). Each issue has a 20–30 item reading list. No submission process is stated. — [GMTK Digest](https://gamemakerstoolkit.com/digest/)
- **Narrative-design newsletters** (from search listings; subscriber counts not found):
  - Narrative News: free monthly roundup of jobs, resources and opportunities for narrative designers. — [Substack](https://narrativenews.substack.com/about)
  - How To Write a Game: on hiatus. — [Substack](https://howtowriteagame.substack.com/about)
  - Narrative Design Talk: "explore the tools Game developers and designers need to tell stories." — [Substack](https://narrativedesigntalk.substack.com)
  - Unevenly. — [Substack](https://unevenly.substack.com/about)
  - Narrative Design Life. — [Substack](https://narrativedesignlife.substack.com)
  - On Bluesky, the "Game Narrative & Writing" feed (625 likes) is a narrative-specific discovery surface (section 3).
- VENDOR MARKETING (sponsorship prices; sources conflict):
  - beehiiv's guide (via a secondary summary): a $10–$75 CPM range; flat rates of about $50–$250 for lists under 5,000 subscribers and $500–$3,000 for 5,000–50,000. — [beehiiv](https://www.beehiiv.com/blog/newsletter-sponsorship-cost)
  - Paved marketplace data: general-interest average CPM $6.53 vs highly targeted niche $23.01. In Q3 2026, HR averaged $18.47 per 1,000 subscribers on lists averaging 24,439. — [Paved](https://www.paved.com/blog/newsletter-sponsorship-rates/)
  - Some sources price per subscriber and others per unique open (typically 35–50% of active subscribers). — [Dupple](https://dupple.com/learn/cpm-benchmarks-b2b-newsletters)
  - These figures came through search summaries and weren't all checked on the pages themselves.

### Inferences
- With almost no published submission rules, newsletter coverage for a free tool mostly comes from emailing the editor or posting where curators look (Godot forum or showcase, Bluesky feeds). The Godot-specific newsletters line up directly with the upcoming Godot plugin.
- At the benchmark rates above, a single placement in a 5K–25K gamedev list would likely cost low hundreds of US dollars or more. That's above "close to zero budget" but not out of reach if it were ever tested. This is an inference from vendor ranges, not quoted gamedev rates.

### Gaps
- No subscriber counts were found for GameDiscoverCo, Game Dev Digest, Godot Digest, the Nodeletter, GMTK Digest or the narrative newsletters (some third-party stats sites paywall them).
- No published sponsorship rate card for any gamedev newsletter was found.
- No Unity-official newsletter submission route was found.

---

## 6. Creator and influencer partnerships in gamedev: examples, costs, free alternatives, outcomes

### Takeaway
YouTube sponsorships grew fast in 2025: 65,759 sponsored videos in H1 2025, up about 54% year on year, with mid-tier channels driving the growth. Published CPM "rates" for tech channels, though, come from vendor blogs and range from $8 to $100, so they're unreliable. I found no published example of a gamedev *tool* sponsoring a gamedev YouTuber with costs and outcomes. The free routes documented for games are creator programs that hand out early-access keys and assets. Outcomes vary enormously by creator-audience fit.

### Cited Findings
- DATA: the Gospel Stats YouTube Sponsorship Landscape Report (Tubefilter, 22 Oct 2025) counted 65,759 sponsored videos in H1 2025 (+~54% YoY) with 19.1B views (+~28%). Creators averaging 100K–500K views per video drove much of the growth. Category and price data weren't in the article. — [Tubefilter](https://www.tubefilter.com/2025/10/22/gospel-stats-youtube-sponsorship-landscape-report/). Axios reported the same 54% surge, with Linus Tech Tips among the top creators by sponsored-video views. — [Axios, 22 Oct 2025](https://www.axios.com/2025/10/22/youtube-sponsorship-creator-videos) (headline and snippet only)
- VENDOR MARKETING (conflicting CPM estimates, low reliability):
  - InfluenceFlow: tech $8–$15 CPM in 2025 and $5–$10 for Shorts. — [InfluenceFlow](https://influenceflow.io/resources/youtube-creator-sponsorship-rates-2025-complete-pricing-guide-for-all-creator-tiers)
  - Other guides: "Tech & Software: $40–$100 CPM", and SponsorRadar (via kingy.ai) $30–$60 for technology. — [1of10](https://www.1of10.com/blog/youtube-sponsorship-rates/); [CreatorsJet](https://www.creatorsjet.com/blog/how-much-do-brands-pay-for-youtube-sponsorships)
  - ThoughtLeaders' CPM-by-niche page returned 403. — [ThoughtLeaders](https://www.thoughtleaders.io/research/stats/youtube-sponsorship-cpm-by-niche)
- VENDOR MARKETING / programs (games, not tools): Schell Games' content creator program offers early-access keys, marketing asset packs and direct developer contact, and requires sponsored videos to be disclosed. — [Schell Games](https://schellgames.com/schell-games-content-creator-program). Deep Silver's creator program lists early access, sponsored content, affiliate programs and codes. — [Deep Silver](https://creators.deepsilver.com). FirstLook's Creators.gg connects creators of any size with studios and pays on performance. — [PocketGamer.biz](https://pocketgamer.biz/firstlooks-creatorsgg-platform-launches-with-a-battle-pass-model-for-streamers)
- EXPERT OPINION (anecdote, unverified): search summaries report an itch.io developer saying sponsor management took as much time as outreach itself. The thread surfaced in search, but I didn't open it, and the exact post is unconfirmed: [itch.io post 10098676](https://itch.io/post/10098676) or [10100262](https://itch.io/post/10100262).
- DATA (OLD, games): conversion from creator videos varied from about 300 copies per 1M views to $4.2K from 72K views, depending on audience fit. — [Code Monkey, Game Dev Report, 3 Nov 2024](https://gamedevreport.beehiiv.com/p/do-millions-of-views-convert-to-sales-and-robotic-fingers)
- Observed, not a partnership: tool authors who *are* creators (Nathan Hoad, GDQuest) reach far more people than vendor channels (section 2). Brackeys' and GDQuest's tutorials show what a single feature in a big tutorial could reach (millions and hundreds of thousands of views).

### Inferences
- Since documented creator-to-tool deals are missing, the cheapest test resembling the game playbook is giving gamedev tutorial creators early access to the Godot and Unity plugins: no payment, and disclosure if they choose to cover it. Code Monkey's data suggests creator-audience fit (Godot/Unity tutorial audiences) matters more than channel size.
- Any paid sponsorship would hit the upkeep and budget constraint, and published rates are too inconsistent to estimate cost reliably.

### Gaps
- No published example (with cost or outcome) of a gamedev tool, plugin or middleware sponsoring a gamedev YouTuber or streamer.
- No verified Unity Asset Store or Godot affiliate program terms were checked.
- No reliable, methodology-backed CPM data specific to gamedev or programming channels.

---

## 7. Case evidence: small or solo-built developer tools whose growth came mainly from content

### Takeaway
I found no rigorous, numbers-backed case study of a solo gamedev tool attributing its growth mainly to content. The best available evidence is observational. Nathan Hoad's Godot Dialogue Manager, a solo-built free addon, has 4,069 GitHub stars alongside a tutorial channel (7.6K subscribers, top video 146K views). Better-funded competitors get far less from their own channels (Yarn Spinner's main tutorial: 13,340 views).

### Cited Findings
- DATA (24 Dec 2026): Nathan Hoad's Godot Dialogue Manager has **4,069 GitHub stars** (repo created 26 Jan 2022). — [GitHub API](https://api.github.com/repos/nathanhoad/godot_dialogue_manager). His YouTube channel: 7.6K subscribers and 541,155 lifetime views. Top videos: "Beginner dialogue tutorial for Godot 4" 146K, "Using Dialogue Manager 3 in Godot 4.3" 78K. — [YouTube](https://www.youtube.com/channel/UCZrNPqjLoBUY66z1hPm8Qug/videos). The README links his tutorial videos, and a Godot forum answer recommends them as a starting point for branching dialogue. — [GitHub README](https://github.com/nathanhoad/godot_dialogue_manager); [Godot Forum](https://forum.godotengine.org/t/non-linear-dialogue-help/132279)
- DATA (24 Dec 2026, comparison repos):

  | Tool | GitHub stars | Repo created |
  |---|---|---|
  | Dialogic (Godot) | 6,271 | 2020 |
  | ink | 5,172 | 2016 |
  | Yarn Spinner | 2,903 | 2015 |

  — [GitHub API: dialogic](https://api.github.com/repos/dialogic-godot/dialogic); [ink](https://api.github.com/repos/inkle/ink); [YarnSpinner](https://api.github.com/repos/YarnSpinnerTool/YarnSpinner)
- DATA: Yarn Spinner's official YouTube has 581 subscribers. Its best video is a 6-minute getting-started tutorial (13,340 views), and its Bluesky has 2,978 followers. — section 2–3 sources.

### Inferences
- The Dialogue Manager pattern fits a tool that grew with tutorials: a solo developer, a free tool for one engine, tutorials titled by the problem, and links between docs and videos. Without the author's analytics, cause can't be proven.
- Long-running vendor channels getting low views suggests the tutorial's *topic and title* (an engine plus "dialogue") matters more than whether the tool is well known.

### Gaps
- No public postmortem, with signup or user numbers, of a solo gamedev tool growing mainly through tutorials, devlogs or short clips.
- No user or download counts for Dialogue Manager were found. GitHub stars and asset-library listings are only proxies.
- Non-gamedev anecdotes from Indie Hackers turned up in search summaries but weren't opened, so they're excluded. One said YouTube brought 9 attributed signups, 2 of them paid.

---

## Implications for a solo-built free gamedev tool

### Takeaway
Judged by results per hour, the evidence favours search-titled engine tutorials on YouTube, plus hashtag-routed posts into Bluesky's gamedev, Godot and narrative feeds. It's less favourable to daily cross-posting, link posts on X, or paid creator and newsletter placements.

### Cited Findings
- See sections 1–7. The key datapoints:
  - Nathan Hoad's tutorials get 20K–146K views each, his Shorts 1.5K–3.7K.
  - Trezy's Game Dev feed has 9,329 likes and admits posts by hashtag.
  - On X, non-Premium link posts have had about 0% median engagement since Mar 2025 (Buffer, 18.8M posts).
  - On LinkedIn, links cost 16–28% of impressions (Buffer, 22.5M posts).
  - Bluesky MAU is down about 52% from its peak, but the network is still active.
  - Reels lead in shares and TikTok in raw views (Metricool, 6.2M videos).
  - Instagram withholds recommendations from mostly-reposted accounts (Instagram, Apr 2026).
  - No published tool-sponsorship outcomes exist.

### Inferences
- Engine-plus-task YouTube tutorials (5–8 minutes, for example "branching dialogue in Godot 4 / Unity") have the strongest analogue evidence for a dialogue tool, and they line up with the Godot and Unity plugin release.
- Bluesky can reach non-followers despite a 4-follower account, because hashtag feeds route posts (#GameDev, plus the narrative and writing tags in Trezy's opt-in rule, #godot or #madewithgodot, #Unity3D, #ScreenshotSaturday on Saturdays). Expect a median of a few likes per post.
- Short-form clips are cheap reach experiments. The Shorts that scale in gamedev are broadly useful concept explainers or before/afters. Each platform needs a natively edited, original upload (Instagram's originality rule; native clips beat reposts).
- On X, keep links out of the main post. On LinkedIn, avoid preview cards. Neither platform shows gamedev-specific evidence that would justify much time.
- Newsletters (Godot Digest, the Nodeletter, Game Dev Digest, narrative newsletters) and creator early-access outreach cost time rather than money, but have no published outcome data. Paid placements would breach the near-zero budget, and their rates are poorly evidenced.
- The YouTube handle @DialogueForge is taken by an unrelated channel, which matters for consistent naming and search.

### Gaps
- None of these channels can be ranked by *signups per hour* from public data. That needs the tool's own UTM- or referrer-tagged analytics.
