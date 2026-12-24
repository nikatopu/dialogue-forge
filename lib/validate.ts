import type {
  ForgeNode,
  DialogueEdge,
  CharacterNodeData,
  ActionNodeData,
  StartNodeData,
  ProjectVariable,
  ProjectCharacter,
  ProjectSettings,
  ProjectQuest,
  ProjectChapter,
  ConditionGroup,
  Condition,
  VariableType,
  ConditionOperator,
} from "@/types";
import { validateInterpolation } from "@/lib/interpolation";
import { QUEST_STAGE_OPERATORS, isQuestOperator, reachableStages, stageIndex } from "@/lib/quests";
import { startsByChapter } from "@/lib/chapters";

export type IssueLevel = "error" | "warning" | "info";

export interface ValidationIssue {
  id: string;
  level: IssueLevel;
  code: string;
  message: string;
  nodeId?: string;
  edgeId?: string;
  /** For character-library issues: the character to open in the library. */
  characterId?: string;
  /** For quest issues (v1.6): the quest to open in the Quests panel. */
  questId?: string;
}

/** Project-level content the rules need beyond the graph and variables. */
export interface CharacterContext {
  characters: ProjectCharacter[];
  settings: ProjectSettings;
  /** v1.6 */
  quests?: ProjectQuest[];
  chapters?: ProjectChapter[];
}

export function validateGraph(
  nodes: ForgeNode[],
  edges: DialogueEdge[],
  variables: ProjectVariable[] = [],
  library?: CharacterContext,
): ValidationIssue[] {
  if (nodes.length === 0) return [];

  const issues: ValidationIssue[] = [];
  let seq = 0;

  function push(issue: Omit<ValidationIssue, "id">) {
    issues.push({ id: `v${seq++}`, ...issue });
  }

  const varMap = new Map(variables.map((v) => [v.id, v]));
  const quests = library?.quests ?? [];
  const questMap = new Map(quests.map((q) => [q.id, q]));

  /* ── Build edge maps ── */
  const nodeIds = new Set(nodes.map((n) => n.id));
  const outDeg = new Map<string, number>();
  const inDeg = new Map<string, number>();

  for (const n of nodes) {
    outDeg.set(n.id, 0);
    inDeg.set(n.id, 0);
  }

  for (const e of edges) {
    if (nodeIds.has(e.source)) outDeg.set(e.source, (outDeg.get(e.source) ?? 0) + 1);
    if (nodeIds.has(e.target)) inDeg.set(e.target, (inDeg.get(e.target) ?? 0) + 1);
  }

  const startNodes = nodes.filter((n) => n.type === "start");

  /* ── Missing Start warning (only when graph has multiple nodes) ── */
  if (startNodes.length === 0 && nodes.length > 1) {
    push({
      level: "warning",
      code: "no_start_node",
      message: "No Start node found — add one to define an entry point",
    });
  }

  /* ── Per-node rules ── */
  for (const node of nodes) {
    const out = outDeg.get(node.id) ?? 0;
    const inc = inDeg.get(node.id) ?? 0;

    if (node.type !== "start" && out === 0 && inc === 0 && nodes.length > 1) {
      push({
        level: "error",
        code: "orphan_node",
        message: `Node "${getNodeLabel(node)}" has no connections`,
        nodeId: node.id,
      });
      continue;
    }

    /* ─── Start node rules ─── */
    if (node.type === "start") {
      const d = node.data as StartNodeData;

      if (inc > 0) {
        push({
          level: "error",
          code: "start_has_incoming",
          message: `Start node "${d.name || "Unnamed"}" must not have incoming edges`,
          nodeId: node.id,
        });
      }

      if (out === 0 && nodes.length > 1) {
        push({
          level: "warning",
          code: "empty_start_branch",
          message: `Start node "${d.name || "Unnamed"}" has no outgoing edges`,
          nodeId: node.id,
        });
      }

      continue;
    }

    /* ─── Character node rules ─── */
    if (node.type === "character") {
      const d = node.data as CharacterNodeData;
      if (!d.dialogue?.trim()) {
        push({
          level: "warning",
          code: "missing_dialogue",
          message: `"${d.name || "Unnamed"}" has no dialogue text`,
          nodeId: node.id,
        });
      }

      // Dialogue interpolation validation
      if (d.dialogue) {
        const interpIssues = validateInterpolation(d.dialogue, variables);
        for (const issue of interpIssues) {
          if (issue.reason === "unknown_variable") {
            push({
              level: "warning",
              code: "dialogue_unknown_variable",
              message: `Unknown variable "{${issue.token}}" in dialogue`,
              nodeId: node.id,
            });
          } else if (issue.reason === "invalid_path") {
            push({
              level: "warning",
              code: "dialogue_invalid_path",
              message: `Invalid path "{${issue.token}}" in dialogue`,
              nodeId: node.id,
            });
          }
        }
      }
    }

    /* ─── Action node rules ─── */
    if (node.type === "action") {
      const d = node.data as ActionNodeData;

      if (!d.label?.trim()) {
        push({
          level: "warning",
          code: "missing_label",
          message: "Action node has no label",
          nodeId: node.id,
        });
      }

      if (d.actionType !== "end" && out === 0 && nodes.length > 1) {
        push({
          level: "warning",
          code: "no_outgoing_edge",
          message: `Action "${d.label || "Unnamed"}" leads nowhere`,
          nodeId: node.id,
        });
      }

      /* A trigger's only job is to emit one named event. */
      if (d.actionType === "trigger" && !d.event?.trim()) {
        push({
          level: "warning",
          code: "trigger_missing_event",
          message: `Trigger "${d.label || "Unnamed"}" has no event name`,
          nodeId: node.id,
        });
      }

      /* setVariable-specific checks */
      if (d.actionType === "setVariable") {
        const quest = d.variableAction?.variableId ? questMap.get(d.variableAction.variableId) : undefined;
        if (!d.variableAction?.variableId) {
          push({
            level: "warning",
            code: "set_variable_missing",
            message: `Set Variable node "${d.label || "Unnamed"}" has no variable or quest selected`,
            nodeId: node.id,
          });
        } else if (quest) {
          const { operation, value } = d.variableAction;
          if (operation !== "set" && operation !== "advance") {
            push({
              level: "warning",
              code: "variable_type_mismatch",
              message: `"${d.label || "Unnamed"}" uses "${operation}" on quest "${quest.name}"; quests can only be set to a stage or advanced`,
              nodeId: node.id,
              questId: quest.id,
            });
          } else if (operation === "set" && typeof value === "string" && value !== "" && stageIndex(quest, value) < 0) {
            push({
              level: "error",
              code: "quest_stage_missing",
              message: `"${d.label || "Unnamed"}" sets quest "${quest.name}" to a stage that was deleted`,
              nodeId: node.id,
              questId: quest.id,
            });
          }
        } else if (
          !varMap.has(d.variableAction.variableId) &&
          (variables.length > 0 || quests.length > 0 || d.variableAction.variableId.startsWith("quest-"))
        ) {
          const wasQuest = d.variableAction.variableId.startsWith("quest-");
          push({
            level: "error",
            code: "set_variable_unknown",
            message: `Set Variable node "${d.label || "Unnamed"}" references a deleted ${wasQuest ? "quest" : "variable"}`,
            nodeId: node.id,
          });
        } else if (d.variableAction?.variableId && varMap.has(d.variableAction.variableId)) {
          const variable = varMap.get(d.variableAction.variableId)!;
          const op = d.variableAction.operation;
          const val = d.variableAction.value;
          if (op === "advance") {
            push({
              level: "warning",
              code: "variable_type_mismatch",
              message: `"${d.label || "Unnamed"}" uses "advance" on "${variable.name}", which only works on quests`,
              nodeId: node.id,
            });
          }
          // Type-mismatch: numeric operations on non-number variables
          if (
            variable.type !== "number" &&
            (op === "add" || op === "subtract" || op === "multiply" || op === "divide")
          ) {
            push({
              level: "warning",
              code: "variable_type_mismatch",
              message: `"${d.label || "Unnamed"}" uses "${op}" on "${variable.name}" which is not a number`,
              nodeId: node.id,
            });
          }
          // Toggle on non-boolean
          if (variable.type !== "boolean" && op === "toggle") {
            push({
              level: "warning",
              code: "variable_type_mismatch",
              message: `"${d.label || "Unnamed"}" uses "toggle" on "${variable.name}" which is not a boolean`,
              nodeId: node.id,
            });
          }
          // Set with wrong type
          if (op === "set" && val !== undefined) {
            if (variable.type === "number" && typeof val === "string" && isNaN(Number(val))) {
              push({
                level: "warning",
                code: "variable_type_mismatch",
                message: `"${d.label || "Unnamed"}" sets number "${variable.name}" to a non-numeric value`,
                nodeId: node.id,
              });
            }
          }
        }
      }
    }
  }

  /* ── Branch edge labels ── */
  const branchSources = new Set(
    nodes
      .filter(
        (n) => n.type === "action" && (n.data as ActionNodeData).actionType === "branch"
      )
      .map((n) => n.id)
  );

  /* ── Edge condition checks ── */
  for (const e of edges) {
    if (branchSources.has(e.source) && !e.data?.optionText?.trim()) {
      push({
        level: "info",
        code: "missing_edge_label",
        message: "Branch edge has no option text",
        edgeId: e.id,
        nodeId: e.source,
      });
    }

    if (e.data?.conditionGroup) {
      const condIssues = validateConditionGroup(e.data.conditionGroup, varMap, e.id, questMap);
      issues.push(...condIssues.map((ci) => ({ id: `v${seq++}`, ...ci })));
    }
  }

  /* ── Character library and voice-over ── */
  if (library) {
    for (const issue of validateCharacters(nodes, library)) push(issue);
  }

  /* ── Quests and chapters (v1.6) ── */
  for (const issue of validateQuests(nodes, quests)) push(issue);
  for (const issue of validateChapters(nodes, library?.chapters ?? [])) push(issue);

  /* ── Cycle detection (DFS) ── */
  if (hasCycle(nodes, edges)) {
    push({
      level: "info",
      code: "cycle_detected",
      message: "Graph contains a loop — some paths may repeat indefinitely",
    });
  }

  return issues;
}

const VALID_OPERATORS_BY_TYPE: Record<VariableType, ConditionOperator[]> = {
  number:  ["==", "!=", ">", ">=", "<", "<=", "between", "notBetween"],
  float:   ["==", "!=", ">", ">=", "<", "<=", "between", "notBetween"],
  boolean: ["isTrue", "isFalse"],
  string:  ["==", "!=", "contains", "notContains", "startsWith", "endsWith", "isEmpty", "isNotEmpty"],
  list:    ["listContains", "listNotContains", "listIsEmpty", "listIsNotEmpty", "lengthEquals", "lengthGreater", "lengthLess"],
  object:  ["hasProperty", "notHasProperty", "propertyEquals"],
};

function validateConditionGroup(
  group: ConditionGroup,
  varMap: Map<string, ProjectVariable>,
  edgeId: string,
  questMap: Map<string, ProjectQuest> = new Map(),
): Omit<ValidationIssue, "id">[] {
  const issues: Omit<ValidationIssue, "id">[] = [];

  for (const c of group.conditions) {
    if ("logic" in c) {
      issues.push(...validateConditionGroup(c, varMap, edgeId, questMap));
      continue;
    }

    const condition = c as Condition;
    if (!condition.variableId) {
      // Evaluates as false, so the choice stays locked for good.
      issues.push({
        level: "warning",
        code: "condition_no_variable",
        message: "Condition has no variable picked, so this choice is always locked",
        edgeId,
      });
      continue;
    }

    // Quest conditions (v1.6)
    const quest = questMap.get(condition.variableId);
    if (quest || isQuestOperator(condition.operator)) {
      if (!quest) {
        issues.push({
          level: "error",
          code: "condition_unknown_variable",
          message: "Condition checks a deleted quest",
          edgeId,
        });
      } else if (!isQuestOperator(condition.operator)) {
        issues.push({
          level: "warning",
          code: "condition_type_mismatch",
          message: `Condition on quest "${quest.name}" uses a variable operator`,
          edgeId,
          questId: quest.id,
        });
      } else if (QUEST_STAGE_OPERATORS.has(condition.operator) && stageIndex(quest, condition.value) < 0) {
        issues.push({
          level: condition.value === "" ? "warning" : "error",
          code: condition.value === "" ? "condition_quest_stage_unset" : "quest_stage_missing",
          message: condition.value === ""
            ? `Condition on quest "${quest.name}" has no stage picked`
            : `Condition on quest "${quest.name}" checks a stage that was deleted`,
          edgeId,
          questId: quest.id,
        });
      }
      continue;
    }

    if (varMap.size === 0) continue; // No variables defined yet — skip

    if (!varMap.has(condition.variableId)) {
      issues.push({
        level: "error",
        code: "condition_unknown_variable",
        message: "Condition references a deleted variable",
        edgeId,
      });
      continue;
    }

    const variable = varMap.get(condition.variableId)!;
    const op = condition.operator;

    // Full operator-type mismatch check using VALID_OPERATORS_BY_TYPE
    const validOps = VALID_OPERATORS_BY_TYPE[variable.type] ?? [];
    if (!validOps.includes(op)) {
      issues.push({
        level: "warning",
        code: "condition_type_mismatch",
        message: `Operator "${op}" is not valid for variable type "${variable.type}"`,
        edgeId,
      });
    }

    // between / notBetween missing value2
    if ((op === "between" || op === "notBetween") && condition.value2 == null) {
      issues.push({
        level: "warning",
        code: "condition_missing_value2",
        message: `Operator "${op}" requires a second value`,
        edgeId,
      });
    }

    // Value type mismatch for == / !=
    if ((op === "==" || op === "!=") && condition.value !== undefined) {
      if (variable.type === "number" && typeof condition.value === "string" && condition.value !== "" && isNaN(Number(condition.value))) {
        issues.push({
          level: "warning",
          code: "condition_type_mismatch",
          message: `Condition compares number "${variable.name}" to a non-numeric value`,
          edgeId,
        });
      }
    }
  }

  return issues;
}

/**
 * Quest rules (v1.6): every quest has stages and an ending, something starts
 * it, it can finish, and every stage can be reached.
 */
function validateQuests(nodes: ForgeNode[], quests: ProjectQuest[]): Omit<ValidationIssue, "id">[] {
  const issues: Omit<ValidationIssue, "id">[] = [];
  if (quests.length === 0) return issues;

  const setters = new Map<string, { nodeId: string; action: NonNullable<ActionNodeData["variableAction"]> }[]>();
  for (const n of nodes) {
    if (n.type !== "action") continue;
    const d = n.data as ActionNodeData;
    if (d.actionType !== "setVariable" || !d.variableAction?.variableId) continue;
    const list = setters.get(d.variableAction.variableId) ?? [];
    list.push({ nodeId: n.id, action: d.variableAction });
    setters.set(d.variableAction.variableId, list);
  }

  for (const quest of quests) {
    const name = quest.name.trim() || "Unnamed quest";
    if (quest.stages.length === 0) {
      issues.push({ level: "warning", code: "quest_no_stages", message: `Quest "${name}" has no stages`, questId: quest.id });
      continue;
    }

    const own = setters.get(quest.id) ?? [];
    if (own.length === 0) {
      issues.push({
        level: "info",
        code: "quest_never_started",
        message: `Nothing starts quest "${name}": no Set Variable node moves it`,
        questId: quest.id,
      });
    }

    const endings = quest.stages.filter((s) => s.outcome);
    if (endings.length === 0) {
      issues.push({
        level: "warning",
        code: "quest_no_ending",
        message: `Quest "${name}" has no ending: mark a stage as completing or failing it`,
        questId: quest.id,
      });
    }
    if (own.length === 0) continue;

    const reachable = reachableStages(quest, own.map((s) => s.action));
    if (endings.length > 0 && !endings.some((s) => reachable.has(s.id))) {
      issues.push({
        level: "warning",
        code: "quest_cannot_finish",
        message: `Quest "${name}" can't finish: no Set Variable node reaches an ending stage`,
        questId: quest.id,
        nodeId: own[0].nodeId,
      });
    }
    for (const stage of quest.stages) {
      if (reachable.has(stage.id)) continue;
      issues.push({
        level: "info",
        code: "quest_stage_unreachable",
        message: `Stage "${stage.name.trim() || "Unnamed stage"}" of quest "${name}" is never reached`,
        questId: quest.id,
      });
    }
  }
  return issues;
}

/** Chapter rules (v1.6): a chapter with no Start nodes is probably unfinished. */
function validateChapters(nodes: ForgeNode[], chapters: ProjectChapter[]): Omit<ValidationIssue, "id">[] {
  if (chapters.length === 0) return [];
  const groups = startsByChapter(nodes, chapters);
  return chapters
    .filter((c) => (groups.get(c.id) ?? []).length === 0)
    .map((c) => ({
      level: "info" as const,
      code: "chapter_empty",
      message: `Chapter "${c.name.trim() || "Untitled"}" has no Start nodes`,
    }));
}

/**
 * Character rules (v1.5): every line's speaker is in the library, library
 * names are unique, and voice-over line IDs are unique (and, when the project
 * asks for it, present on every line).
 */
function validateCharacters(
  nodes: ForgeNode[],
  { characters, settings }: CharacterContext,
): Omit<ValidationIssue, "id">[] {
  const issues: Omit<ValidationIssue, "id">[] = [];
  const byId = new Map(characters.map((c) => [c.id, c]));
  const lines = nodes.filter((n) => n.type === "character");
  const voIds = new Map<string, { label: string; nodeIds: string[] }>();

  for (const node of lines) {
    const d = node.data as CharacterNodeData;
    const name = d.name?.trim();

    if (d.characterId && !byId.has(d.characterId)) {
      issues.push({
        level: "error",
        code: "character_missing",
        message: name
          ? `"${name}" was deleted from the character library but still has lines`
          : "A line's character was deleted from the library",
        nodeId: node.id,
      });
    } else if (!d.characterId && name) {
      issues.push({
        level: "warning",
        code: "character_unlinked",
        message: `"${name}" isn't in the character library`,
        nodeId: node.id,
      });
    } else if (!d.characterId) {
      issues.push({
        level: "warning",
        code: "character_unassigned",
        message: "A line has no character",
        nodeId: node.id,
      });
    }

    const vo = d.voLineId?.trim();
    if (vo) {
      const key = vo.toUpperCase();
      const entry = voIds.get(key) ?? { label: vo, nodeIds: [] };
      entry.nodeIds.push(node.id);
      voIds.set(key, entry);
    } else if (settings.requireVoLineIds) {
      issues.push({
        level: "warning",
        code: "vo_line_missing",
        message: `Line by "${name || "Unnamed"}" has no VO line ID`,
        nodeId: node.id,
      });
    }
  }

  for (const { label, nodeIds } of voIds.values()) {
    if (nodeIds.length < 2) continue;
    for (const nodeId of nodeIds) {
      issues.push({
        level: "warning",
        code: "vo_line_duplicate",
        message: `VO line ID "${label}" is used by ${nodeIds.length} lines`,
        nodeId,
      });
    }
  }

  // One issue per extra character sharing a name, pointing at its first line.
  const seen = new Map<string, ProjectCharacter>();
  for (const c of characters) {
    const key = c.name.trim().toLowerCase();
    if (!key) continue;
    const first = seen.get(key);
    if (!first) { seen.set(key, c); continue; }
    const line = lines.find((n) => (n.data as CharacterNodeData).characterId === c.id);
    issues.push({
      level: "warning",
      code: "character_duplicate_name",
      message: `Two characters are named "${c.name.trim()}"`,
      characterId: c.id,
      nodeId: line?.id,
    });
  }

  return issues;
}

function getNodeLabel(node: ForgeNode): string {
  if (node.type === "character") return (node.data as CharacterNodeData).name || "Unnamed";
  if (node.type === "start") return (node.data as StartNodeData).name || "Start";
  return (node.data as ActionNodeData).label || "Action";
}

function hasCycle(nodes: ForgeNode[], edges: DialogueEdge[]): boolean {
  const adj = new Map<string, string[]>();
  for (const n of nodes) adj.set(n.id, []);
  for (const e of edges) adj.get(e.source)?.push(e.target);

  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = new Map<string, number>();
  for (const n of nodes) color.set(n.id, WHITE);

  function dfs(id: string): boolean {
    color.set(id, GRAY);
    for (const nb of adj.get(id) ?? []) {
      if (color.get(nb) === GRAY) return true;
      if (color.get(nb) === WHITE && dfs(nb)) return true;
    }
    color.set(id, BLACK);
    return false;
  }

  for (const n of nodes) {
    if (color.get(n.id) === WHITE && dfs(n.id)) return true;
  }
  return false;
}
