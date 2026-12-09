import type { ActionNodeData, Condition, ConditionGroup, ProjectQuest } from "@/types";
import {
  advanceStage, applyQuestAction, describeQuestAction, describeQuestCondition, evaluateQuestCondition,
  isQuestOperator, QUEST_STAGE_OPERATORS,
} from "@/lib/quests";

/**
 * The quest map (v1.6): for each stage of a quest, the Set Variable nodes
 * that can bring the quest there and the choices that check it.
 *
 * "Set the stage" nodes are exact. An "Advance" node's result depends on the
 * stage the quest is at when the node runs, so the map follows the dialogue
 * from every entry point, narrowing the possible stages through Set Variable
 * nodes and through quest conditions on choices. An entry point can be
 * reached at any stage (the conversation may happen at any time), so an
 * Advance node nothing narrows is listed as moving the quest "from any stage".
 */

type MapNode = { id: string; type?: string; data: unknown };
type MapEdge = { id: string; source: string; target: string; data?: { optionText?: string; conditionGroup?: ConditionGroup | null } };

export interface QuestMapRef {
  /** The node to show on the canvas (for a choice: the node it leaves from). */
  nodeId: string;
  /** Set Variable label, or the choice's text. */
  title: string;
  /** What it does or checks, e.g. "→ next stage", "has reached Search the cellar". */
  detail: string;
}

export interface QuestMapRow {
  /** A stage id, or "" for "Not started". */
  stageId: string;
  /** Nodes that bring the quest to this stage: "Set the stage", and Advance from a known earlier stage. */
  movedBy: QuestMapRef[];
  /** Choices whose conditions name this stage. */
  checkedBy: QuestMapRef[];
}

export interface QuestMap {
  /** "Not started" first, then the stages in order. */
  rows: QuestMapRow[];
  /** Advance nodes that can run at any stage: nothing before them says which. */
  fromAnyStage: QuestMapRef[];
  /** Choices that check the quest's status (not started, in progress, completed, failed). */
  statusChecks: QuestMapRef[];
}

function directConditions(group: ConditionGroup): Condition[] {
  return group.conditions.filter((c): c is Condition => !("logic" in c));
}

/** The quest values that can pass this edge's conditions. Conditions it can't read narrow nothing. */
function passing(quest: ProjectQuest, edge: MapEdge, values: Set<string>): Set<string> {
  const group = edge.data?.conditionGroup;
  if (!group || group.conditions.length === 0) return values;
  const mine = (c: Condition) => c.variableId === quest.id && isQuestOperator(c.operator);
  const direct = directConditions(group);
  let keep: (v: string) => boolean;
  if (group.logic === "AND" || group.conditions.length === 1) {
    const own = direct.filter(mine);
    if (own.length === 0) return values;
    keep = (v) => own.every((c) => evaluateQuestCondition(quest, c, v));
  } else {
    // OR narrows only when every alternative is about this quest.
    if (direct.length !== group.conditions.length || !direct.every(mine)) return values;
    keep = (v) => direct.some((c) => evaluateQuestCondition(quest, c, v));
  }
  return new Set([...values].filter(keep));
}

function questActionOf(quest: ProjectQuest, node: MapNode) {
  if (node.type !== "action") return null;
  const d = node.data as ActionNodeData;
  if (d.actionType !== "setVariable" || d.variableAction?.variableId !== quest.id) return null;
  return d.variableAction;
}

/**
 * The quest values (stage ids, "" for not started) the quest can have when
 * each node is reached. Entry points (start nodes, and nodes nothing leads
 * to) can be reached with any value. Nodes no entry reaches are absent.
 */
export function questValuesAt(quest: ProjectQuest, nodes: MapNode[], edges: MapEdge[]): Map<string, Set<string>> {
  const every = ["", ...quest.stages.map((s) => s.id)];
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const out = new Map<string, MapEdge[]>();
  const hasIncoming = new Set<string>();
  for (const e of edges) {
    if (!byId.has(e.source) || !byId.has(e.target)) continue;
    (out.get(e.source) ?? out.set(e.source, []).get(e.source)!).push(e);
    hasIncoming.add(e.target);
  }
  const at = new Map<string, Set<string>>();
  const queue: string[] = [];
  for (const n of nodes) {
    if (n.type === "start" || !hasIncoming.has(n.id)) {
      at.set(n.id, new Set(every));
      queue.push(n.id);
    }
  }
  while (queue.length > 0) {
    const id = queue.pop()!;
    const node = byId.get(id)!;
    const action = questActionOf(quest, node);
    const incoming = at.get(id)!;
    const after = action ? new Set([...incoming].map((v) => applyQuestAction(quest, action, v))) : incoming;
    for (const e of out.get(id) ?? []) {
      const target = at.get(e.target) ?? new Set<string>();
      const before = target.size;
      for (const v of passing(quest, e, after)) target.add(v);
      if (!at.has(e.target)) at.set(e.target, target);
      if (target.size > before) queue.push(e.target);
    }
  }
  return at;
}

function nodeTitle(node: MapNode): string {
  const d = node.data as { label?: string; name?: string };
  return d.label || d.name || "Set Variable";
}

export function buildQuestMap(quest: ProjectQuest, nodes: MapNode[], edges: MapEdge[]): QuestMap {
  const rows: QuestMapRow[] = [{ stageId: "", movedBy: [], checkedBy: [] }, ...quest.stages.map((s) => ({ stageId: s.id, movedBy: [], checkedBy: [] }))];
  const rowOf = new Map(rows.map((r) => [r.stageId, r]));
  const fromAnyStage: QuestMapRef[] = [];
  const statusChecks: QuestMapRef[] = [];
  const values = questValuesAt(quest, nodes, edges);
  const every = quest.stages.length + 1;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  for (const n of nodes) {
    const action = questActionOf(quest, n);
    if (!action) continue;
    const ref = { nodeId: n.id, title: nodeTitle(n), detail: describeQuestAction(quest, action) };
    if (action.operation === "set") {
      const target = typeof action.value === "string" ? action.value : "";
      rowOf.get(target)?.movedBy.push(ref);
      continue;
    }
    if (action.operation !== "advance") continue;
    const incoming = values.get(n.id);
    if (!incoming || incoming.size >= every) { fromAnyStage.push(ref); continue; }
    const into = new Set<string>();
    for (const v of incoming) {
      const next = advanceStage(quest, v);
      if (next !== v) into.add(next);
    }
    for (const stageId of into) {
      const from = quest.stages.findIndex((s) => s.id === stageId) - 1;
      const fromName = from < 0 ? "not started" : quest.stages[from].name || "the stage before";
      rowOf.get(stageId)?.movedBy.push({ ...ref, detail: `advances from ${fromName}` });
    }
  }

  for (const e of edges) {
    const group = e.data?.conditionGroup;
    if (!group) continue;
    const all: Condition[] = [];
    const collect = (g: ConditionGroup) => g.conditions.forEach((c) => ("logic" in c ? collect(c) : all.push(c)));
    collect(group);
    for (const c of all) {
      if (c.variableId !== quest.id || !isQuestOperator(c.operator)) continue;
      const option = e.data?.optionText?.trim();
      const source = byId.get(e.source);
      const ref = {
        nodeId: e.source,
        title: option ? `“${option}”` : `Choice after ${source ? nodeTitleAny(source) : "a node"}`,
        detail: describeQuestCondition(quest, c),
      };
      if (QUEST_STAGE_OPERATORS.has(c.operator) && typeof c.value === "string" && rowOf.has(c.value) && c.value !== "") {
        rowOf.get(c.value)!.checkedBy.push(ref);
      } else {
        statusChecks.push(ref);
      }
    }
  }
  return { rows, fromAnyStage, statusChecks };
}

function nodeTitleAny(node: MapNode): string {
  const d = node.data as { label?: string; name?: string };
  return d.name || d.label || node.type || "a node";
}
