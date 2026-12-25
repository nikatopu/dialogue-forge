import type { Condition, ConditionGroup, ForgeQuest, Value } from "./types.ts";
import { asNumber, looseEquals, toNumber, toText } from "./values.ts";
import { questStatus, stageIndex } from "./quests.ts";

/** Runtime state, keyed by variable or quest id. */
export type State = Record<string, Value>;

const QUEST_OPERATORS = new Set([
  "questNotStarted", "questActive", "questSucceeded", "questFailed",
  "questAtStage", "questReachedStage", "questNotReachedStage",
]);

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** One condition (runtime spec §5). Unknown variables and unknown operators are false. */
export function evaluateCondition(c: Condition, state: State, quests: ForgeQuest[] = []): boolean {
  const val: unknown = state[c.variableId];

  if (QUEST_OPERATORS.has(c.operator)) {
    const quest = quests.find((q) => q.id === c.variableId);
    if (!quest) return false;
    const status = questStatus(quest, val);
    switch (c.operator) {
      case "questNotStarted": return status === "notStarted";
      case "questActive": return status === "active";
      case "questSucceeded": return status === "succeeded";
      case "questFailed": return status === "failed";
      case "questAtStage": return typeof c.value === "string" && c.value !== "" && val === c.value;
      default: {
        const target = stageIndex(quest, c.value);
        if (target < 0) return false;
        const reached = stageIndex(quest, val) >= target;
        return c.operator === "questReachedStage" ? reached : !reached;
      }
    }
  }

  if (val === undefined) return false;

  switch (c.operator) {
    case "==": return looseEquals(val, c.value);
    case "!=": return !looseEquals(val, c.value);
    case ">": return toNumber(val) > asNumber(c.value);
    case ">=": return toNumber(val) >= asNumber(c.value);
    case "<": return toNumber(val) < asNumber(c.value);
    case "<=": return toNumber(val) <= asNumber(c.value);
    case "between": {
      const n = toNumber(val);
      return n >= asNumber(c.value) && n <= asNumber(c.value2 ?? c.value);
    }
    case "notBetween": {
      const n = toNumber(val);
      return !Number.isNaN(n) && !(n >= asNumber(c.value) && n <= asNumber(c.value2 ?? c.value));
    }
    case "contains": return toText(val).includes(toText(c.value));
    case "notContains": return !toText(val).includes(toText(c.value));
    case "startsWith": return toText(val).startsWith(toText(c.value));
    case "endsWith": return toText(val).endsWith(toText(c.value));
    case "isEmpty": return toText(val).length === 0;
    case "isNotEmpty": return toText(val).length > 0;
    case "isTrue": return val === true || val === "true";
    case "isFalse": return val === false || val === "false";
    case "listContains": return Array.isArray(val) && val.includes(toText(c.value));
    case "listNotContains": return Array.isArray(val) && !val.includes(toText(c.value));
    case "listIsEmpty": return Array.isArray(val) && val.length === 0;
    case "listIsNotEmpty": return Array.isArray(val) && val.length > 0;
    case "lengthEquals": return Array.isArray(val) && val.length === asNumber(c.value);
    case "lengthGreater": return Array.isArray(val) && val.length > asNumber(c.value);
    case "lengthLess": return Array.isArray(val) && val.length < asNumber(c.value);
    case "hasProperty": return isObject(val) && Object.prototype.hasOwnProperty.call(val, toText(c.value));
    case "notHasProperty": return !(isObject(val) && Object.prototype.hasOwnProperty.call(val, toText(c.value)));
    case "propertyEquals": {
      if (!isObject(val)) return false;
      const key = toText(c.value);
      if (!Object.prototype.hasOwnProperty.call(val, key)) return false;
      return toText(val[key]) === toText(c.value2 ?? "");
    }
    default: return false;
  }
}

/** A group: AND needs every item, OR needs one. An empty AND group passes; an empty OR group doesn't. */
export function evaluateGroup(group: ConditionGroup, state: State, quests: ForgeQuest[] = []): boolean {
  const items = Array.isArray(group.conditions) ? group.conditions : [];
  const test = (item: Condition | ConditionGroup) =>
    "logic" in item ? evaluateGroup(item, state, quests) : evaluateCondition(item, state, quests);
  return group.logic === "AND" ? items.every(test) : items.some(test);
}
