"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import cn from "classnames";
import { Check, Columns3, Link2, Minus, Plus, Search, X } from "lucide-react";
import {
  CATEGORY_LABELS,
  COMMERCIAL_LABELS,
  DETAIL_FIELDS,
  MAX_COMPARE,
  POPULAR_COMPARISONS,
  TOOLS,
  fieldText,
  toolById,
  type CompareTool,
  type ToolCategory,
} from "@/lib/compare/tools";
import { toast } from "@/lib/toast";
import style from "./CompareExplorer.module.scss";

type CategoryFilter = "all" | "visual" | "script" | "addon";

const CATEGORY_FILTERS: { id: CategoryFilter; label: string; matches: (c: ToolCategory) => boolean }[] = [
  { id: "all", label: "All tools", matches: () => true },
  { id: "visual", label: "Visual editors", matches: (c) => c === "visual" },
  { id: "script", label: "Scripting languages", matches: (c) => c === "script" },
  { id: "addon", label: "Engine add-ons and engines", matches: (c) => c === "addon" || c === "engine" },
];

/** Everything a search can match on, lowercased once. */
const HAYSTACK: Record<string, string> = Object.fromEntries(
  TOOLS.map((t) => [
    t.id,
    [t.name, CATEGORY_LABELS[t.category], ...DETAIL_FIELDS.map((f) => fieldText(t, f.key))]
      .join(" ")
      .toLowerCase(),
  ]),
);

/** The `?vs=` ids that name real tools, deduplicated and capped. */
function parseIds(raw: string | null): string[] {
  if (!raw) return [];
  const ids = raw.split(",").map((s) => s.trim()).filter((id) => toolById(id));
  return [...new Set(ids)].slice(0, MAX_COMPARE);
}

function writeUrl(ids: string[]) {
  const url = new URL(window.location.href);
  if (ids.length) url.searchParams.set("vs", ids.join(","));
  else url.searchParams.delete("vs");
  // Ids are [a-z-] only, so the commas can stay readable in a shared link.
  const search = url.search.replace(/%2C/gi, ",");
  window.history.replaceState(window.history.state, "", url.pathname + search + url.hash);
}

/** A search word matches the start of a word, so "mit" finds MIT but not "limits". */
function wordStart(token: string): RegExp {
  return new RegExp(`(^|[^a-z0-9])${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);
}

/**
 * Search, filters, a custom side-by-side comparison and the full table.
 *
 * The full table renders with every row on the server, so crawlers and AI
 * assistants read all of it without running any JavaScript; filtering only
 * happens after hydration. A custom comparison lives in `?vs=a,b`, so it can
 * be shared as a link.
 */
export function CompareExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [freeCommercial, setFreeCommercial] = useState(false);
  const [inBrowser, setInBrowser] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const searchId = useId();
  const addId = useId();

  // A shared link opens with its comparison. Read after mount so the server
  // HTML (no selection) and the first client render agree.
  useEffect(() => {
    const ids = parseIds(new URLSearchParams(window.location.search).get("vs"));
    if (!ids.length) return;
    const frame = requestAnimationFrame(() => {
      setSelected(ids);
      if (window.location.hash === "" || window.location.hash === "#custom") {
        panelRef.current?.scrollIntoView({ block: "start" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const visible = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean).map(wordStart);
    const filter = CATEGORY_FILTERS.find((f) => f.id === category)!;
    return TOOLS.filter(
      (t) =>
        filter.matches(t.category) &&
        (!freeCommercial || t.commercial === "yes" || t.commercial === "limited") &&
        (!inBrowser || t.browser) &&
        tokens.every((re) => re.test(HAYSTACK[t.id])),
    );
  }, [query, category, freeCommercial, inBrowser]);

  const filtered = query !== "" || category !== "all" || freeCommercial || inBrowser;
  const chosen = selected.map((id) => toolById(id)!).filter(Boolean);
  const full = selected.length >= MAX_COMPARE;

  function update(ids: string[]) {
    setSelected(ids);
    writeUrl(ids);
  }

  function toggle(id: string) {
    if (selected.includes(id)) update(selected.filter((s) => s !== id));
    else if (!full) update([...selected, id]);
  }

  function showPreset(ids: string[]) {
    update(ids);
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function clearFilters() {
    setQuery("");
    setCategory("all");
    setFreeCommercial(false);
    setInBrowser(false);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied. It opens this comparison.");
    } catch {
      toast.error("Couldn't copy. Copy the address bar instead.");
    }
  }

  return (
    <div className={style.explorer}>
      {/* ── Custom comparison ─────────────────────────────── */}
      <div ref={panelRef} id="custom" className={style.panel} aria-labelledby="custom-title">
        <div className={style.panelHead}>
          <div>
            <h3 id="custom-title" className={style.panelTitle}>
              <Columns3 size={16} aria-hidden="true" />
              Your comparison
            </h3>
            <p className={style.panelHint}>
              Pick up to {MAX_COMPARE} tools to see them side by side. Tick them in the table below, or add them here.
            </p>
          </div>
          {chosen.length > 0 && (
            <div className={style.panelActions}>
              <button type="button" className={style.ghostButton} onClick={copyLink}>
                <Link2 size={14} aria-hidden="true" />
                Copy link
              </button>
              <button type="button" className={style.ghostButton} onClick={() => update([])}>
                <X size={14} aria-hidden="true" />
                Clear
              </button>
            </div>
          )}
        </div>

        <div className={style.picker}>
          {chosen.map((t) => (
            <span key={t.id} className={style.pickedChip}>
              {t.name}
              <button
                type="button"
                className={style.pickedRemove}
                onClick={() => toggle(t.id)}
                aria-label={`Remove ${t.name} from the comparison`}
              >
                <X size={12} aria-hidden="true" />
              </button>
            </span>
          ))}
          {!full && (
            <label className={style.addSelect} htmlFor={addId}>
              <Plus size={14} aria-hidden="true" />
              <span className="sr-only">Add a tool to the comparison</span>
              <select
                id={addId}
                value=""
                onChange={(e) => e.target.value && toggle(e.target.value)}
              >
                <option value="">{chosen.length ? "Add another tool" : "Add a tool"}</option>
                {TOOLS.filter((t) => !selected.includes(t.id)).map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </label>
          )}
        </div>

        {chosen.length >= 2 ? (
          <div className={style.tableScroll}>
            <table className={cn(style.table, style.sideBySide)}>
              <caption className="sr-only">
                {chosen.map((t) => t.name).join(" vs ")}
              </caption>
              <thead>
                <tr>
                  <th scope="col" className={style.fieldHead}><span className="sr-only">Question</span></th>
                  {chosen.map((t) => (
                    <th key={t.id} scope="col" className={cn(t.id === "dialogue-forge" && style.ours)}>
                      <a href={t.url} target="_blank" rel="noopener" className={style.toolLink}>{t.name}</a>
                      <span className={style.category}>{CATEGORY_LABELS[t.category]}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DETAIL_FIELDS.map((f) => (
                  <tr key={f.key}>
                    <th scope="row" className={style.fieldHead}>{f.label}</th>
                    {chosen.map((t) => (
                      <td key={t.id} className={cn(t.id === "dialogue-forge" && style.ours)}>
                        <Cell tool={t} field={f.key} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={style.presets}>
            <p className={style.presetsLabel}>
              {chosen.length === 1 ? "Add one more, or try:" : "Or start with one of these:"}
            </p>
            <div className={style.presetList}>
              {POPULAR_COMPARISONS.map((p) => (
                <button key={p.label} type="button" className={style.preset} onClick={() => showPreset(p.ids)}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Search and filters ─────────────────────────────── */}
      <div className={style.toolbar} role="search">
        <label htmlFor={searchId} className={style.searchBox}>
          <Search size={16} className={style.searchIcon} aria-hidden="true" />
          <span className="sr-only">Search the tools</span>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${TOOLS.length} tools: try “Godot”, “browser”, “MIT” or “Twine”`}
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button type="button" className={style.searchClear} onClick={() => setQuery("")} aria-label="Clear the search">
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </label>

        <div className={style.filters}>
          <div className={style.chipGroup} role="group" aria-label="Kind of tool">
            {CATEGORY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={cn(style.chip, category === f.id && style.chipActive)}
                aria-pressed={category === f.id}
                onClick={() => setCategory(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className={style.chipGroup} role="group" aria-label="Must have">
            <button
              type="button"
              className={cn(style.chip, freeCommercial && style.chipActive)}
              aria-pressed={freeCommercial}
              onClick={() => setFreeCommercial((v) => !v)}
            >
              {freeCommercial && <Check size={13} aria-hidden="true" />}
              Free for commercial games
            </button>
            <button
              type="button"
              className={cn(style.chip, inBrowser && style.chipActive)}
              aria-pressed={inBrowser}
              onClick={() => setInBrowser((v) => !v)}
            >
              {inBrowser && <Check size={13} aria-hidden="true" />}
              Runs in a browser
            </button>
          </div>
        </div>

        <p className={style.count} aria-live="polite">
          {filtered ? `${visible.length} of ${TOOLS.length} tools match` : `All ${TOOLS.length} tools`}
          {filtered && (
            <button type="button" className={style.linkButton} onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </p>
      </div>

      {/* ── Full table ─────────────────────────────────────── */}
      {visible.length === 0 ? (
        <div className={style.empty}>
          <p>No tool matches “{query || "these filters"}”.</p>
          <button type="button" className={style.linkButton} onClick={clearFilters}>Clear the search and filters</button>
        </div>
      ) : (
        <div className={cn(style.tableScroll, style.fullScroll)} tabIndex={0} aria-label="Every tool compared; scroll for more rows and columns">
          <table className={cn(style.table, style.fullTable)}>
            <caption className="sr-only">
              {TOOLS.length} branching dialogue tools compared, facts checked on each tool&apos;s own site
            </caption>
            <thead>
              <tr>
                <th scope="col" className={style.stickyCol}>Tool</th>
                <th scope="col" className={style.kindCol}>Kind</th>
                {DETAIL_FIELDS.map((f) => (
                  <th key={f.key} scope="col">{f.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((t) => {
                const isPicked = selected.includes(t.id);
                return (
                  <tr key={t.id} id={`tool-${t.id}`} className={cn(t.id === "dialogue-forge" && style.oursRow, isPicked && style.pickedRow)}>
                    <th scope="row" className={style.stickyCol}>
                      <a href={t.url} target="_blank" rel="noopener" className={style.toolLink}>{t.name}</a>
                      {/* The visible label is CSS content, so the row header's text stays just the tool's name for crawlers. */}
                      <label className={cn(style.compareToggle, !isPicked && full && style.compareDisabled)}>
                        <input
                          type="checkbox"
                          checked={isPicked}
                          disabled={!isPicked && full}
                          onChange={() => toggle(t.id)}
                          aria-label={`Compare ${t.name}`}
                        />
                        <span
                          aria-hidden="true"
                          data-label={isPicked ? "In comparison" : full ? `Max ${MAX_COMPARE}` : "Compare"}
                        />
                      </label>
                    </th>
                    <td className={style.kindCol}>{CATEGORY_LABELS[t.category]}</td>
                    {DETAIL_FIELDS.map((f) => (
                      <td key={f.key}><Cell tool={t} field={f.key} /></td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selected.length > 0 && (
        <div className={style.tray} role="status">
          <span>
            <strong>{selected.length}</strong> of {MAX_COMPARE} picked
          </span>
          <button
            type="button"
            className={style.trayButton}
            onClick={() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          >
            {selected.length >= 2 ? "See the comparison" : "Pick one more"}
          </button>
        </div>
      )}
    </div>
  );
}

function Cell({ tool, field }: { tool: CompareTool; field: keyof CompareTool }) {
  if (field === "commercial") {
    return (
      <>
        <span className={cn(style.verdict, style[`verdict_${tool.commercial}`])}>
          {tool.commercial === "yes" || tool.commercial === "limited" ? (
            <Check size={12} aria-hidden="true" />
          ) : tool.commercial === "no" ? (
            <X size={12} aria-hidden="true" />
          ) : (
            <Minus size={12} aria-hidden="true" />
          )}
          {COMMERCIAL_LABELS[tool.commercial]}
        </span>
        <span className={style.verdictNote}>{tool.commercialNote}</span>
      </>
    );
  }
  return <>{fieldText(tool, field)}</>;
}
