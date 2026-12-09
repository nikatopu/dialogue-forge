"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, BookOpen, Flag, Pencil, Plus, Trash2 } from "lucide-react";
import cn from "classnames";
import { useShallow } from "zustand/react/shallow";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { useIsMobile } from "@/hooks/useBreakpoint";
import { NO_CHAPTER, nodesInChapter, startsByChapter } from "@/lib/chapters";
import type { ProjectChapter, StartNodeData } from "@/types";
import style from "./ChaptersSection.module.scss";

type Summary = {
  /** Start nodes ([id, name]) and node count per chapter id, plus NO_CHAPTER. */
  starts: Record<string, [string, string][]>;
  counts: Record<string, number>;
  total: number;
};

/** Per-chapter starts and sizes, as plain data so the selector can compare it as a string. */
function summarize(
  nodes: Parameters<typeof nodesInChapter>[1],
  edges: Parameters<typeof nodesInChapter>[2],
  chapters: ProjectChapter[],
): Summary {
  const groups = startsByChapter(nodes, chapters);
  const starts: Summary["starts"] = {};
  const counts: Summary["counts"] = {};
  for (const [id, list] of groups) {
    starts[id] = list.map((n) => [n.id, (n.data as StartNodeData).name ?? ""]);
    counts[id] = nodesInChapter(id, nodes, edges, chapters).size;
  }
  return { starts, counts, total: nodes.length };
}

const plural = (n: number, one: string, many: string) => (n === 1 ? `1 ${one}` : `${n} ${many}`);

/**
 * The project's chapters, in story order. Picking one shows only its part of
 * the graph on the canvas; its start nodes are listed underneath to jump to.
 */
export function ChaptersSection() {
  const { chapters, addChapter, updateChapter, removeChapter, moveChapter } = useGraphStore(useShallow((s) => ({
    chapters: s.chapters,
    addChapter: s.addChapter,
    updateChapter: s.updateChapter,
    removeChapter: s.removeChapter,
    moveChapter: s.moveChapter,
  })));
  const summaryKey = useGraphStore((s) => (s.chapters.length === 0 ? "" : JSON.stringify(summarize(s.nodes, s.edges, s.chapters))));
  const summary = useMemo(() => (summaryKey ? (JSON.parse(summaryKey) as Summary) : null), [summaryKey]);
  const { filter, setFilter, setFocusNodeId, setSidebarOpen } = useEditorStore(useShallow((s) => ({
    filter: s.chapterFilter,
    setFilter: s.setChapterFilter,
    setFocusNodeId: s.setFocusNodeId,
    setSidebarOpen: s.setSidebarOpen,
  })));
  const isMobile = useIsMobile();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState({ name: "", description: "" });
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  function startEdit(c: ProjectChapter) {
    setEditingId(c.id);
    setDraft({ name: c.name, description: c.description });
    setDeleteConfirm(null);
  }

  function commitEdit() {
    if (!editingId) return;
    const c = chapters.find((x) => x.id === editingId);
    const name = draft.name.trim();
    if (c && ((name && name !== c.name) || draft.description !== c.description)) {
      updateChapter(editingId, { ...(name ? { name } : {}), description: draft.description });
    }
    setEditingId(null);
  }

  function add() {
    const id = addChapter();
    const created = useGraphStore.getState().chapters.find((c) => c.id === id);
    if (created) startEdit(created);
  }

  function remove(id: string) {
    removeChapter(id);
    setDeleteConfirm(null);
    if (filter === id) setFilter(null);
  }

  function requestRemove(id: string) {
    if ((summary?.starts[id]?.length ?? 0) > 0) setDeleteConfirm(id);
    else remove(id);
  }

  function focusStart(id: string) {
    setFocusNodeId(id);
    if (isMobile) setSidebarOpen(false);
  }

  if (chapters.length === 0) {
    return (
      <div className={style.empty}>
        <p className={style.emptyText}>
          Split a long story into chapters. Each start node joins one, and picking a chapter here shows only its part of the graph.
        </p>
        <button type="button" className={style.addBtn} onClick={add}>
          <Plus size={12} /> Add chapter
        </button>
      </div>
    );
  }

  const unassigned = summary?.starts[NO_CHAPTER] ?? [];
  const noChapterCount = summary?.counts[NO_CHAPTER] ?? 0;

  return (
    <div className={style.wrap}>
      <ol className={style.list}>
        {chapters.map((c, i) => {
          const starts = summary?.starts[c.id] ?? [];
          const count = summary?.counts[c.id] ?? 0;
          const active = filter === c.id;

          if (editingId === c.id) {
            return (
              <li key={c.id} className={cn(style.row, style.rowEditing)}>
                <form
                  className={style.editForm}
                  onSubmit={(e) => { e.preventDefault(); commitEdit(); }}
                  onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setEditingId(null); } }}
                >
                  <input
                    autoFocus
                    value={draft.name}
                    onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                    onFocus={(e) => e.currentTarget.select()}
                    placeholder={`Chapter ${i + 1}`}
                    className={style.input}
                    aria-label="Chapter name"
                  />
                  <textarea
                    value={draft.description}
                    onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
                    placeholder="What happens in this chapter (optional)"
                    rows={2}
                    className={cn(style.input, style.textarea)}
                    aria-label="Chapter description"
                  />
                  <div className={style.editActions}>
                    <button type="button" className={style.textBtn} onClick={() => setEditingId(null)}>Cancel</button>
                    <button type="submit" className={cn(style.textBtn, style.textBtnPrimary)}>Done</button>
                  </div>
                </form>
              </li>
            );
          }

          if (deleteConfirm === c.id) {
            return (
              <li key={c.id} className={cn(style.row, style.rowDeleting)}>
                <div className={style.confirm}>
                  <p className={style.confirmText}>
                    Delete <strong>{c.name || "this chapter"}</strong>? Its {plural(starts.length, "start node", "start nodes")} will have no chapter. Nothing on the canvas is deleted.
                  </p>
                  <div className={style.editActions}>
                    <button type="button" className={style.textBtn} onClick={() => setDeleteConfirm(null)} autoFocus>Cancel</button>
                    <button type="button" className={cn(style.textBtn, style.textBtnDanger)} onClick={() => remove(c.id)}>Delete</button>
                  </div>
                </div>
              </li>
            );
          }

          return (
            <li key={c.id} className={cn(style.row, active && style.rowActive)}>
              <div className={style.rowMain}>
                <button
                  type="button"
                  className={style.pick}
                  onClick={() => setFilter(active ? null : c.id)}
                  onDoubleClick={() => startEdit(c)}
                  aria-pressed={active}
                  title={c.description || (active ? "Show the whole graph" : "Show only this chapter")}
                >
                  <span className={style.num}>{i + 1}</span>
                  <span className={style.info}>
                    <span className={style.name}>{c.name || "Untitled chapter"}</span>
                    <span className={style.meta}>
                      {starts.length === 0 ? "No start nodes" : `${plural(starts.length, "start", "starts")} · ${plural(count, "node", "nodes")}`}
                    </span>
                  </span>
                </button>
                <div className={style.tools}>
                  <button type="button" className={style.tool} onClick={() => moveChapter(c.id, -1)} disabled={i === 0} aria-label={`Move ${c.name} up`}>
                    <ArrowUp size={11} />
                  </button>
                  <button type="button" className={style.tool} onClick={() => moveChapter(c.id, 1)} disabled={i === chapters.length - 1} aria-label={`Move ${c.name} down`}>
                    <ArrowDown size={11} />
                  </button>
                  <button type="button" className={style.tool} onClick={() => startEdit(c)} aria-label={`Rename ${c.name}`}>
                    <Pencil size={11} />
                  </button>
                  <button type="button" className={cn(style.tool, style.toolDanger)} onClick={() => requestRemove(c.id)} aria-label={`Delete ${c.name}`}>
                    <Trash2 size={11} />
                  </button>
                </div>
              </div>
              {active && (
                starts.length > 0 ? (
                  <ul className={style.starts}>
                    {starts.map(([id, name]) => (
                      <li key={id}>
                        <button type="button" className={style.start} onClick={() => focusStart(id)}>
                          <Flag size={10} className={style.startIcon} />
                          <span className={style.startName}>{name || "Unnamed start"}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={style.hint}>Select a start node and pick this chapter in the inspector.</p>
                )
              )}
            </li>
          );
        })}
      </ol>

      {(unassigned.length > 0 || noChapterCount > 0) && (
        <div className={cn(style.row, style.rowLoose, filter === NO_CHAPTER && style.rowActive)}>
          <button
            type="button"
            className={style.pick}
            onClick={() => setFilter(filter === NO_CHAPTER ? null : NO_CHAPTER)}
            aria-pressed={filter === NO_CHAPTER}
            title="Start nodes without a chapter, and nodes no start node leads to"
          >
            <span className={cn(style.num, style.numLoose)}>–</span>
            <span className={style.info}>
              <span className={style.name}>No chapter</span>
              <span className={style.meta}>
                {unassigned.length > 0 ? `${plural(unassigned.length, "start", "starts")} · ` : ""}{plural(noChapterCount, "node", "nodes")}
              </span>
            </span>
          </button>
          {filter === NO_CHAPTER && unassigned.length > 0 && (
            <ul className={style.starts}>
              {unassigned.map(([id, name]) => (
                <li key={id}>
                  <button type="button" className={style.start} onClick={() => focusStart(id)}>
                    <Flag size={10} className={style.startIcon} />
                    <span className={style.startName}>{name || "Unnamed start"}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className={style.footer}>
        <button type="button" className={style.addBtn} onClick={add}>
          <Plus size={12} /> Add chapter
        </button>
        {filter && (
          <button type="button" className={style.showAll} onClick={() => setFilter(null)}>
            <BookOpen size={11} /> Show all
          </button>
        )}
      </div>
    </div>
  );
}
