/**
 * The graph changes behind the editor's shortcuts for building a choice
 * (deliverable 1.8-10): "Add a choice" after a line, and "Add option" on a
 * Branch. Pure functions that return the whole new graph, so the store can
 * apply each one as a single undo step.
 *
 * The canvas flows top to bottom: a node's input is on top, its output at the
 * bottom. New nodes go below the node they follow, and step right past any
 * node already in the way.
 */
import type { ActionNodeData, CharacterNodeData, DialogueEdge, ForgeNode } from "@/types";

/** Rough size of a node before React Flow measures it. */
export const NODE_FOOTPRINT = { width: 220, height: 120 };
const GAP_Y = 60;
/** Each of the first two options sits this far left or right of the branch. */
const SPREAD_X = NODE_FOOTPRINT.width / 2 + 20;
const STEP_X = NODE_FOOTPRINT.width + 40;

type NewId = (prefix: string) => string;
type Point = { x: number; y: number };

export interface GraphChange {
  nodes: ForgeNode[];
  edges: DialogueEdge[];
  /** The node to select afterwards. */
  focusId: string;
}

const isBranch = (n: ForgeNode | undefined) =>
  n?.type === "action" && (n.data as ActionNodeData).actionType === "branch";

const heightOf = (n: ForgeNode) => n.measured?.height ?? NODE_FOOTPRINT.height;

export function newEdge(newId: NewId, source: string, target: string): DialogueEdge {
  return {
    id: newId("edge"),
    source,
    target,
    type: "dialogue",
    animated: false,
    data: { optionText: "", conditions: {}, metadata: {} },
  } as DialogueEdge;
}

function newBranch(newId: NewId, position: Point): ForgeNode {
  const data: ActionNodeData = { actionType: "branch", label: "Player choice", attributeSchema: [], attributes: {} };
  return { id: newId("action"), type: "action", position, data } as ForgeNode;
}

/** An empty line, spoken by `speaker` if given. */
function newLine(newId: NewId, position: Point, speaker?: ForgeNode): ForgeNode {
  const from = speaker?.type === "character" ? (speaker.data as CharacterNodeData) : undefined;
  const data: CharacterNodeData = {
    ...(from?.characterId ? { characterId: from.characterId } : {}),
    name: from?.name ?? "",
    dialogue: "",
    emotion: "",
    attributeSchema: [],
    attributes: {},
  };
  return { id: newId("character"), type: "character", position, data } as ForgeNode;
}

/** `wanted`, or the first spot to its right that no node (existing or new) covers. */
function freeSpot(wanted: Point, nodes: ForgeNode[]): Point {
  const spot = { ...wanted };
  const covers = (n: ForgeNode) => {
    const w = n.measured?.width ?? NODE_FOOTPRINT.width;
    const h = heightOf(n);
    return spot.x < n.position.x + w && spot.x + NODE_FOOTPRINT.width > n.position.x
      && spot.y < n.position.y + h && spot.y + NODE_FOOTPRINT.height > n.position.y;
  };
  for (let i = 0; i < 20 && nodes.some(covers); i++) spot.x += STEP_X;
  return spot;
}

/* ── Add a choice ─────────────────────────────────────────── */

/**
 * Whether "Add a choice" works on this node, and how:
 * - "new": the line ends here, so it gets a Branch with two new replies;
 * - "insert": the line leads to one node, so a Branch goes in between, with
 *   that node as option 1 and a new reply as option 2;
 * - null: not a line or a Start, or it already leads to a choice.
 */
export function choiceAfterMode(nodes: ForgeNode[], edges: DialogueEdge[], nodeId: string): "new" | "insert" | null {
  const node = nodes.find((n) => n.id === nodeId);
  if (!node || (node.type !== "character" && node.type !== "start")) return null;
  const out = edges.filter((e) => e.source === nodeId);
  if (out.length === 0) return "new";
  if (out.length > 1) return null;
  const next = nodes.find((n) => n.id === out[0].target);
  return next && !isBranch(next) ? "insert" : null;
}

export function planChoiceAfter(
  nodes: ForgeNode[],
  edges: DialogueEdge[],
  nodeId: string,
  newId: NewId,
): GraphChange | null {
  const mode = choiceAfterMode(nodes, edges, nodeId);
  const line = nodes.find((n) => n.id === nodeId);
  if (!mode || !line) return null;
  const speaker = line.type === "character" ? line : undefined;
  const branchY = line.position.y + heightOf(line) + GAP_Y;
  const optionY = branchY + NODE_FOOTPRINT.height + GAP_Y;

  if (mode === "new") {
    const branch = newBranch(newId, freeSpot({ x: line.position.x, y: branchY }, nodes));
    const placed = [...nodes, branch];
    const first = newLine(newId, freeSpot({ x: branch.position.x - SPREAD_X, y: optionY }, placed), speaker);
    placed.push(first);
    const second = newLine(newId, freeSpot({ x: branch.position.x + SPREAD_X, y: optionY }, placed), speaker);
    return {
      nodes: [...placed, second],
      edges: [
        ...edges,
        newEdge(newId, line.id, branch.id),
        newEdge(newId, branch.id, first.id),
        newEdge(newId, branch.id, second.id),
      ],
      focusId: branch.id,
    };
  }

  // Insert: the line's one edge now leaves the Branch instead (keeping its
  // text and conditions), and what followed the line moves down to make room.
  const oldEdge = edges.find((e) => e.source === nodeId)!;
  const next = nodes.find((n) => n.id === oldEdge.target)!;
  const shift = Math.max(0, optionY - next.position.y);
  const below = shift > 0 ? descendantsBelow(edges, next.id, line.id, nodes, branchY) : new Set<string>();
  const moved = nodes.map((n) => (below.has(n.id) ? { ...n, position: { x: n.position.x, y: n.position.y + shift } } : n));
  const branch = newBranch(newId, freeSpot({ x: line.position.x, y: branchY }, moved));
  const movedNext = moved.find((n) => n.id === next.id)!;
  const placed = [...moved, branch];
  const second = newLine(newId, freeSpot({ x: movedNext.position.x + STEP_X, y: movedNext.position.y }, placed), speaker);
  return {
    nodes: [...placed, second],
    edges: [
      ...edges.map((e) => (e.id === oldEdge.id ? { ...e, source: branch.id } : e)),
      newEdge(newId, line.id, branch.id),
      newEdge(newId, branch.id, second.id),
    ],
    focusId: branch.id,
  };
}

/**
 * `start` and every node reachable from it that sits at or below `minY`,
 * never `exclude`. Nodes above are loops back to earlier lines: they stay.
 */
function descendantsBelow(edges: DialogueEdge[], start: string, exclude: string, nodes: ForgeNode[], minY: number): Set<string> {
  const y = new Map(nodes.map((n) => [n.id, n.position.y]));
  const found = new Set<string>([start]);
  const queue = [start];
  while (queue.length) {
    const id = queue.shift()!;
    for (const e of edges) {
      if (e.source !== id || e.target === exclude || found.has(e.target)) continue;
      if ((y.get(e.target) ?? -Infinity) < minY) continue;
      found.add(e.target);
      queue.push(e.target);
    }
  }
  return found;
}

/* ── Add option ───────────────────────────────────────────── */

/**
 * A new, empty reply as the Branch's next option, to the right of the last
 * one. It takes the speaker of an existing option, else of the line before
 * the Branch.
 */
export function planBranchOption(
  nodes: ForgeNode[],
  edges: DialogueEdge[],
  branchId: string,
  newId: NewId,
): GraphChange | null {
  const branch = nodes.find((n) => n.id === branchId);
  if (!isBranch(branch)) return null;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const options = edges.filter((e) => e.source === branchId).map((e) => byId.get(e.target)).filter((n): n is ForgeNode => !!n);
  const before = edges.filter((e) => e.target === branchId).map((e) => byId.get(e.source));
  const speaker = options.find((n) => n.type === "character") ?? before.find((n) => n?.type === "character");

  const below = options.filter((n) => n.position.y > branch!.position.y);
  const rightmost = below.reduce<ForgeNode | null>((r, n) => (!r || n.position.x > r.position.x ? n : r), null);
  const wanted = rightmost
    ? { x: rightmost.position.x + STEP_X, y: rightmost.position.y }
    : { x: branch!.position.x - SPREAD_X, y: branch!.position.y + heightOf(branch!) + GAP_Y };
  const option = newLine(newId, freeSpot(wanted, nodes), speaker);
  return {
    nodes: [...nodes, option],
    edges: [...edges, newEdge(newId, branchId, option.id)],
    focusId: option.id,
  };
}
