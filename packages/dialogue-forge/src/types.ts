/**
 * The `.forge.json` export format, as far as a runtime needs it.
 * Format 1.6.0 is documented at https://dialogueforge.org/how-to-use#json-format
 * and checked by https://dialogueforge.org/schema/forge-1.6.0.schema.json.
 */

/** A variable's or quest's value at runtime. Quests hold a stage id ("" before they start). */
export type Value = number | boolean | string | string[] | Record<string, unknown>;

export type VariableType = "number" | "float" | "boolean" | "string" | "list" | "object";

export interface ForgeVariable {
  id: string;
  name: string;
  type: VariableType;
  defaultValue: Value;
  description?: string;
}

export interface ForgeCharacter {
  id: string;
  name: string;
  color?: string;
  description?: string;
  portrait?: string;
  /** Keyed by the lower-cased, trimmed emotion name. */
  emotionPortraits?: Record<string, string>;
  tags?: string[];
  voiceActor?: string;
  voiceNotes?: string;
}

export type QuestOutcome = "success" | "failure";

export interface ForgeQuestStage {
  id: string;
  name: string;
  description?: string;
  outcome?: QuestOutcome;
}

export interface ForgeQuest {
  id: string;
  name: string;
  description?: string;
  stages: ForgeQuestStage[];
}

export interface ForgeChapter {
  id: string;
  name: string;
  description?: string;
}

export type ConditionOperator =
  | "==" | "!=" | ">" | ">=" | "<" | "<="
  | "between" | "notBetween"
  | "contains" | "notContains" | "startsWith" | "endsWith"
  | "isEmpty" | "isNotEmpty"
  | "isTrue" | "isFalse"
  | "listContains" | "listNotContains" | "listIsEmpty" | "listIsNotEmpty"
  | "lengthEquals" | "lengthGreater" | "lengthLess"
  | "hasProperty" | "notHasProperty" | "propertyEquals"
  | "questNotStarted" | "questActive" | "questSucceeded" | "questFailed"
  | "questAtStage" | "questReachedStage" | "questNotReachedStage";

export interface Condition {
  variableId: string;
  operator: ConditionOperator;
  value: string | number | boolean;
  value2?: number | string;
}

export interface ConditionGroup {
  logic: "AND" | "OR";
  conditions: (Condition | ConditionGroup)[];
}

export type VariableOperation = "set" | "add" | "subtract" | "multiply" | "divide" | "toggle" | "advance";

export interface VariableAction {
  variableId: string;
  operation: VariableOperation;
  value?: string | number | boolean;
}

export type TriggerMode = "immediate" | "beforeNext" | "afterNext";

export type ActionType = "trigger" | "branch" | "jump" | "end" | "custom" | "setVariable";

export interface StartNodeData {
  name?: string;
  chapterId?: string;
  [key: string]: unknown;
}

export interface CharacterNodeData {
  characterId?: string;
  name?: string;
  portrait?: string;
  dialogue?: string;
  emotion?: string;
  voLineId?: string;
  audioFile?: string;
  attributes?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface ActionNodeData {
  actionType: ActionType;
  label?: string;
  jumpTarget?: string;
  event?: string;
  params?: Record<string, string>;
  executionMode?: TriggerMode;
  variableAction?: VariableAction;
  attributes?: Record<string, unknown>;
  [key: string]: unknown;
}

export type ForgeNode =
  | { id: string; type: "start"; data: StartNodeData; position?: { x: number; y: number } }
  | { id: string; type: "character"; data: CharacterNodeData; position?: { x: number; y: number } }
  | { id: string; type: "action"; data: ActionNodeData; position?: { x: number; y: number } };

export interface ForgeEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  data?: {
    optionText?: string;
    conditionGroup?: ConditionGroup | null;
    conditions?: unknown;
    metadata?: Record<string, unknown>;
    [key: string]: unknown;
  };
}

/** A `.forge.json` file, parsed. */
export interface ForgeProject {
  version?: string;
  name?: string;
  exportedAt?: string;
  variables?: ForgeVariable[];
  characters?: ForgeCharacter[];
  quests?: ForgeQuest[];
  chapters?: ForgeChapter[];
  settings?: Record<string, unknown>;
  nodes: ForgeNode[];
  edges: ForgeEdge[];
}
