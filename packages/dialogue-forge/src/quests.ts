import type { ForgeQuest, VariableAction } from "./types.ts";

/**
 * A quest's value is the id of its current stage, or "" before it starts.
 * Reaching a stage with an outcome ends the quest (runtime spec §7).
 */
export type QuestStatus = "notStarted" | "active" | "succeeded" | "failed";

export function stageIndex(quest: ForgeQuest, stageId: unknown): number {
  if (typeof stageId !== "string" || stageId === "") return -1;
  return quest.stages.findIndex((s) => s.id === stageId);
}

export function questStatus(quest: ForgeQuest, value: unknown): QuestStatus {
  const i = stageIndex(quest, value);
  if (i < 0) return "notStarted";
  const outcome = quest.stages[i].outcome;
  if (outcome === "success") return "succeeded";
  if (outcome === "failure") return "failed";
  return "active";
}

/** `advance`: to the first stage, then each next one, never past an ending or the last stage. */
export function advanceStage(quest: ForgeQuest, value: unknown): string {
  const current = typeof value === "string" ? value : "";
  const i = stageIndex(quest, current);
  if (i < 0) return quest.stages[0]?.id ?? "";
  if (quest.stages[i].outcome) return current;
  return quest.stages[i + 1]?.id ?? current;
}

/** A Set Variable node's effect on a quest. `set` to an unknown stage changes nothing. */
export function applyQuestAction(quest: ForgeQuest, action: VariableAction, value: unknown): string {
  const current = typeof value === "string" ? value : "";
  if (action.operation === "advance") return advanceStage(quest, current);
  if (action.operation === "set") {
    const target = typeof action.value === "string" ? action.value : "";
    return target === "" || stageIndex(quest, target) >= 0 ? target : current;
  }
  return current;
}
