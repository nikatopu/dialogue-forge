import type {
  SerialNode, SerialEdge, ActionType, TriggerExecutionMode, VariableAction,
  ConditionGroup,
} from "@/types";
import type { VersionedGraph, MigrationReport } from "@/types/migrations";
import { normalizeCharacters } from "@/lib/characters/library";
import { normalizeQuests } from "@/lib/quests";
import { normalizeChapters } from "@/lib/chapters";

const VALID_EXECUTION_MODES = new Set<string>([
  "immediate", "beforeNext", "afterNext",
]);

const VALID_NODE_TYPES = ["character", "action", "start"] as const;
const VALID_ACTION_TYPES = ["trigger", "branch", "jump", "end", "custom", "setVariable"] as const;

export function repairGraph(
  graph: VersionedGraph,
  report: MigrationReport,
): VersionedGraph {
  const localRepairs: string[] = [];
  const nodeIds = new Set<string>();
  const repairedNodes: SerialNode[] = [];
  let removedNodes = 0;

  for (const node of graph.nodes) {
    if (!node.id) {
      localRepairs.push("Removed node with missing id");
      removedNodes++;
      continue;
    }
    if (!node.type || !VALID_NODE_TYPES.includes(node.type as never)) {
      localRepairs.push(`Removed node ${node.id}: unrecognized type "${node.type}"`);
      removedNodes++;
      continue;
    }

    const repairedNode: SerialNode = {
      id: node.id,
      type: node.type as SerialNode["type"],
      position: isValidPosition(node.position)
        ? node.position
        : { x: 0, y: 0 },
      data: repairNodeData(node, localRepairs),
    };

    if (!isValidPosition(node.position)) {
      localRepairs.push(`Repaired node ${node.id}: missing position`);
    }

    nodeIds.add(node.id);
    repairedNodes.push(repairedNode);
  }

  const repairedEdges: SerialEdge[] = [];
  const seenEdgeIds = new Set<string>();
  let removedEdges = 0;

  for (const edge of graph.edges) {
    if (!edge.id || seenEdgeIds.has(edge.id)) {
      localRepairs.push(`Removed edge with duplicate or missing id`);
      removedEdges++;
      continue;
    }
    if (!edge.source || !edge.target) {
      localRepairs.push(`Removed edge ${edge.id}: missing source or target`);
      removedEdges++;
      continue;
    }
    if (!nodeIds.has(edge.source)) {
      localRepairs.push(`Removed edge ${edge.id}: source "${edge.source}" not found`);
      removedEdges++;
      continue;
    }
    if (!nodeIds.has(edge.target)) {
      localRepairs.push(`Removed edge ${edge.id}: target "${edge.target}" not found`);
      removedEdges++;
      continue;
    }

    const d = (edge.data ?? {}) as Record<string, unknown>;
    seenEdgeIds.add(edge.id);
    repairedEdges.push({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: typeof edge.type === "string" ? edge.type : "dialogue",
      data: {
        optionText: typeof d.optionText === "string" ? d.optionText : "",
        conditions:
          d.conditions && typeof d.conditions === "object"
            ? (d.conditions as Record<string, unknown>)
            : {},
        conditionGroup:
          d.conditionGroup && typeof d.conditionGroup === "object"
            ? (d.conditionGroup as ConditionGroup)
            : null,
        metadata:
          d.metadata && typeof d.metadata === "object"
            ? (d.metadata as Record<string, unknown>)
            : {},
      },
    });
  }

  // Older files kept a Jump's target in data.jumpTarget; jumps are edges now.
  // Give such a Jump its edge so it still leads somewhere.
  for (const node of repairedNodes) {
    const target = (node.data as { jumpTarget?: string }).jumpTarget;
    if (node.type !== "action" || !target || !nodeIds.has(target)) continue;
    if (repairedEdges.some((e) => e.source === node.id)) continue;
    let id = `edge-jump-${node.id}`;
    while (seenEdgeIds.has(id)) id += "-1";
    seenEdgeIds.add(id);
    repairedEdges.push({
      id,
      source: node.id,
      target,
      type: "dialogue",
      data: { optionText: "", conditions: {}, conditionGroup: null, metadata: {} },
    });
    localRepairs.push(`Jump ${node.id}: added the edge to its target "${target}"`);
  }

  const rawCharacters = Array.isArray(graph.characters) ? graph.characters : [];
  const characters = normalizeCharacters(rawCharacters);
  if (characters.length !== rawCharacters.length) {
    localRepairs.push(
      `Removed ${rawCharacters.length - characters.length} invalid or duplicate character(s)`,
    );
  }

  const rawQuests = Array.isArray(graph.quests) ? graph.quests : [];
  const quests = normalizeQuests(rawQuests);
  if (quests.length !== rawQuests.length) {
    localRepairs.push(`Removed ${rawQuests.length - quests.length} invalid or duplicate quest(s)`);
  }

  const rawChapters = Array.isArray(graph.chapters) ? graph.chapters : [];
  const chapters = normalizeChapters(rawChapters);
  if (chapters.length !== rawChapters.length) {
    localRepairs.push(`Removed ${rawChapters.length - chapters.length} invalid or duplicate chapter(s)`);
  }

  // A Start node in a chapter that no longer exists simply has no chapter.
  const chapterIds = new Set(chapters.map((c) => c.id));
  const nodes = repairedNodes.map((n) => {
    const chapterId = n.type === "start" ? (n.data as { chapterId?: string }).chapterId : undefined;
    if (!chapterId || chapterIds.has(chapterId)) return n;
    localRepairs.push(`Start node ${n.id}: removed link to a missing chapter`);
    return { ...n, data: { ...n.data, chapterId: undefined } } as SerialNode;
  });

  report.repairs.push(...localRepairs);
  report.removedNodes += removedNodes;
  report.removedEdges += removedEdges;

  return {
    ...graph,
    nodes,
    edges: repairedEdges,
    characters,
    quests,
    chapters,
    settings: repairSettings(graph.settings),
  };
}

function repairSettings(raw: unknown): NonNullable<VersionedGraph["settings"]> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const s = raw as Record<string, unknown>;
  return typeof s.requireVoLineIds === "boolean" ? { requireVoLineIds: s.requireVoLineIds } : {};
}

function optionalString(v: unknown): string | undefined {
  return typeof v === "string" && v !== "" ? v : undefined;
}

function isValidPosition(p: unknown): p is { x: number; y: number } {
  if (!p || typeof p !== "object") return false;
  const pos = p as Record<string, unknown>;
  return typeof pos.x === "number" && typeof pos.y === "number";
}

function repairNodeData(node: SerialNode, repairs: string[]): SerialNode["data"] {
  const d = (node.data ?? {}) as Record<string, unknown>;

  if (node.type === "character") {
    // An empty name is a normal state (a fresh, unassigned line), not damage.
    if (typeof d.name !== "string") repairs.push(`Repaired character node ${node.id}: missing name`);
    return {
      characterId: optionalString(d.characterId),
      name: typeof d.name === "string" ? d.name : "",
      dialogue: typeof d.dialogue === "string" ? d.dialogue : "",
      emotion: typeof d.emotion === "string" ? d.emotion : undefined,
      portrait: typeof d.portrait === "string" ? d.portrait : undefined,
      voLineId: optionalString(d.voLineId),
      audioFile: optionalString(d.audioFile),
      attributeSchema: Array.isArray(d.attributeSchema) ? d.attributeSchema : [],
      attributes:
        d.attributes && typeof d.attributes === "object"
          ? (d.attributes as Record<string, unknown>)
          : {},
    };
  }

  if (node.type === "action") {
    const validActionType =
      typeof d.actionType === "string" && VALID_ACTION_TYPES.includes(d.actionType as never);
    if (!validActionType) {
      repairs.push(`Repaired action node ${node.id}: invalid actionType, defaulted to "custom"`);
    }
    const actionType = validActionType ? (d.actionType as ActionType) : "custom";
    return {
      actionType,
      label: typeof d.label === "string" ? d.label : "",
      jumpTarget: typeof d.jumpTarget === "string" ? d.jumpTarget : undefined,
      event: typeof d.event === "string" ? d.event : undefined,
      params:
        d.params && typeof d.params === "object"
          ? (d.params as Record<string, string>)
          : undefined,
      executionMode:
        typeof d.executionMode === "string" && VALID_EXECUTION_MODES.has(d.executionMode)
          ? (d.executionMode as TriggerExecutionMode)
          : undefined,
      variableAction:
        d.variableAction && typeof d.variableAction === "object"
          ? (d.variableAction as VariableAction)
          : undefined,
      attributeSchema: Array.isArray(d.attributeSchema) ? d.attributeSchema : [],
      attributes:
        d.attributes && typeof d.attributes === "object"
          ? (d.attributes as Record<string, unknown>)
          : {},
    };
  }

  if (node.type === "start") {
    return {
      name: typeof d.name === "string" ? d.name : "",
      chapterId: optionalString(d.chapterId),
    };
  }

  return node.data;
}
