import { type Node, type Edge } from "@xyflow/react";

/* ─── Primitive enums ─────────────────────────────────── */

/** Colour palette. Each one ships in both `ThemeMode` variants. */
export type Theme = "default" | "ocean" | "forest" | "midnight" | "rose" | "cyber";

/** Light/dark axis, independent of the colour palette. */
export type ThemeMode = "dark" | "light";

export type ForgeNodeType = "character" | "action" | "start";

export type ActionType = "trigger" | "branch" | "jump" | "end" | "custom" | "setVariable";

/* ─── Variable system ─────────────────────────────────── */

export type VariableType = "number" | "float" | "boolean" | "string" | "list" | "object";

export interface ProjectVariable {
  id: string;
  name: string;
  type: VariableType;
  defaultValue: number | boolean | string | string[] | Record<string, unknown>;
  description?: string;
}

export type ConditionOperator =
  // number / float
  | "==" | "!=" | ">" | ">=" | "<" | "<="
  | "between" | "notBetween"
  // string
  | "contains" | "notContains" | "startsWith" | "endsWith"
  | "isEmpty" | "isNotEmpty"
  // boolean
  | "isTrue" | "isFalse"
  // list
  | "listContains" | "listNotContains" | "listIsEmpty" | "listIsNotEmpty"
  | "lengthEquals" | "lengthGreater" | "lengthLess"
  // object
  | "hasProperty" | "notHasProperty" | "propertyEquals"
  // quest (v1.6): `variableId` holds the quest's id, `value` a stage id where needed
  | "questNotStarted" | "questActive" | "questSucceeded" | "questFailed"
  | "questAtStage" | "questReachedStage" | "questNotReachedStage";

export interface Condition {
  variableId: string;
  operator: ConditionOperator;
  value: string | number | boolean;
  value2?: number; // upper bound for "between" / "notBetween"
}

export type RuntimeState = Record<string, number | boolean | string | string[] | Record<string, unknown>>;

export type ConditionLogic = "AND" | "OR";

export interface ConditionGroup {
  logic: ConditionLogic;
  conditions: (Condition | ConditionGroup)[];
}

/**
 * `advance` is for quests only: move to the next stage. A quest's `set` takes
 * a stage id as its value ("" puts the quest back to not started).
 */
export type VariableOperation = "set" | "add" | "subtract" | "multiply" | "divide" | "toggle" | "advance";

/**
 * What a Set Variable node does. `variableId` names a project variable or,
 * since v1.6, a quest (see `ProjectQuest`).
 */
export interface VariableAction {
  variableId: string;
  operation: VariableOperation;
  value?: string | number | boolean;
}

/**
 * When a trigger fires relative to the node it is attached to.
 * A trigger has exactly one job: emit `event` (plus `params`) at this moment.
 */
export type TriggerExecutionMode = "immediate" | "beforeNext" | "afterNext";

export type AttributeType =
  | "text"
  | "number"
  | "boolean"
  | "dropdown"
  | "color"
  | "list"
  | "object";

/* ─── Attribute schema ────────────────────────────────── */

export interface AttributeDefinition {
  id: string;
  name: string;
  type: AttributeType;
  /** Only for type === "dropdown" */
  options?: string[];
  defaultValue?: unknown;
}

/* ─── Character library (v1.5) ────────────────────────── */

/**
 * A member of the project's cast. Character nodes point at one of these by
 * `characterId`, so a name, colour or portrait is defined once and every line
 * follows it.
 *
 * Portrait values are image references, in one of three forms:
 *   - an `https://` URL (typed by the user, or a cloud upload's public URL);
 *   - `asset:<id>`, an image kept in this browser's IndexedDB (local projects);
 *   - a `data:image/…` URL, the self-contained form used inside exports.
 */
export interface ProjectCharacter {
  id: string;
  name: string;
  /** Accent colour, `#rrggbb`. Used for the portrait ring and initials. */
  color: string;
  description: string;
  /** Default portrait. Empty string when there is none. */
  portrait: string;
  /** Portrait per emotion, keyed by the lower-cased, trimmed emotion name. */
  emotionPortraits: Record<string, string>;
  tags: string[];
  /** Voice-over metadata. */
  voiceActor: string;
  voiceNotes: string;
}

/* ─── Quests and chapters (v1.6) ──────────────────────── */

/**
 * How a quest ends when it reaches a stage. A stage without an outcome is a
 * step along the way.
 */
export type QuestOutcome = "success" | "failure";

export interface QuestStage {
  id: string;
  name: string;
  description: string;
  /** Reaching this stage ends the quest. */
  outcome?: QuestOutcome;
}

/**
 * A quest: ordered stages, tracked like a variable. Its runtime value is the
 * id of the current stage, or "" before it starts. Set Variable nodes move it
 * (`set` to a stage, or `advance` to the next one); conditions read it.
 */
export interface ProjectQuest {
  id: string;
  name: string;
  description: string;
  /** In story order. */
  stages: QuestStage[];
}

/**
 * A chapter (or scene): a named group of Start nodes. Chapters are kept in
 * story order; a Start node joins one through `StartNodeData.chapterId`.
 */
export interface ProjectChapter {
  id: string;
  name: string;
  description: string;
}

/** Project-wide switches that aren't tied to one node. */
export interface ProjectSettings {
  /** Validation: flag character lines that have no VO line ID. Off by default. */
  requireVoLineIds?: boolean;
}

/* ─── Node data payloads ──────────────────────────────── */

export interface StartNodeData {
  name: string;
  /** The chapter this entry point belongs to (v1.6). Absent: no chapter. */
  chapterId?: string;
  [key: string]: unknown;
}

export interface CharacterNodeData {
  /** The speaking character in the project library. Absent on an unassigned line. */
  characterId?: string;
  /**
   * The speaker's name. Kept in step with the library entry (renaming a
   * character rewrites it), so exports stay readable by importers that
   * predate `characterId`.
   */
  name: string;
  /**
   * Per-line portrait override. Usually empty: the portrait comes from the
   * character, by emotion. See `resolvePortrait` in lib/characters.
   */
  portrait?: string;
  dialogue: string;
  emotion?: string;
  /** Voice-over line ID, e.g. `GUARD_014`. */
  voLineId?: string;
  /** Recorded audio for this line: a file name or path in the game project. */
  audioFile?: string;
  attributeSchema: AttributeDefinition[];
  attributes: Record<string, unknown>;
  [key: string]: unknown;
}

export interface ActionNodeData {
  actionType: ActionType;
  label: string;
  jumpTarget?: string;
  /** Trigger-specific — the custom event name emitted to the host runtime */
  event?: string;
  /** Trigger-specific — flat string payload passed alongside the event */
  params?: Record<string, string>;
  /** Trigger-specific — when the event fires */
  executionMode?: TriggerExecutionMode;
  /** setVariable-specific */
  variableAction?: VariableAction;
  attributeSchema: AttributeDefinition[];
  attributes: Record<string, unknown>;
  [key: string]: unknown;
}

/* ─── Typed React Flow nodes ──────────────────────────── */

export type CharacterFlowNode = Node<CharacterNodeData, "character">;
export type ActionFlowNode = Node<ActionNodeData, "action">;
export type StartFlowNode = Node<StartNodeData, "start">;
export type ForgeNode = CharacterFlowNode | ActionFlowNode | StartFlowNode;

export interface ForgeNodeDataBase {
  attributeSchema: AttributeDefinition[];
  attributes: Record<string, unknown>;
}

/* ─── Edge data ───────────────────────────────────────── */

export interface DialogueEdgeData extends Record<string, unknown> {
  optionText: string;
  conditions: Record<string, unknown>;
  conditionGroup?: ConditionGroup | null;
  metadata: Record<string, unknown>;
}

export type DialogueEdge = Edge<DialogueEdgeData>;

/* ─── Serialisable snapshot ───────────────────────────── */

export interface GraphSnapshot {
  version?: string;
  nodes: SerialNode[];
  edges: SerialEdge[];
  variables?: ProjectVariable[];
  characters?: ProjectCharacter[];
  quests?: ProjectQuest[];
  chapters?: ProjectChapter[];
  settings?: ProjectSettings;
  metadata?: Record<string, unknown>;
}

/**
 * Everything that makes up one project's content, as saved to the cloud,
 * exported, or loaded into the editor. Variables are optional because cloud
 * projects saved before v1.5 never stored them (see store/projectContent.ts).
 */
export interface ProjectContent {
  nodes: SerialNode[];
  edges: SerialEdge[];
  variables?: ProjectVariable[];
  characters: ProjectCharacter[];
  /** v1.6. Optional so content from before v1.6 (and templates) still fits. */
  quests?: ProjectQuest[];
  chapters?: ProjectChapter[];
  settings: ProjectSettings;
}

export interface SerialNode {
  id: string;
  type: ForgeNodeType;
  position: { x: number; y: number };
  data: CharacterNodeData | ActionNodeData | StartNodeData;
}

export interface SerialEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  data: DialogueEdgeData;
}

/* ─── Project / Cloud types ───────────────────────────── */

export type ProjectMode = "local" | "cloud";

export type AutosaveStatus = "idle" | "saving" | "saved" | "error" | "offline";

export interface CloudProject {
  id: string;
  userId: string;
  name: string;
  graph: {
    version?: string;
    nodes: SerialNode[];
    edges: SerialEdge[];
    /** Absent on projects saved before v1.5, which never stored their variables. */
    variables?: ProjectVariable[];
    characters?: ProjectCharacter[];
    quests?: ProjectQuest[];
    chapters?: ProjectChapter[];
    settings?: ProjectSettings;
    metadata?: Record<string, unknown>;
  };
  /** Node count for list views — always accurate, even when `graph` is a placeholder (see projectService.list). */
  nodeCount: number;
  previewImage: string | null;
  mode: ProjectMode;
  isTemplate: boolean;
  theme: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser {
  id: string;
  email: string | null;
  avatarUrl: string | null;
  fullName: string | null;
  provider: string | null;
}

/* ─── Template metadata (extended) ───────────────────── */

export type TemplateDifficulty = "beginner" | "intermediate" | "advanced";
