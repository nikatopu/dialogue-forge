import type { ProjectChapter, StartNodeData } from "@/types";

/**
 * Chapters (v1.6): named groups of Start nodes, in story order. A node belongs
 * to every chapter whose Start nodes reach it along edges; jumps don't count,
 * since a jump leaves the flow it's in.
 */

/** The filter value for Start nodes (and stray nodes) that have no chapter. */
export const NO_CHAPTER = "__no-chapter__";

type ChapterNode = { id: string; type?: string; data: unknown };
type ChapterEdge = { source: string; target: string };

function uid(): string {
  return `chapter-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createChapter(name: string, existing: ProjectChapter[]): ProjectChapter {
  return { id: uid(), name: name.trim() || `Chapter ${existing.length + 1}`, description: "" };
}

/** The chapter a Start node belongs to, or NO_CHAPTER (including a chapter that no longer exists). */
export function chapterOf(node: ChapterNode, chapterIds: Set<string>): string {
  const id = (node.data as StartNodeData).chapterId;
  return id && chapterIds.has(id) ? id : NO_CHAPTER;
}

/** Start nodes grouped by chapter, in canvas order within each. */
export function startsByChapter<N extends ChapterNode>(nodes: N[], chapters: ProjectChapter[]): Map<string, N[]> {
  const ids = new Set(chapters.map((c) => c.id));
  const groups = new Map<string, N[]>();
  for (const c of chapters) groups.set(c.id, []);
  groups.set(NO_CHAPTER, []);
  for (const n of nodes) {
    if (n.type !== "start") continue;
    groups.get(chapterOf(n, ids))!.push(n);
  }
  return groups;
}

function reachFrom(startIds: string[], edges: ChapterEdge[]): Set<string> {
  const out = new Map<string, string[]>();
  for (const e of edges) {
    const list = out.get(e.source);
    if (list) list.push(e.target);
    else out.set(e.source, [e.target]);
  }
  const seen = new Set<string>(startIds);
  const queue = [...startIds];
  while (queue.length > 0) {
    const id = queue.pop()!;
    for (const next of out.get(id) ?? []) {
      if (!seen.has(next)) { seen.add(next); queue.push(next); }
    }
  }
  return seen;
}

/**
 * The nodes to show when the canvas is filtered to one chapter: its Start
 * nodes and everything they reach. NO_CHAPTER shows flows without a chapter
 * plus any node no Start node reaches, so a filter never hides a node from
 * every view.
 */
export function nodesInChapter(
  chapterId: string,
  nodes: ChapterNode[],
  edges: ChapterEdge[],
  chapters: ProjectChapter[],
): Set<string> {
  const ids = new Set(chapters.map((c) => c.id));
  const starts = nodes.filter((n) => n.type === "start");
  const own = starts.filter((n) => chapterOf(n, ids) === chapterId).map((n) => n.id);
  const visible = reachFrom(own, edges);
  if (chapterId === NO_CHAPTER) {
    const reachedByAny = reachFrom(starts.map((n) => n.id), edges);
    for (const n of nodes) if (!reachedByAny.has(n.id)) visible.add(n.id);
  }
  return visible;
}

/** Chapters read from storage or a file: malformed entries and repeated ids dropped. */
export function normalizeChapters(raw: unknown): ProjectChapter[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: ProjectChapter[] = [];
  for (const c of raw) {
    if (!c || typeof c !== "object" || Array.isArray(c)) continue;
    const r = c as Record<string, unknown>;
    const id = typeof r.id === "string" ? r.id : "";
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push({
      id,
      name: typeof r.name === "string" ? r.name : "",
      description: typeof r.description === "string" ? r.description : "",
    });
  }
  return out;
}
