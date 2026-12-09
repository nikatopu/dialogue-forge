import type {
  ActionNodeData,
  Condition,
  ConditionGroup,
  ConditionOperator,
  ProjectQuest,
  QuestOutcome,
  QuestStage,
  VariableAction,
} from "@/types";

/**
 * Quests (v1.6): ordered stages, tracked like a variable.
 *
 * At runtime a quest's value is the id of its current stage, or "" before it
 * starts. Set Variable nodes move it: `set` to a named stage (or back to ""),
 * `advance` to the next stage. Reaching a stage with an outcome ends the
 * quest; `advance` doesn't move a quest that has ended.
 */

export type QuestStatus = "notStarted" | "active" | "succeeded" | "failed";

export const QUEST_STATUS_LABELS: Record<QuestStatus, string> = {
  notStarted: "Not started",
  active: "In progress",
  succeeded: "Completed",
  failed: "Failed",
};

/** Condition operators that read a quest, in the order the picker lists them. */
export const QUEST_OPERATORS: ConditionOperator[] = [
  "questAtStage",
  "questReachedStage",
  "questNotReachedStage",
  "questNotStarted",
  "questActive",
  "questSucceeded",
  "questFailed",
];

/** Quest operators that compare against a stage (the condition's `value`). */
export const QUEST_STAGE_OPERATORS = new Set<ConditionOperator>([
  "questAtStage",
  "questReachedStage",
  "questNotReachedStage",
]);

const QUEST_OPERATOR_SET = new Set<ConditionOperator>(QUEST_OPERATORS);

export function isQuestOperator(op: ConditionOperator): boolean {
  return QUEST_OPERATOR_SET.has(op);
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createStage(name = "", outcome?: QuestOutcome): QuestStage {
  return { id: uid("stage"), name, description: "", ...(outcome ? { outcome } : {}) };
}

/**
 * A new quest. Unless stages are given it starts with two: a first step and a
 * successful ending, which is the smallest quest that can start and finish.
 */
export function createQuest(fields: Partial<ProjectQuest> = {}): ProjectQuest {
  return {
    id: fields.id ?? uid("quest"),
    name: (fields.name ?? "").trim() || "New quest",
    description: fields.description ?? "",
    stages: fields.stages ?? [createStage("Started"), createStage("Completed", "success")],
  };
}

export function stageIndex(quest: ProjectQuest, stageId: unknown): number {
  if (typeof stageId !== "string" || stageId === "") return -1;
  return quest.stages.findIndex((s) => s.id === stageId);
}

export function findStage(quest: ProjectQuest, stageId: unknown): QuestStage | undefined {
  const i = stageIndex(quest, stageId);
  return i >= 0 ? quest.stages[i] : undefined;
}

/** Where a quest stands, given its runtime value (a stage id, or ""). */
export function questStatus(quest: ProjectQuest, value: unknown): QuestStatus {
  const stage = findStage(quest, value);
  if (!stage) return "notStarted";
  if (stage.outcome === "success") return "succeeded";
  if (stage.outcome === "failure") return "failed";
  return "active";
}

export function isFinished(status: QuestStatus): boolean {
  return status === "succeeded" || status === "failed";
}

/** The stage `advance` moves to: the first stage, then each next one, never past an ending. */
export function advanceStage(quest: ProjectQuest, value: unknown): string {
  const current = typeof value === "string" ? value : "";
  const i = stageIndex(quest, current);
  if (i < 0) return quest.stages[0]?.id ?? "";
  if (quest.stages[i].outcome) return current;
  return quest.stages[i + 1]?.id ?? current;
}

/** A Set Variable node's effect on a quest. Unknown stages leave it unchanged. */
export function applyQuestAction(quest: ProjectQuest, action: VariableAction, value: unknown): string {
  const current = typeof value === "string" ? value : "";
  if (action.operation === "advance") return advanceStage(quest, current);
  if (action.operation === "set") {
    const target = typeof action.value === "string" ? action.value : "";
    return target === "" || stageIndex(quest, target) >= 0 ? target : current;
  }
  return current;
}

/** Whether a quest condition holds for the quest's runtime value. */
export function evaluateQuestCondition(quest: ProjectQuest, condition: Condition, value: unknown): boolean {
  const status = questStatus(quest, value);
  switch (condition.operator) {
    case "questNotStarted": return status === "notStarted";
    case "questActive":     return status === "active";
    case "questSucceeded":  return status === "succeeded";
    case "questFailed":     return status === "failed";
    case "questAtStage":
      return typeof condition.value === "string" && condition.value !== "" && value === condition.value;
    case "questReachedStage":
    case "questNotReachedStage": {
      const target = stageIndex(quest, condition.value);
      if (target < 0) return false; // misconfigured; validation reports it
      const reached = stageIndex(quest, value) >= target;
      return condition.operator === "questReachedStage" ? reached : !reached;
    }
    default:
      return false;
  }
}

/** Human-readable effect of a quest action, e.g. "→ Search the cellar". */
export function describeQuestAction(quest: ProjectQuest | undefined, action: VariableAction): string {
  if (action.operation === "advance") return "→ next stage";
  if (action.operation !== "set") return action.operation;
  if (action.value === "" || action.value === undefined) return "→ not started";
  const stage = quest ? findStage(quest, action.value) : undefined;
  return `→ ${stage ? stage.name || "Unnamed stage" : "missing stage"}`;
}

/** Human-readable quest condition, e.g. `has reached "Search the cellar"`. */
export function describeQuestCondition(quest: ProjectQuest | undefined, condition: Condition): string {
  const stageName = () => {
    const stage = quest ? findStage(quest, condition.value) : undefined;
    return stage ? `"${stage.name || "Unnamed stage"}"` : "a missing stage";
  };
  switch (condition.operator) {
    case "questNotStarted":      return "not started";
    case "questActive":          return "in progress";
    case "questSucceeded":       return "completed";
    case "questFailed":          return "failed";
    case "questAtStage":         return `at ${stageName()}`;
    case "questReachedStage":    return `has reached ${stageName()}`;
    case "questNotReachedStage": return `hasn't reached ${stageName()}`;
    default:                     return condition.operator;
  }
}

/* ─── Usage, for the panel and for validation ─────────────── */

export interface QuestUsage {
  /** Set Variable node ids that move the quest. */
  setters: string[];
  /** Edge ids whose conditions read the quest. */
  checks: string[];
}

type UsageNode = { id: string; type?: string; data: unknown };
type UsageEdge = { id: string; data?: { conditionGroup?: ConditionGroup | null } };

function conditionsOf(group: ConditionGroup | null | undefined): Condition[] {
  if (!group) return [];
  return group.conditions.flatMap((c) => ("logic" in c ? conditionsOf(c) : [c]));
}

/** Which nodes move each quest and which choices check it. */
export function questUsage(nodes: UsageNode[], edges: UsageEdge[]): Map<string, QuestUsage> {
  const usage = new Map<string, QuestUsage>();
  const entry = (id: string) => {
    let u = usage.get(id);
    if (!u) { u = { setters: [], checks: [] }; usage.set(id, u); }
    return u;
  };
  for (const n of nodes) {
    if (n.type !== "action") continue;
    const d = n.data as ActionNodeData;
    if (d.actionType === "setVariable" && d.variableAction?.variableId) entry(d.variableAction.variableId).setters.push(n.id);
  }
  for (const e of edges) {
    for (const c of conditionsOf(e.data?.conditionGroup)) {
      if (isQuestOperator(c.operator)) entry(c.variableId).checks.push(e.id);
    }
  }
  return usage;
}

/** How many Set Variable nodes and conditions name this stage of the quest. */
export function stageReferences(questId: string, stageId: string, nodes: UsageNode[], edges: UsageEdge[]): number {
  let count = 0;
  for (const n of nodes) {
    if (n.type !== "action") continue;
    const a = (n.data as ActionNodeData).variableAction;
    if (a?.variableId === questId && a.operation === "set" && a.value === stageId) count++;
  }
  for (const e of edges) {
    for (const c of conditionsOf(e.data?.conditionGroup)) {
      if (c.variableId === questId && QUEST_STAGE_OPERATORS.has(c.operator) && c.value === stageId) count++;
    }
  }
  return count;
}

/**
 * Stages some Set Variable node can bring the quest to: each stage set by
 * name, plus, where any node advances the quest, every stage `advance` can
 * walk to from not started or from a reachable stage.
 */
export function reachableStages(quest: ProjectQuest, actions: VariableAction[]): Set<string> {
  const reachable = new Set<string>();
  for (const a of actions) {
    if (a.operation === "set" && typeof a.value === "string" && stageIndex(quest, a.value) >= 0) reachable.add(a.value);
  }
  if (actions.some((a) => a.operation === "advance")) {
    // Walk in order: a stage is reachable by advancing from the one before it
    // (or from not started, for the first), unless that one ends the quest.
    for (let i = 0; i < quest.stages.length; i++) {
      const prev = quest.stages[i - 1];
      const fromPrev = i === 0 || (reachable.has(prev.id) && !prev.outcome);
      if (fromPrev) reachable.add(quest.stages[i].id);
    }
  }
  return reachable;
}

/* ─── Repair ──────────────────────────────────────────────── */

function str(v: unknown): string {
  return typeof v === "string" ? v : "";
}

/**
 * Quests read from storage or a file, made safe to use: anything that isn't a
 * quest is dropped, ids are unique, and every stage has an id and a valid
 * outcome (or none).
 */
export function normalizeQuests(raw: unknown): ProjectQuest[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: ProjectQuest[] = [];
  for (const q of raw) {
    if (!q || typeof q !== "object" || Array.isArray(q)) continue;
    const r = q as Record<string, unknown>;
    const id = str(r.id);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const stageIds = new Set<string>();
    const stages: QuestStage[] = [];
    for (const s of Array.isArray(r.stages) ? r.stages : []) {
      if (!s || typeof s !== "object" || Array.isArray(s)) continue;
      const st = s as Record<string, unknown>;
      const sid = str(st.id);
      if (!sid || stageIds.has(sid)) continue;
      stageIds.add(sid);
      const outcome = st.outcome === "success" || st.outcome === "failure" ? st.outcome : undefined;
      stages.push({ id: sid, name: str(st.name), description: str(st.description), ...(outcome ? { outcome } : {}) });
    }
    out.push({ id, name: str(r.name), description: str(r.description), stages });
  }
  return out;
}
