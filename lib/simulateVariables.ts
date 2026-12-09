import type {
  ProjectVariable,
  ProjectQuest,
  ConditionGroup,
  VariableAction,
} from "@/types";
import { evaluateConditionGroup as evaluateFullGroup } from "@/lib/evaluateCondition";
import { applyQuestAction } from "@/lib/quests";

/**
 * Runtime state for Preview: one entry per variable (its value) and, since
 * v1.6, one per quest (its current stage id, "" before it starts).
 */
export type VarState = Record<string, number | boolean | string | string[] | Record<string, unknown>>;

export function buildInitialState(variables: ProjectVariable[], quests: ProjectQuest[] = []): VarState {
  const state: VarState = {};
  for (const v of variables) {
    state[v.id] = v.defaultValue;
  }
  for (const q of quests) {
    state[q.id] = "";
  }
  return state;
}

/**
 * Whether a choice's conditions hold. Uses the same evaluator for every
 * operator the condition builder offers, quests included.
 */
export function evaluateConditionGroup(group: ConditionGroup, state: VarState, quests: ProjectQuest[] = []): boolean {
  return evaluateFullGroup(group, state, quests);
}

export function applyVariableAction(action: VariableAction, state: VarState, quests: ProjectQuest[] = []): VarState {
  const current = state[action.variableId];
  if (current === undefined) return state;

  const quest = quests.find((q) => q.id === action.variableId);
  if (quest) return { ...state, [quest.id]: applyQuestAction(quest, action, current) };

  let next: number | boolean | string;
  switch (action.operation) {
    case "set":
      next = action.value !== undefined ? action.value as number | boolean | string : current as number | boolean | string;
      break;
    case "add":
      next = Number(current) + Number(action.value ?? 0);
      break;
    case "subtract":
      next = Number(current) - Number(action.value ?? 0);
      break;
    case "multiply":
      next = Number(current) * Number(action.value ?? 1);
      break;
    case "divide": {
      const d = Number(action.value ?? 1);
      next = d !== 0 ? Number(current) / d : current as number;
      break;
    }
    case "toggle":
      next = !current;
      break;
    default:
      next = current as number | boolean | string;
  }

  return { ...state, [action.variableId]: next };
}

export interface StateChange {
  variableId: string;
  name: string;
  from: number | boolean | string | string[] | Record<string, unknown>;
  to: number | boolean | string | string[] | Record<string, unknown>;
}
