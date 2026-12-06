#!/usr/bin/env node
/**
 * Creates Dialogue Forge's two PostHog dashboards: Activation and Acquisition.
 *
 *   node scripts/posthog-dashboards.mjs --dry-run          # list what would be created; no key needed
 *   node scripts/posthog-dashboards.mjs --dry-run --json   # print the full request bodies
 *
 *   POSTHOG_PERSONAL_API_KEY=phx_... POSTHOG_PROJECT_ID=12345 node scripts/posthog-dashboards.mjs
 *
 * POSTHOG_PERSONAL_API_KEY  PostHog → Settings → Personal API keys. Scopes: dashboard:write,
 *                           insight:write, action:write. This is a private key, unlike the
 *                           public project key the app uses (NEXT_PUBLIC_ANALYTICS_KEY).
 *                           Never commit it.
 * POSTHOG_PROJECT_ID        The number in eu.posthog.com/project/<id>/…
 * POSTHOG_HOST              Optional. Defaults to https://eu.posthog.com.
 *
 * Safe to re-run: a dashboard whose name already exists is skipped, and the
 * "Previewed or exported" action is reused. Delete a dashboard in PostHog to
 * have it rebuilt.
 *
 * Event definitions live in lib/analytics.ts; what the numbers mean is in
 * docs/marketing/marketing-strategy.md.
 */

const HOST = (process.env.POSTHOG_HOST ?? "https://eu.posthog.com").replace(/\/$/, "");
const KEY = process.env.POSTHOG_PERSONAL_API_KEY;
const PROJECT = process.env.POSTHOG_PROJECT_ID;
const DRY_RUN = process.argv.includes("--dry-run");
const AS_JSON = process.argv.includes("--json");
const TAGS = ["dialogue-forge"];

/* ─── Shared pieces ───────────────────────────────────────── */

const ACTION_NAME = "Previewed or exported";
const ACTION = {
  name: ACTION_NAME,
  description: "preview_run or export_clicked: the second half of the activation definition.",
  tags: TAGS,
  steps: [{ event: "preview_run" }, { event: "export_clicked" }],
};

/** A funnel step. Funnels always count people, so steps carry no `math`. */
const step = (event, label) => ({ kind: "EventsNode", event, name: event ?? "All events", custom_name: label });

/** A trends series. `math: "dau"` means unique people per interval. */
const ev = (event, label, extra = {}) => ({ ...step(event, label), math: "dau", ...extra });

/** The action as a funnel step. Its id is only known once the action exists. */
const actionStep = (actionId) => ({ kind: "ActionsNode", id: actionId, name: ACTION_NAME });

/** The action as a trends series. */
const previewedOrExported = (actionId) => ({ ...actionStep(actionId), math: "dau" });

const trends = (source) => ({ kind: "InsightVizNode", source: { kind: "TrendsQuery", filterTestAccounts: true, ...source } });

const sql = (query, display, chartSettings) => ({
  kind: "DataVisualizationNode",
  source: { kind: "HogQLQuery", query },
  display,
  ...(chartSettings ? { chartSettings } : {}),
});

/**
 * The channel of the session an event belongs to. ChatGPT adds
 * utm_source=chatgpt.com and sends no referrer, so it is matched on the UTM tag.
 */
const CHANNEL = `multiIf(
    coalesce(properties.$session_entry_utm_source, '') ILIKE '%chatgpt%'
      OR coalesce(properties.$session_entry_referring_domain, '') IN
        ('chatgpt.com', 'chat.openai.com', 'perplexity.ai', 'www.perplexity.ai', 'claude.ai',
         'gemini.google.com', 'copilot.microsoft.com'), 'AI assistants',
    coalesce(properties.$session_entry_search_engine, '') != '', 'Search',
    coalesce(properties.$session_entry_referring_domain, '') IN
      ('t.co', 'x.com', 'twitter.com', 'bsky.app', 'go.bsky.app', 'instagram.com', 'www.instagram.com',
       'l.instagram.com', 'linkedin.com', 'www.linkedin.com', 'lnkd.in', 'reddit.com', 'www.reddit.com',
       'old.reddit.com', 'youtube.com', 'www.youtube.com', 'discord.com', 'itch.io',
       'web.telegram.org', 't.me'), 'Social and communities',
    coalesce(properties.$session_entry_referring_domain, '') = 'accounts.google.com', 'Google sign-in return',
    coalesce(properties.$session_entry_referring_domain, '$direct') IN ('$direct', '')
      OR coalesce(properties.$session_entry_referring_domain, '') ILIKE '%dialogueforge.org', 'Direct / unknown',
    'Other sites')`;

/* ─── Dashboards ──────────────────────────────────────────── */

const dashboards = (actionId) => [
  {
    name: "Dialogue Forge · Activation",
    description:
      "North star, funnel, retention and engine split. Activated = first_branch_created and " +
      "(preview_run or export_clicked). Until v1.4.5, demo_loaded is undercounted and loading the demo " +
      "fires first_branch_created; see docs/marketing/marketing-strategy.md.",
    insights: [
      {
        name: "North star: newly activated people per week",
        description: "People whose first branch and first preview or export have both happened, by the week the second one did.",
        query: sql(
          `SELECT toStartOfWeek(activated_at, 1) AS week, count() AS activated
FROM (
    SELECT person_id,
           greatest(minIf(timestamp, event = 'first_branch_created'),
                    minIf(timestamp, event IN ('preview_run', 'export_clicked'))) AS activated_at
    FROM events
    WHERE event IN ('first_branch_created', 'preview_run', 'export_clicked')
    GROUP BY person_id
    HAVING countIf(event = 'first_branch_created') > 0
       AND countIf(event IN ('preview_run', 'export_clicked')) > 0
)
WHERE activated_at >= now() - INTERVAL 12 WEEK
GROUP BY week
ORDER BY week`,
          "ActionsBar",
          { xAxis: { column: "week" }, yAxis: [{ column: "activated" }] },
        ),
      },
      {
        name: "Activation funnel (30 days)",
        description: "Editor → project → first node → first branch → preview or export, within 14 days.",
        query: {
          kind: "InsightVizNode",
          source: {
            kind: "FunnelsQuery",
            filterTestAccounts: true,
            dateRange: { date_from: "-30d" },
            series: [
              step("demo_loaded", "Opened the editor"),
              step("project_created", "Created a project"),
              step("first_node_added", "Added a first node"),
              step("first_branch_created", "Built a first branch"),
              actionStep(actionId),
            ],
            funnelsFilter: { funnelWindowInterval: 14, funnelWindowIntervalUnit: "day", funnelVizType: "steps" },
          },
        },
      },
      {
        name: "Funnel steps per week (unique people)",
        query: trends({
          interval: "week",
          dateRange: { date_from: "-90d" },
          series: [
            ev("demo_loaded", "Opened the editor"),
            ev("project_created", "Created a project"),
            ev("first_branch_created", "Built a first branch"),
            previewedOrExported(actionId),
          ],
          trendsFilter: { display: "ActionsLineGraph" },
        }),
      },
      {
        name: "Project creators who come back (weekly retention)",
        description: "Of the people who created their first project in a week, the share with a return_visit in each later week.",
        query: {
          kind: "InsightVizNode",
          source: {
            kind: "RetentionQuery",
            filterTestAccounts: true,
            retentionFilter: {
              targetEntity: { id: "project_created", name: "project_created", type: "events", kind: "EventsNode" },
              returningEntity: { id: "return_visit", name: "return_visit", type: "events", kind: "EventsNode" },
              retentionType: "retention_first_time",
              period: "Week",
              totalIntervals: 8,
            },
          },
        },
      },
      {
        name: "People returning after 7+ days away, per week",
        description: "return_visit with days_since_last ≥ 7. The basis for milestone M3.",
        query: trends({
          interval: "week",
          dateRange: { date_from: "-90d" },
          series: [
            ev("return_visit", "Came back after 7+ days", {
              properties: [{ key: "days_since_last", type: "event", operator: "gte", value: 7 }],
            }),
          ],
          trendsFilter: { display: "ActionsBar" },
        }),
      },
      {
        name: "Engine picked on export (people, 90 days)",
        description: "Decides the first runtime (deliverable 1.8-01). “other” above 25% means the picker needs more engines.",
        query: trends({
          dateRange: { date_from: "-90d" },
          series: [ev("export_clicked", "Exported")],
          breakdownFilter: { breakdown: "engine", breakdown_type: "event" },
          trendsFilter: { display: "ActionsBarValue" },
        }),
      },
      {
        name: "Engines typed under “Something else” (people, 90 days)",
        description: "The optional box in the engine popup. A name that keeps appearing is a candidate for the list.",
        query: sql(
          `SELECT lower(trim(properties.other_engine)) AS engine, count(DISTINCT person_id) AS people
FROM events
WHERE event = 'export_clicked'
  AND properties.engine = 'other'
  AND coalesce(properties.other_engine, '') != ''
  AND timestamp >= now() - INTERVAL 90 DAY
GROUP BY engine
ORDER BY people DESC
LIMIT 50`,
          "ActionsTable",
        ),
      },
    ],
  },
  {
    name: "Dialogue Forge · Acquisition",
    description:
      "Reach, channels, sources, browser language and page speed. People = unique browsers (an anonymous id in " +
      "localStorage). Location is deliberately not used: the privacy page promises no geolocation.",
    insights: [
      {
        name: "New people per week",
        query: sql(
          `SELECT toStartOfWeek(created_at, 1) AS week, count() AS new_people
FROM persons
WHERE created_at >= now() - INTERVAL 12 WEEK
GROUP BY week
ORDER BY week`,
          "ActionsBar",
          { xAxis: { column: "week" }, yAxis: [{ column: "new_people" }] },
        ),
      },
      {
        name: "Active people per week",
        query: trends({
          interval: "week",
          dateRange: { date_from: "-90d" },
          series: [ev(null, "Active people")],
          trendsFilter: { display: "ActionsLineGraph" },
        }),
      },
      {
        name: "People per week by channel",
        description: "Channel of the session each visit started in. AI assistants = ChatGPT, Perplexity, Claude, Gemini, Copilot.",
        query: sql(
          `SELECT toStartOfWeek(timestamp, 1) AS week, ${CHANNEL} AS channel, uniq(person_id) AS people
FROM events
WHERE timestamp >= now() - INTERVAL 12 WEEK
GROUP BY week, channel
ORDER BY week`,
          "ActionsStackedBar",
          { xAxis: { column: "week" }, yAxis: [{ column: "people" }], seriesBreakdownColumn: "channel" },
        ),
      },
      {
        name: "People by source of their first session (30 days)",
        description: "UTM source if present, otherwise the referring domain. accounts.google.com is sign-in returns, not traffic.",
        query: sql(
          `SELECT source, count() AS people
FROM (
    SELECT person_id,
           argMin(
               multiIf(
                   coalesce(properties.$session_entry_utm_source, '') != '',
                       concat('utm: ', properties.$session_entry_utm_source),
                   coalesce(properties.$session_entry_referring_domain, '$direct') IN ('$direct', ''),
                       'Direct / unknown',
                   properties.$session_entry_referring_domain
               ),
               timestamp
           ) AS source
    FROM events
    WHERE timestamp >= now() - INTERVAL 30 DAY
    GROUP BY person_id
)
GROUP BY source
ORDER BY people DESC`,
          "ActionsTable",
        ),
      },
      {
        name: "Browser language (people, 30 days)",
        description: "Used instead of country. 21% Russian on 6 Dec 2026 (MK-21).",
        query: trends({
          dateRange: { date_from: "-30d" },
          series: [ev(null, "People")],
          breakdownFilter: { breakdown: "$browser_language_prefix", breakdown_type: "event" },
          trendsFilter: { display: "ActionsBarValue" },
        }),
      },
      {
        name: "Page speed by page (p75, 30 days)",
        description: "Good: LCP ≤ 2.5 s, INP ≤ 200 ms. Release Checklist step 10.",
        query: sql(
          `SELECT multiIf(properties.$pathname = '/', 'Landing',
                properties.$pathname LIKE '/editor%', 'Editor',
                properties.$pathname LIKE '/projects/%', 'Project page',
                'Other') AS page,
       round(quantile(0.75)(toFloat(properties.$web_vitals_LCP_value)) / 1000, 2) AS lcp_p75_s,
       round(quantile(0.75)(toFloat(properties.$web_vitals_INP_value))) AS inp_p75_ms,
       countIf(properties.$web_vitals_LCP_value IS NOT NULL) AS lcp_samples
FROM events
WHERE event = '$web_vitals' AND timestamp >= now() - INTERVAL 30 DAY
GROUP BY page
ORDER BY lcp_samples DESC`,
          "ActionsTable",
        ),
      },
    ],
  },
];

/* ─── API ─────────────────────────────────────────────────── */

async function api(method, path, body) {
  const res = await fetch(`${HOST}/api/projects/${PROJECT}${path}`, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) {
    const error = new Error(`${method} ${path} → ${res.status}: ${text.slice(0, 400)}`);
    error.status = res.status;
    throw error;
  }
  return text ? JSON.parse(text) : null;
}

/** Follows `next` links so a long list doesn't hide an existing item. */
async function listAll(path) {
  const items = [];
  let page = await api("GET", `${path}?limit=200`);
  items.push(...page.results);
  while (page.next) {
    const res = await fetch(page.next, { headers: { Authorization: `Bearer ${KEY}` } });
    if (!res.ok) throw new Error(`GET ${page.next} → ${res.status}`);
    page = await res.json();
    items.push(...page.results);
  }
  return items.filter((item) => !item.deleted);
}

/* ─── Run ─────────────────────────────────────────────────── */

if (DRY_RUN) {
  const plan = dashboards("<action id>");
  if (AS_JSON) {
    console.log(JSON.stringify({ action: ACTION, dashboards: plan }, null, 2));
  } else {
    console.log(`Action: ${ACTION.name}`);
    for (const d of plan) {
      console.log(`\n${d.name}`);
      for (const i of d.insights) console.log(`  · ${i.name}  [${i.query.source.kind}]`);
    }
  }
  process.exit(0);
}

if (!KEY || !PROJECT) {
  console.error("Set POSTHOG_PERSONAL_API_KEY and POSTHOG_PROJECT_ID, or run with --dry-run. See the header of this file.");
  process.exit(1);
}

try {
  const actions = await listAll("/actions/");
  let action = actions.find((a) => a.name === ACTION_NAME);
  if (action) {
    console.log(`Action “${ACTION_NAME}” exists (id ${action.id}).`);
  } else {
    action = await api("POST", "/actions/", ACTION);
    console.log(`Created action “${ACTION_NAME}” (id ${action.id}).`);
  }

  const existing = await listAll("/dashboards/");
  let failures = 0;

  for (const spec of dashboards(action.id)) {
    const found = existing.find((d) => d.name === spec.name);
    if (found) {
      console.log(`\nSkipped “${spec.name}”: it already exists. ${HOST}/project/${PROJECT}/dashboard/${found.id}`);
      continue;
    }

    const dashboard = await api("POST", "/dashboards/", {
      name: spec.name,
      description: spec.description,
      pinned: true,
      tags: TAGS,
    });
    console.log(`\nCreated “${spec.name}”: ${HOST}/project/${PROJECT}/dashboard/${dashboard.id}`);

    for (const insight of spec.insights) {
      try {
        await api("POST", "/insights/", {
          name: insight.name,
          description: insight.description ?? "",
          query: insight.query,
          dashboards: [dashboard.id],
          tags: TAGS,
        });
        console.log(`  ✓ ${insight.name}`);
      } catch (error) {
        if (error.status === 401 || error.status === 403) throw error;
        failures += 1;
        console.error(`  ✗ ${insight.name}\n    ${error.message}`);
      }
    }
  }

  if (failures) {
    console.error(`\n${failures} insight(s) failed. The rest were created; fix and add those by hand, or delete the dashboard and re-run.`);
    process.exit(1);
  }
} catch (error) {
  console.error(error.message);
  if (error.status === 401 || error.status === 403) {
    console.error("Check the key's scopes (dashboard:write, insight:write, action:write) and that it can access this project.");
  }
  process.exit(1);
}
