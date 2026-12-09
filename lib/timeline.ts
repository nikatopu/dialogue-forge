import type { ConditionGroup } from "@/types";

/**
 * The Timeline (v1.6): one flow laid out top to bottom, like a script.
 *
 * Each node appears once. Where the flow splits into choices, every option's
 * lines are shown under it, and where all the options come back together the
 * script carries on below the choice instead of repeating itself. A node
 * already shown elsewhere (a loop, or options that only partly rejoin) gets a
 * "continues at" pointer.
 */

type TimelineNode = { id: string };
type TimelineEdge = {
  id: string;
  source: string;
  target: string;
  data?: { optionText?: string; conditionGroup?: ConditionGroup | null };
};

export type TimelineStep =
  /** A node, shown in full. */
  | { kind: "node"; nodeId: string }
  /** A node shown elsewhere in the script. */
  | { kind: "goto"; nodeId: string }
  /** A single way on that has a choice text or a condition. */
  | { kind: "say"; edgeId: string; text: string; condition: ConditionGroup | null }
  /** Two or more ways on. */
  | { kind: "choices"; fromId: string; options: TimelineOption[] };

export interface TimelineOption {
  edgeId: string;
  text: string;
  condition: ConditionGroup | null;
  targetId: string;
  steps: TimelineStep[];
}

function hasCondition(group: ConditionGroup | null | undefined): group is ConditionGroup {
  return !!group && group.conditions.length > 0;
}

export function buildTimeline(startId: string, nodes: TimelineNode[], edges: TimelineEdge[]): TimelineStep[] {
  const ids = new Set(nodes.map((n) => n.id));
  if (!ids.has(startId)) return [];
  const out = new Map<string, TimelineEdge[]>();
  for (const e of edges) {
    if (!ids.has(e.source) || !ids.has(e.target)) continue;
    (out.get(e.source) ?? out.set(e.source, []).get(e.source)!).push(e);
  }
  const placed = new Set<string>();

  /** Shortest distances from `from`, not walking past `stop` or nodes already placed. */
  function distances(from: string, stop: string | null): Map<string, number> {
    const dist = new Map<string, number>([[from, 0]]);
    const queue = [from];
    for (let i = 0; i < queue.length; i++) {
      const id = queue[i];
      if (id === stop || (placed.has(id) && id !== from)) continue;
      for (const e of out.get(id) ?? []) {
        if (!dist.has(e.target)) { dist.set(e.target, dist.get(id)! + 1); queue.push(e.target); }
      }
    }
    return dist;
  }

  /** Where every option comes back together: the shared node nearest to all of them. */
  function mergePoint(targets: string[], stop: string | null): string | null {
    const maps = targets.map((t) => distances(t, stop));
    let best: string | null = null;
    let bestScore: [number, number] = [Infinity, Infinity];
    for (const [id] of maps[0]) {
      if (!maps.every((m) => m.has(id))) continue;
      const ds = maps.map((m) => m.get(id)!);
      const score: [number, number] = [Math.max(...ds), ds.reduce((a, b) => a + b, 0)];
      if (score[0] < bestScore[0] || (score[0] === bestScore[0] && score[1] < bestScore[1])) {
        best = id;
        bestScore = score;
      }
    }
    return best;
  }

  function walk(from: string, stop: string | null): TimelineStep[] {
    const steps: TimelineStep[] = [];
    let current: string | null = from;
    while (current !== null && current !== stop) {
      if (placed.has(current)) { steps.push({ kind: "goto", nodeId: current }); break; }
      placed.add(current);
      steps.push({ kind: "node", nodeId: current });
      const next: TimelineEdge[] = out.get(current) ?? [];
      if (next.length === 0) break;
      if (next.length === 1) {
        const e = next[0];
        const text = e.data?.optionText?.trim() ?? "";
        const condition = hasCondition(e.data?.conditionGroup) ? e.data!.conditionGroup! : null;
        if (text || condition) steps.push({ kind: "say", edgeId: e.id, text, condition });
        current = e.target;
        continue;
      }
      // Options whose targets are all distinct from each other still share a merge point downstream.
      const merge = mergePoint(next.map((e) => e.target), stop);
      const options: TimelineOption[] = next.map((e) => ({
        edgeId: e.id,
        text: e.data?.optionText?.trim() ?? "",
        condition: hasCondition(e.data?.conditionGroup) ? e.data!.conditionGroup! : null,
        targetId: e.target,
        steps: walk(e.target, merge ?? stop),
      }));
      steps.push({ kind: "choices", fromId: current, options });
      current = merge;
    }
    return steps;
  }

  return walk(startId, null);
}

/** Every node a step list shows in full, in order. */
export function timelineNodeIds(steps: TimelineStep[]): string[] {
  const ids: string[] = [];
  const visit = (list: TimelineStep[]) => {
    for (const s of list) {
      if (s.kind === "node") ids.push(s.nodeId);
      else if (s.kind === "choices") s.options.forEach((o) => visit(o.steps));
    }
  };
  visit(steps);
  return ids;
}
