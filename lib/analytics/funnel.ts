"use client";

/**
 * Funnel rules that more than one call site needs.
 *
 * Kept out of the components so "what counts as a branch" and "when does a
 * local project begin" are defined once, next to the events they produce,
 * rather than being re-derived wherever a node happens to be created.
 */

import type { ActionNodeData, DialogueEdge, ForgeNode, ForgeNodeType } from "@/types";
import { track, trackOnce } from "@/lib/analytics";

/**
 * Records a node creation.
 *
 * Adding the first node to an empty local canvas is also the moment a local
 * project comes into existence — there is no "new project" button for local
 * work — so that case emits `project_created` too. Loading the demo goes
 * through `loadGraph`, never here, which is what keeps the demo out of the
 * `project_created` count.
 */
export function trackNodeAdded(options: {
  nodeType: ForgeNodeType;
  /** Node count before this one was added. */
  previousNodeCount: number;
  /** Cloud project id, or null for the local draft. */
  projectId: string | null;
}): void {
  const { nodeType, previousNodeCount, projectId } = options;

  if (previousNodeCount === 0 && projectId === null) {
    track("project_created", { source: "local" });
  }

  trackOnce("first_node_added", { node_type: nodeType });
}

/**
 * How a project's choices are built, for `preview_run` and `export_clicked`.
 * Preview offers the outgoing edges of any node as choices, but only a Branch
 * counts for `first_branch_created`; the second number shows how many people
 * build choices the other way (a line wired straight to two replies).
 */
export interface ChoiceCounts {
  /** Branch nodes with two or more outgoing edges. */
  branches: number;
  /** Other nodes (lines, Starts, other actions) with two or more outgoing edges. */
  other_choice_points: number;
}

export function choiceCounts(nodes: ForgeNode[], edges: DialogueEdge[]): ChoiceCounts {
  const branches = qualifyingBranches(nodes, edges);
  const outgoing = new Map<string, number>();
  for (const edge of edges) outgoing.set(edge.source, (outgoing.get(edge.source) ?? 0) + 1);
  let other = 0;
  for (const node of nodes) {
    if (!isBranchNode(node) && (outgoing.get(node.id) ?? 0) >= 2) other++;
  }
  return { branches: branches.size, other_choice_points: other };
}

const isBranchNode = (node: ForgeNode) =>
  node.type === "action" && (node.data as ActionNodeData).actionType === "branch";

/**
 * What built a branch, for `first_branch_created`. A shortcut calls
 * `noteBranchVia` right before the one store change it makes; the activation
 * tracker reads it back with `takeBranchVia` on that change, and on every
 * other change, so a note never carries over to a later edit.
 */
export type BranchVia = "manual" | "add_choice" | "add_option" | "connect_menu";

let pendingVia: BranchVia | null = null;

export function noteBranchVia(via: BranchVia): void {
  pendingVia = via;
}

export function takeBranchVia(): BranchVia {
  const via = pendingVia ?? "manual";
  pendingVia = null;
  return via;
}

/** Runs a shortcut's store change with its note, and drops the note if nothing changed. */
export function withBranchVia<T>(via: BranchVia, change: () => T): T {
  noteBranchVia(via);
  try {
    return change();
  } finally {
    takeBranchVia();
  }
}

/**
 * A branch is "created" once a Branch action node has somewhere to branch to:
 * two or more outgoing edges. One outgoing edge is just a link.
 *
 * Returns each qualifying branch node's id with its outgoing-edge count.
 */
export function qualifyingBranches(nodes: ForgeNode[], edges: DialogueEdge[]): Map<string, number> {
  const outgoing = new Map<string, number>();
  for (const edge of edges) {
    outgoing.set(edge.source, (outgoing.get(edge.source) ?? 0) + 1);
  }

  const branches = new Map<string, number>();
  for (const node of nodes) {
    if (node.type !== "action") continue;
    if ((node.data as ActionNodeData).actionType !== "branch") continue;
    const count = outgoing.get(node.id) ?? 0;
    if (count >= 2) branches.set(node.id, count);
  }

  return branches;
}
