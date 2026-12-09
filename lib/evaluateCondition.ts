import type { Condition, ConditionGroup, ProjectQuest, RuntimeState } from "@/types";
import { evaluateQuestCondition, isQuestOperator } from "@/lib/quests";

/**
 * A value as a number for comparisons: numbers as they are, numeric strings
 * converted (a float set by a Set Variable node is stored as typed text),
 * anything else NaN, which fails every comparison.
 */
function toNumber(val: unknown): number {
  if (typeof val === "number") return val;
  if (typeof val === "string" && val.trim() !== "") return Number(val);
  return NaN;
}

/**
 * Evaluates a single Condition against the current runtime state.
 * Returns true if the condition passes, false otherwise. Quest conditions
 * (v1.6) need the project's quests, for stage order and outcomes.
 */
export function evaluateCondition(c: Condition, state: RuntimeState, quests: ProjectQuest[] = []): boolean {
  const val = state[c.variableId];

  if (isQuestOperator(c.operator)) {
    const quest = quests.find((q) => q.id === c.variableId);
    return quest ? evaluateQuestCondition(quest, c, val) : false;
  }

  // A deleted or unknown variable never satisfies a condition (validation flags it).
  if (val === undefined) return false;

  switch (c.operator) {
    // ── Equality / comparison (number, float, string) ───────────────────────
    case "==":
      return val == c.value; // loose equality to handle coerced types
    case "!=":
      return val != c.value;
    case ">":
      return toNumber(val) > Number(c.value);
    case ">=":
      return toNumber(val) >= Number(c.value);
    case "<":
      return toNumber(val) < Number(c.value);
    case "<=":
      return toNumber(val) <= Number(c.value);

    // ── Range (number, float) ───────────────────────────────────────────────
    case "between": {
      const n = toNumber(val);
      return n >= Number(c.value) && n <= Number(c.value2 ?? c.value);
    }
    case "notBetween": {
      const n = toNumber(val);
      return !Number.isNaN(n) && !(n >= Number(c.value) && n <= Number(c.value2 ?? c.value));
    }

    // ── String ─────────────────────────────────────────────────────────────
    case "contains":
      return String(val).includes(String(c.value));
    case "notContains":
      return !String(val).includes(String(c.value));
    case "startsWith":
      return String(val).startsWith(String(c.value));
    case "endsWith":
      return String(val).endsWith(String(c.value));
    case "isEmpty":
      return String(val).length === 0;
    case "isNotEmpty":
      return String(val).length > 0;

    // ── Boolean ────────────────────────────────────────────────────────────
    case "isTrue":
      return val === true || val === "true";
    case "isFalse":
      return val === false || val === "false";

    // ── List ───────────────────────────────────────────────────────────────
    case "listContains":
      return Array.isArray(val) && (val as string[]).includes(String(c.value));
    case "listNotContains":
      return Array.isArray(val) && !(val as string[]).includes(String(c.value));
    case "listIsEmpty":
      return Array.isArray(val) && val.length === 0;
    case "listIsNotEmpty":
      return Array.isArray(val) && val.length > 0;
    case "lengthEquals":
      return Array.isArray(val) && val.length === Number(c.value);
    case "lengthGreater":
      return Array.isArray(val) && val.length > Number(c.value);
    case "lengthLess":
      return Array.isArray(val) && val.length < Number(c.value);

    // ── Object ─────────────────────────────────────────────────────────────
    case "hasProperty":
      return typeof val === "object" && val !== null && String(c.value) in val;
    case "notHasProperty":
      return !(typeof val === "object" && val !== null && String(c.value) in val);
    case "propertyEquals":
      return (
        typeof val === "object" &&
        val !== null &&
        String((val as Record<string, unknown>)[String(c.value)]) ===
          String(c.value2 ?? "")
      );

    default:
      return false;
  }
}

/**
 * Evaluates a ConditionGroup (flat or nested) against the runtime state.
 * AND: all conditions must pass.
 * OR:  at least one condition must pass.
 */
export function evaluateConditionGroup(
  group: ConditionGroup,
  state: RuntimeState,
  quests: ProjectQuest[] = [],
): boolean {
  const results = group.conditions.map((item) => {
    if ("logic" in item) {
      // Nested group
      return evaluateConditionGroup(item as ConditionGroup, state, quests);
    }
    return evaluateCondition(item as Condition, state, quests);
  });

  return group.logic === "AND" ? results.every(Boolean) : results.some(Boolean);
}
