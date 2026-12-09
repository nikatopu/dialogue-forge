import { useEffect, useMemo, useRef, useState } from "react";
import { useReactFlow } from "@xyflow/react";
import { useEditorStore } from "@/store/useEditorStore";
import { NO_CHAPTER, nodesInChapter } from "@/lib/chapters";
import type { DialogueEdge, ForgeNode, ProjectChapter } from "@/types";

/**
 * The chapter filter, applied at render time: nodes outside the chosen
 * chapter (and edges touching them) get `hidden`. Nothing is written to the
 * graph store, so the filter never reaches a save, an export or undo.
 *
 * Nodes added while a filter is on stay visible, even before they are
 * connected, so a node dropped onto the canvas doesn't vanish.
 */
export function useChapterView(nodes: ForgeNode[], edges: DialogueEdge[], chapters: ProjectChapter[]) {
  const filter = useEditorStore((s) => s.chapterFilter);
  const { fitView } = useReactFlow();

  // A filter for a chapter that has been deleted (or undone away) shows everything.
  const active = filter && (filter === NO_CHAPTER || chapters.some((c) => c.id === filter)) ? filter : null;

  // Node ids that existed when the filter was turned on; anything newer is kept
  // in view. Reset during render when the filter changes (React's pattern for
  // state derived from a previous render).
  const [baseline, setBaseline] = useState<{ filter: string | null; ids: Set<string> }>({ filter: null, ids: new Set() });
  if (baseline.filter !== active) setBaseline({ filter: active, ids: new Set(nodes.map((n) => n.id)) });
  // Null only for the render React throws away after the reset above.
  const known = baseline.filter === active ? baseline.ids : null;

  const visible = useMemo(() => {
    if (!active) return null;
    const ids = nodesInChapter(active, nodes, edges, chapters);
    if (known) for (const n of nodes) if (!known.has(n.id)) ids.add(n.id);
    return ids;
  }, [active, nodes, edges, chapters, known]);

  const shownNodes = useMemo(
    () => (visible ? nodes.map((n) => (visible.has(n.id) ? n : { ...n, hidden: true })) : nodes),
    [visible, nodes],
  );
  const shownEdges = useMemo(
    () => (visible
      ? edges.map((e) => (visible.has(e.source) && visible.has(e.target) ? e : { ...e, hidden: true }))
      : edges),
    [visible, edges],
  );

  // Frame what's left whenever the filter changes (not on mount: <ReactFlow fitView> does that).
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    const t = setTimeout(() => fitView({ padding: 0.3, maxZoom: 1, duration: 400 }), 60);
    return () => clearTimeout(t);
  }, [active, fitView]);

  return {
    filter: active,
    shownNodes,
    shownEdges,
    visibleCount: visible?.size ?? nodes.length,
  };
}
