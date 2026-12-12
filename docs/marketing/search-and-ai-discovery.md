# Search and AI discovery: the ceiling, and the plan

**Updated:** 12 Dec 2026 · **Review:** at each monthly Metrics snapshot
**Tracking:** MK-13, MK-20, MK-29, MK-30 (Marketing sheet), 1.7-09 (Deliverables), B-08 (Backlog) in [release-roadmap.xlsx](../planning/release-roadmap.xlsx).
**No target dates.** Steps are ordered by effort. Milestones are thresholds checked at snapshots.

The question: can search and AI-assistant traffic grow 10,000×, with most people arriving from Google, in every country? Short answer: **no, and the numbers below show why.** A realistic ceiling for a tool in this category is roughly **100–300× today's traffic**, reached over years, not by one change. Everything in section 4 moves toward it.

---

## 1. Where we are (PostHog, 30 days to 6 Dec 2026)

| Source of first session | People | 10,000× would be |
| --- | --- | --- |
| All sources | 92 | 920,000 a month |
| ChatGPT | 39 | 390,000 a month |
| Google | 11 | 110,000 a month |
| Other search engines | 6 | 60,000 a month |

57% of people use a non-English browser (Russian 19 of 92).

### What was broken on the live site (found 12 Dec 2026)

| Problem | Effect | Status |
| --- | --- | --- |
| Every page's canonical tag pointed at the homepage (inherited from `app/layout.tsx`) | Google is told /how-to-use (3,762 words, the best content on the site), /pricing, /roadmap and /support are copies of `/`, so it has little reason to rank them | Fixed in v1.6.1 (1.7-09) |
| Canonical says `dialogueforge.org`, but that address 308-redirects to `www.dialogueforge.org` | Conflicting signals about which address is real | Fixed: `dialogueforge.org` is the primary domain since 12 Dec 2026; www redirects to it |
| Titles doubled: "How to Use \| Dialogue Forge \| Dialogue Forge" | Wasted title space in results | Fixed |
| No sitemap.xml | Pages found only by following links | Fixed |
| Support FAQ answers only rendered after a click | Crawlers and AI assistants saw the questions, not the answers | Fixed |
| No structured data, no FAQ on the landing page (378 words of text), no llms.txt, no comparison page | Little for an assistant to quote | Fixed in v1.6.1 (MK-13, MK-20) |

AI crawlers (OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot), Bingbot and YandexBot all get HTTP 200: nothing blocks them.

---

## 2. Why 10,000× isn't possible: the ceiling

Search traffic has two factors: **how many people search for something** (demand) and **what share of them click you** (click-through rate). Both are bounded.

`Google visitors = Σ over queries (monthly searches × click-through rate at your position)`

### Click-through rate is capped, and falling

| Finding | Source |
| --- | --- |
| Position 1 on Google averages a 28.5% click-through rate (80M+ keywords) | [Sistrix](https://www.sistrix.com/blog/why-almost-everything-you-knew-about-google-ctr-is-no-longer-valid/) |
| Median position-1 click-through rate for non-branded queries fell from 15.9% (Jan–Apr 2025) to 9.0% (May–Aug 2026), across 33,553 sites | [SE Ranking](https://seranking.com/blog/google-organic-ctr-benchmarks/) |
| An AI Overview cuts clicks on the top result by 58% (Dec 2023 vs Dec 2025) | [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/) |
| People click a result on 8% of searches with an AI summary, 15% without | [Pew Research Center, Jul 2025](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) |
| 68% of US Google searches ended without a click to any website in Jan–Apr 2026 (58.5% in 2024) | [SparkToro 2024](https://sparktoro.com/blog/2024-zero-click-search-study-for-every-1000-us-google-searches-only-374-clicks-go-to-the-open-web-in-the-eu-its-360/), [Search Engine Land 2026](https://searchengineland.com/google-zero-click-searches-reach-68-in-early-2026-study-479717) |

Even ranking first everywhere, you get about one searcher in four at best, and fewer every year.

### Demand in this category is small

| Measure | Monthly figure | Source |
| --- | --- | --- |
| English Wikipedia views of "Dialogue tree" | 1,308 (avg, Dec 2025–Nov 2026) | Wikimedia pageviews API |
| … "Twine (software)" | 2,072 | same |
| … "Ren'Py" / "Visual novel" | 4,795 / 17,773 | same |
| … "Godot" / "Unity" (for scale) | 23,972 / 26,849 | same |
| US searches for "twine software" / "twinery" / "twine game" | 2,400 / 1,300 / 1,000 | [Semrush, Nov 2026](https://www.semrush.com/website/twinery.org/overview/) |
| GitHub stars of the biggest open-source dialogue tools | 2.9k–7.1k each (Twine, Ink, Yarn Spinner, Dialogic, Dialogue Manager, Ren'Py) | GitHub API |
| Game developers worldwide, hobbyists and students included | 11.1 million (only some write branching dialogue) | [SlashData](https://www.slashdata.co/post/there-are-11-1-million-game-developers-in-the-world) |
| New games on Steam in 2025 | ~19,000 | [GamingOnLinux / SteamDB](https://www.gamingonlinux.com/2025/12/over-19000-games-have-released-on-steam-in-2025-with-nearly-half-seeing-less-than-10-reviews) |

### What the category leaders actually get

| Site | Total visits / month | From Google | From ChatGPT | Source |
| --- | --- | --- | --- | --- |
| twinery.org (7.9k referring domains) | 294k–753k | 81.7k | ~330 | Semrush and Similarweb, Nov 2026 |
| arcweave.com (closest to us: visual, browser-based) | 29.4k | second channel after direct (46.7%), so under ~13.7k | n/a | Similarweb, Nov 2026 |
| dialogueforge.org | 206 sessions, 92 people | 11 people | 39 people | PostHog, 30 days to 6 Dec |

### Putting it together

- **Google, 10,000× = 110,000 people a month.** That's more than all of Twine's Google traffic (81.7k), and most of Twine's comes from people typing "twine": its brand, which nobody else can rank for. At a 28.5% click-through rate you'd need about 386,000 monthly searches where Dialogue Forge ranks first. The category doesn't have that many non-branded searches.
- **All channels, 10,000× = 920,000 people a month.** That's more than Twine's total traffic on either estimate (and visits overcount people), and 31× Arcweave's.
- **ChatGPT, 10,000× = 390,000 a month.** Twine gets ~330 a month from ChatGPT; we already get 39, about 12% of the category leader's. AI referrals are 0.14–0.32% of all web traffic ([SE Ranking](https://seranking.com/blog/ai-traffic-research-study/), [Ahrefs](https://ahrefs.com/blog/ai-traffic-increase/), [Semrush](https://semrush.com/blog/traffic-channel-mix-study)), even with ChatGPT at 900M weekly users ([TechCrunch, Feb 2026](https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users)).
- **"Most people from Google" doesn't hold even for the leaders.** Direct traffic is the biggest channel for both Twine (47–53%) and Arcweave (47%), because people who use a tool come back by typing its address. Google can become the biggest source of **new** people, not of all visits.
- **"Via Google in other countries" depends on the country.** In Russia, Yandex has 70% of search and Google 28% ([StatCounter, Oct 2026](https://gs.statcounter.com/search-engine-market-share/all/russian-federation)); Google is blocked in China. For the Russian-speaking fifth of our visitors, Yandex matters more than Google.

The ceiling is set by how many people look for a tool like this, not by how well the site is optimised. The way past the category's size is brand demand, people searching for "Dialogue Forge" by name. That is built outside Google (community, tutorials, launches, engine plugins), and it's what Twine's numbers really are.

### A realistic path (estimates: replace them with Search Console data at each snapshot)

| Stage | What it takes | Google, people a month | All sources, people a month |
| --- | --- | --- | --- |
| Today | — | 11 | 92 |
| A. Fixes live and indexed | v1.6.1, steps 1–5 below | 20–60 | 120–200 |
| B. Content and mentions | Engine tutorials, listings, community answers (steps 6–9) | 150–600 | 400–1,500 |
| C. Niche leader | B plus engine plugins, localization, launches (steps 10–12) | 2,000–8,000 | 10,000–30,000 (Arcweave's size) |

Stage C is roughly 100–300× today overall and 200–700× on Google. That's the practical ceiling for this category. Getting there is years of steady work, not a switch.

---

## 3. What drives AI recommendations (and what doesn't)

| Finding | Source | What we did |
| --- | --- | --- |
| Adding statistics, quotations and cited sources raised a page's visibility in generative-engine answers by up to 40% (GEO-bench) | [Aggarwal et al., KDD 2024](https://arxiv.org/abs/2311.09735) | Comparison page states concrete facts and links its sources; FAQ answers are specific |
| Brand mentions across the web correlate most with AI visibility: 0.66 for ChatGPT and AI Overviews; YouTube mentions 0.74; backlinks weaker | [Ahrefs, 75k brands](https://ahrefs.com/blog/ai-brand-visibility-correlations/) | Steps 7–9: listings, community answers, YouTube |
| Wikipedia, YouTube and Reddit are the most-cited sources in Google's AI summaries | Pew Research Center (above) | Steps 8–9 |
| OAI-SearchBot decides whether a site can appear in ChatGPT search; blocking it removes you | [OpenAI crawler docs](https://developers.openai.com/api/docs/bots) | robots.txt allows every crawler |
| llms.txt shows no measurable effect on AI citations (300k domains), and 97% of llms.txt files were never requested (137k sites) | [SE Ranking](https://seranking.com/blog/llms-txt/), [Ahrefs](https://ahrefs.com/blog/llmstxt-study/) | Added anyway because it costs nothing; don't expect much from it |
| FAQ rich results only show for government and health sites since Aug 2023 | [Google Search Central](https://developers.google.com/search/blog/2023/08/howto-faq-changes) | FAQ structured data added for machines to read, not for a rich result |

---

## 4. What to do, least effort first

**Shipped in v1.6.1** (12 Dec 2026; 1.7-09, MK-13, MK-20): per-page canonical, Open Graph and titles; `sitemap.xml` and a sitemap line in robots.txt; noindex on /projects; FAQ answers in the server HTML on /support; a 7-question FAQ on the landing page; Organization, WebSite, WebApplication, FAQPage, Article and BreadcrumbList structured data; `/llms.txt`; `/compare`; footer links to the guide, comparison and roadmap.

| # | Step | Effort | Why |
| --- | --- | --- | --- |
| 1 | ✓ **Done 12 Dec 2026.** **Vercel → Project → Settings → Domains:** make `dialogueforge.org` the primary domain and set `www.dialogueforge.org` to redirect (308) to it. Sign-in already works on both hosts (1.4.5-01). | 2 min | Canonical tags, sitemap and social cards all say `dialogueforge.org`, but today that address redirects to www. (The other way round works too: set `NEXT_PUBLIC_SITE_URL=https://www.dialogueforge.org` in Vercel and `.env.local`.) |
| 2 | ✓ **Done: shipped as v1.6.1 on 12 Dec 2026.** Deploy this change as a patch release rather than waiting for v1.7. | 10 min | Until it's live, Google still reads every page as a copy of the homepage. |
| 3 | **Google Search Console:** add a Domain property for `dialogueforge.org` (TXT record at Porkbun), submit `https://dialogueforge.org/sitemap.xml`, then URL Inspection → Request indexing for `/`, `/how-to-use`, `/compare` (MK-29). | 10 min | The only source of real search queries, impressions and positions. Nothing in Metrics measures search yet. |
| 4 | **Bing Webmaster Tools:** sign in, choose Import from Google Search Console (MK-29). | 5 min | Covers Bing, DuckDuckGo, Yahoo and Ecosia (6 of 92 people). Third parties report that ChatGPT search draws on Bing's index (OpenAI hasn't confirmed this). |
| 5 | **Yandex Webmaster:** add the site, verify by DNS, submit the sitemap (MK-29). | 10 min | 70% of search in Russia; 19 of 92 people have Russian browsers. |
| 6 | Look up real volumes in Google Keyword Planner (free with an Ads account) and Yandex Wordstat for: dialogue editor, dialogue tree editor, branching dialogue, godot dialogue, unity dialogue system, twine alternative, редактор диалогов. Note them in Metrics. | 30 min | Replaces the estimates in section 2 with real demand numbers. |
| 7 | Get listed where developers and assistants look: AlternativeTo (as an alternative to Twine, Arcweave and articy:draft), itch.io tool page (MK-17), relevant GitHub "awesome" lists (MK-30). | 1–2 h | Mentions are the strongest AI-visibility signal measured (section 3), and each listing is a link. |
| 8 | Answer "which dialogue tool should I use?" threads in r/gamedev, r/godot, r/Unity3D, r/IndieDev and r/visualnovels, one useful post a month each, following each subreddit's rules (MK-19). | 1–2 h a month | Reddit is among the sources AI answers cite most. |
| 9 | Tutorials: "Load branching dialogue JSON in Godot 4" and "… in Unity", each a page plus a YouTube video (MK-14). One page per real question. | ½ day each | How-to queries have more demand than "dialogue editor", and YouTube mentions correlate most with AI visibility. |
| 10 | Russian version of the landing page, FAQ and guide, at its own URLs (`/ru/…`) with hreflang, reviewed by a native speaker (B-08). Then Spanish and Portuguese. | days | 57% of visitors browse in another language; 76% of shoppers prefer product information in their own language and 40% won't buy from sites in other languages ([CSA Research, 8,709 consumers in 29 countries](https://csa-research.com/Blogs-Events/CSA-in-the-Media/Press-Releases/Consumers-Prefer-their-Own-Language)). Non-English queries have less competition. |
| 11 | Official engine add-ons: Godot Asset Library, Unity Asset Store, GitHub (v1.8 Runtime Ecosystem). | weeks | Removes the biggest weakness the comparison page admits ("no engine plugin"), and each store listing is a high-authority mention. |
| 12 | Launch moments: Product Hunt and Show HN (MK-23), release launch kits. | ongoing | One-off spikes, but they leave lasting links and mentions. |

### Don't

- **Mass-produced pages** (one AI-written page per keyword or per city). Google's spam policies name this "scaled content abuse" ([Google](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content)).
- **Bought links, link exchanges, fake reviews or ratings** (including in structured data).
- **Exaggerated claims about competitors.** The comparison page only states what each tool's own site says. Re-check it when you re-check prices (bump `CHECKED_ON` in `app/compare/page.tsx`).

---

## 5. How to measure

New rows at the bottom of the Metrics sheet (Search): Google clicks, impressions and average position (Search Console, 28 days), pages indexed, Bing clicks, Yandex clicks. Fill them at each monthly snapshot, next to PostHog's Google and ChatGPT rows.

Each month, also ask ChatGPT and Perplexity "What's a free dialogue editor for Godot?" and "… for Unity?", and note whether Dialogue Forge is named and described correctly. That is MK-13's Done-when.
