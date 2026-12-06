# Dialogue Forge: instructions for Claude

The plan for this project lives in `docs/planning/release-roadmap.xlsx`. Every task starts and ends with it.

## 1. Before you start: find the task on the roadmap

Read the workbook before changing anything, and work out what the request belongs to:

- the release (the `Releases` sheet; exactly one release has status **Next**);
- the deliverable IDs in `Deliverables` (or `Marketing` / `Backlog`), with their "Done when", priority, status and dependencies.

Build to that row's "Done when". If the request isn't on the roadmap, carry on with it, but say so in your reply and add it in step 3.

Open work in the next release:

```bash
uv run --quiet --no-project --with openpyxl python3 - <<'PY'
import openpyxl
wb = openpyxl.load_workbook("docs/planning/release-roadmap.xlsx")
rel, d = wb["Releases"], wb["Deliverables"]
nxt = [rel.cell(r, 1).value for r in range(5, rel.max_row + 1) if rel.cell(r, 3).value == "Next"]
print("Next release:", nxt)
for r in range(5, d.max_row + 1):
    if d.cell(r, 2).value in nxt and d.cell(r, 8).value not in ("Done", "Cut"):
        print(d.cell(r, 1).value, "|", d.cell(r, 7).value, "|", d.cell(r, 8).value, "|", d.cell(r, 4).value)
PY
```

Search every sheet for a word, for example `portrait`:

```bash
uv run --quiet --no-project --with openpyxl python3 - portrait <<'PY'
import sys, openpyxl
word = sys.argv[1].lower()
wb = openpyxl.load_workbook("docs/planning/release-roadmap.xlsx")
for ws in wb.worksheets:
    for row in ws.iter_rows():
        for c in row:
            if isinstance(c.value, str) and word in c.value.lower():
                print(f"{ws.title}!{c.coordinate}: {c.value[:160]}")
PY
```

## 2. Stop and ask first: prices and running costs

Before doing any of the work, stop, flag it, and ask the user if the request would change either of these:

- **Prices or tiers:** anything in the `Pricing` sheet. That covers prices, what is Free, Pro or Premium, and allowances or limits. Examples: 5 cloud projects on Free, 5 MB per cloud project, storage, AI actions a month.
- **Upkeep:** what it costs to run Dialogue Forge or to keep one person on it. Examples:
  - a new paid service, or a plan upgrade (Vercel, Supabase, Resend, PostHog, Cloudflare R2);
  - more database, storage or bandwidth per person;
  - calls to an AI model;
  - more email sent.

Start the message with **"⚠️ Pricing / upkeep change"**. Say what would change, and estimate the effect using the running-costs model at the bottom of the `Pricing` sheet. Then wait for a yes before you write code. Never edit the `Pricing` sheet without that yes.

## 3. When you're done: update the roadmap and say what changed

Update the workbook so it matches what you did:

- **Status:** set the deliverable's status (Done, In progress, …), with a Notes line saying what shipped and what's left.
- **New work:** add a `Deliverables` row with the next free ID for that release, or a `Backlog` row if it isn't planned.
- **Checklist:** tick the `Release Checklist` steps you completed (✓, or n/a).
- **Date:** set `Read Me` → "Last updated" to today.

Then end your reply with a **Roadmap** section listing every change: sheet, ID, and old value → new value. If nothing needed changing, write "Roadmap: no changes needed."

## Editing the workbook safely

- **It's the source of truth, and the user edits it in Excel too.** Edit it in place with openpyxl. Never regenerate it from a script.
- **Check whether Excel has it open.** If `docs/planning/~$release-roadmap.xlsx` exists, the file is open in Excel. Ask the user to close it before you save, or Excel will overwrite your edits. Never commit `~$` lock files.
- **Only change values in white cells.** Grey cells are formulas: don't overwrite them. The `Dashboard` sheet is all formulas. Yellow cells are numbers Claude proposed for the user to confirm. Give any new number you propose the same yellow fill (`FFF2CC`).
- **Add rows at the end of a table.** Never insert rows in the middle: openpyxl doesn't move formulas, row groups or formatting. Copy the font, border and fill from the row above.
- **Keep IDs stable.** Other rows refer to them (for example "Same item as 1.4.5-06").
- **No target dates.** The order of the rows is the plan, and only Shipped releases get a date.
- **A new release needs three things:**
  - a `Releases` row;
  - a `Dashboard` row, with formulas copied from the row above and their row references changed;
  - a `Release Checklist` column.
- **After saving, reload the file and check the cells you changed.** Excel recalculates the formulas when the file is opened.

Allowed values:

| Field | Values |
| --- | --- |
| Deliverable status | Done · In progress · Not started · Decision needed · To confirm · Blocked · Cut |
| Release status | Shipped · Next (only one) · In progress · Planned · Future |
| Priority | P0 (the release can't ship without it) · P1 · P2 · — |
| Marketing stage | Done · Now · Next · Gated |

Sheet layout: headers are on row 4 and data starts on row 5.

| Sheet | Columns |
| --- | --- |
| Releases | A Version · B Title · C Status · D Type · E Shipped · F Scope · G Goal · H Done when · I Evidence gate · J Marketing angle · K Notes |
| Deliverables | A ID · B Release · C Workstream · D Deliverable · E Scope · F Done when · G Priority · H Status · I Owner · J Depends on · K Notes |
| Marketing | A ID · B Stage · C Channel · D Deliverable · E Details · F Done when · G Priority · H Status · I Owner · J Linked release · K Notes |
| Release Checklist | A # · B Phase · C Step · D Where · then one column per release |
| Backlog | A ID · B Idea · C Type · D Source · E Requests · F Evidence needed · G Candidate release · H Priority · I Status · J Notes |
| Metrics | A Metric · B Source · C Period · D Baseline · E–G Snapshots · H Target · I Notes |

`Pricing` isn't a single table. It has, in order: the rules, the tiers, the features by tier, a revenue check, the competitors, the running costs, the margins and the break-even.

## Releases

A release has four parts:

1. a new entry at the top of `CHANGELOG` in `lib/roadmap.ts`, which sets the app version and the What's New popup;
2. the version in `package.json` and `package-lock.json`;
3. a commit named `Feat/ Version X.Y.Z` on `staging`, then merged to `main` (production);
4. tag `vX.Y.Z`, and a GitHub release whose notes mirror the changelog.

Follow the `Release Checklist` sheet for the full list.
