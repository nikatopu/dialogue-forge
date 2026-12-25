import type {
  ActionNodeData,
  CharacterNodeData,
  ForgeCharacter,
  ForgeEdge,
  ForgeNode,
  ForgeProject,
  ForgeQuest,
  ForgeVariable,
  TriggerMode,
  Value,
} from "./types.ts";
import { evaluateGroup, type State } from "./conditions.ts";
import { interpolate } from "./interpolate.ts";
import { applyQuestAction, questStatus, type QuestStatus } from "./quests.ts";
import { asNumber, truthy } from "./values.ts";

/* ─── What the runner hands the game ──────────────────── */

export interface Choice {
  /** Position in the list; pass it to `choose`. */
  index: number;
  edgeId: string;
  /** The option text with `{variables}` filled in. "" when the edge has none: show "Continue" or similar. */
  text: string;
  /** False when the edge's conditions fail. Show it locked or hide it; it can't be chosen. */
  available: boolean;
  targetId: string;
  metadata: Record<string, unknown>;
}

export interface Line {
  nodeId: string;
  /** The speaker in the project's character library, or null for an unassigned line. */
  characterId: string | null;
  speaker: string;
  /** The dialogue with `{variables}` filled in. */
  text: string;
  emotion: string;
  /** The line's own portrait, else the character's portrait for this emotion, else its default. "" when none. */
  portrait: string;
  /** The character's accent colour, `#rrggbb`, or null. */
  color: string | null;
  voLineId: string;
  audioFile: string;
  attributes: Record<string, unknown>;
}

export type Step =
  | { kind: "line"; line: Line; choices: Choice[] }
  | { kind: "choices"; nodeId: string; choices: Choice[] }
  | { kind: "end"; nodeId: string | null };

export interface QuestState {
  id: string;
  name: string;
  /** Current stage id, "" before the quest starts. */
  stage: string;
  stageName: string;
  status: QuestStatus;
}

export type DialogueEvent =
  | { type: "line"; line: Line; choices: Choice[] }
  | { type: "choices"; nodeId: string; choices: Choice[] }
  | { type: "trigger"; nodeId: string; event: string; params: Record<string, string>; mode: TriggerMode }
  | { type: "variable"; id: string; name: string; value: Value; previous: Value }
  | { type: "quest"; quest: QuestState; previousStage: string }
  | { type: "action"; nodeId: string; label: string; attributes: Record<string, unknown> }
  | { type: "end"; nodeId: string | null };

export type DialogueListener = (event: DialogueEvent) => void;

/**
 * An export: parsed (a `ForgeProject`, or any object, such as a JSON import whose
 * inferred type is wider than `ForgeProject`), or its JSON text. Checked when loaded.
 */
export type ProjectInput = ForgeProject | object | string;

export interface EntryPoint {
  id: string;
  name: string;
  chapterId: string | null;
}

export interface RunnerOptions {
  /** Starting values by variable name (or id), applied over the defaults. */
  variables?: Record<string, Value>;
  /** Called for every event, in order. Same as `on(listener)`. */
  onEvent?: DialogueListener;
}

/** After this many nodes without a line, choice or end, the graph is looping on itself. */
export const MAX_STEPS = 1000;

export class DialogueError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DialogueError";
  }
}

interface PendingTrigger {
  nodeId: string;
  event: string;
  params: Record<string, string>;
  mode: TriggerMode;
}

/* ─── The runner ──────────────────────────────────────── */

/**
 * Plays a Dialogue Forge export: one line or choice at a time, with triggers,
 * variables and quests. Behaviour is defined by the runtime spec
 * (https://github.com/nikatopu/dialogue-forge/blob/main/runtime-spec/README.md)
 * and shared with the Godot and Unity runtimes.
 *
 * ```ts
 * const runner = new DialogueRunner(project, { onEvent: (e) => console.log(e) });
 * let step = runner.start();
 * while (step.kind !== "end") step = step.choices.length ? runner.choose(0) : runner.continue();
 * ```
 */
export class DialogueRunner {
  readonly project: ForgeProject;
  private readonly nodes = new Map<string, ForgeNode>();
  private readonly outgoing = new Map<string, ForgeEdge[]>();
  private readonly characters = new Map<string, ForgeCharacter>();
  private readonly variables: ForgeVariable[];
  private readonly quests: ForgeQuest[];
  private state: State = {};
  private listeners = new Set<DialogueListener>();
  private pending: PendingTrigger[] = [];
  private armed: PendingTrigger[] = [];
  private current: Step | null = null;
  /** The node the current step belongs to. */
  private currentNodeId: string | null = null;

  constructor(project: ProjectInput, options: RunnerOptions = {}) {
    const p = (typeof project === "string" ? JSON.parse(project) : project) as ForgeProject;
    if (!p || !Array.isArray(p.nodes) || !Array.isArray(p.edges)) {
      throw new DialogueError("Not a Dialogue Forge export: it needs `nodes` and `edges` arrays.");
    }
    this.project = p;
    for (const n of p.nodes) this.nodes.set(n.id, n);
    for (const e of p.edges) {
      const list = this.outgoing.get(e.source);
      if (list) list.push(e);
      else this.outgoing.set(e.source, [e]);
    }
    for (const c of p.characters ?? []) this.characters.set(c.id, c);
    this.variables = p.variables ?? [];
    this.quests = (p.quests ?? []).map((q) => ({ ...q, stages: q.stages ?? [] }));
    this.reset();
    if (options.variables) {
      for (const [key, value] of Object.entries(options.variables)) this.setVariable(key, value);
    }
    if (options.onEvent) this.listeners.add(options.onEvent);
  }

  /* ── Events ── */

  /** Listen to every event. Returns a function that stops listening. */
  on(listener: DialogueListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  off(listener: DialogueListener): void {
    this.listeners.delete(listener);
  }

  private emit(event: DialogueEvent) {
    for (const l of [...this.listeners]) l(event);
  }

  /* ── Entry points ── */

  /** Start nodes, in file order. */
  get entryPoints(): EntryPoint[] {
    return this.project.nodes
      .filter((n) => n.type === "start")
      .map((n) => ({ id: n.id, name: String(n.data.name ?? ""), chapterId: (n.data as { chapterId?: string }).chapterId ?? null }));
  }

  /** The node `start()` uses with no argument: the first Start node; with none, the first node nothing leads to. */
  defaultEntry(): string | null {
    const start = this.project.nodes.find((n) => n.type === "start");
    if (start) return start.id;
    const targets = new Set(this.project.edges.map((e) => e.target));
    const root = this.project.nodes.find((n) => !targets.has(n.id)) ?? this.project.nodes[0];
    return root?.id ?? null;
  }

  /* ── Playing ── */

  /** The step waiting for the player, or null before `start()`. */
  get step(): Step | null {
    return this.current;
  }

  get isRunning(): boolean {
    return this.current !== null && this.current.kind !== "end";
  }

  /**
   * Starts at a Start node, given by id or name; with none given, at `defaultEntry()`.
   * Variables keep their values: call `reset()` first for a fresh run.
   */
  start(entry?: string): Step {
    let id: string | null;
    if (entry === undefined) {
      id = this.defaultEntry();
    } else {
      const byId = this.nodes.get(entry);
      const byName = byId ? undefined : this.project.nodes.find((n) => n.type === "start" && n.data.name === entry);
      const found = byId ?? byName;
      if (!found) throw new DialogueError(`No node or Start node called "${entry}".`);
      id = found.id;
    }
    this.pending = [];
    this.armed = [];
    this.current = null;
    return this.run(id);
  }

  /** Moves past a line that has no choices. */
  continue(): Step {
    const step = this.current;
    if (!step || step.kind !== "line" || step.choices.length > 0) {
      throw new DialogueError(step?.kind === "end" ? "The dialogue has ended." : "This step needs a choice: call choose().");
    }
    const from = this.currentNodeId!;
    this.leaveLine();
    return this.run(this.autoExit(from)?.target ?? null);
  }

  /** Picks a choice by its index. */
  choose(index: number): Step {
    const step = this.current;
    if (!step || step.kind === "end" || step.choices.length === 0) {
      throw new DialogueError(step?.kind === "end" ? "The dialogue has ended." : "There is no choice to make: call continue().");
    }
    const choice = step.choices[index];
    if (!choice) throw new DialogueError(`No choice ${index}: there are ${step.choices.length}.`);
    if (!choice.available) throw new DialogueError(`Choice ${index} isn't available: its conditions fail.`);
    if (step.kind === "line") this.leaveLine();
    return this.run(choice.targetId);
  }

  /** Stops the dialogue without firing pending triggers. */
  stop(): void {
    this.pending = [];
    this.armed = [];
    this.current = null;
    this.currentNodeId = null;
  }

  /* ── Variables and quests ── */

  /** All variables to their defaults, all quests to not started. */
  reset(): void {
    const state: State = {};
    for (const v of this.variables) state[v.id] = clone(v.defaultValue);
    for (const q of this.quests) state[q.id] = "";
    this.state = state;
  }

  private findVariable(key: string): ForgeVariable | undefined {
    return this.variables.find((v) => v.name === key) ?? this.variables.find((v) => v.id === key);
  }

  private findQuest(key: string): ForgeQuest | undefined {
    return this.quests.find((q) => q.name === key) ?? this.quests.find((q) => q.id === key);
  }

  /** A variable's value by name (or id). Undefined when there's no such variable. */
  getVariable(key: string): Value | undefined {
    const v = this.findVariable(key);
    return v ? this.state[v.id] : undefined;
  }

  /**
   * Sets a variable by name (or id), or a quest's stage (by stage id, "" for not started).
   * Doesn't emit an event: the game made the change. Returns false if there's no such variable or quest.
   */
  setVariable(key: string, value: Value): boolean {
    const v = this.findVariable(key);
    if (v) {
      this.state[v.id] = value;
      return true;
    }
    const q = this.findQuest(key);
    if (q && typeof value === "string" && (value === "" || q.stages.some((s) => s.id === value))) {
      this.state[q.id] = value;
      return true;
    }
    return false;
  }

  /** Every variable by name. */
  getVariables(): Record<string, Value> {
    const out: Record<string, Value> = {};
    for (const v of this.variables) out[v.name] = this.state[v.id];
    return out;
  }

  /** A quest by name (or id). */
  getQuest(key: string): QuestState | undefined {
    const q = this.findQuest(key);
    return q ? this.questState(q) : undefined;
  }

  /** The raw state keyed by id: variables' values and quests' stage ids. Save it to restore later with `loadState`. */
  saveState(): State {
    return clone(this.state);
  }

  loadState(state: State): void {
    this.reset();
    for (const [id, value] of Object.entries(state)) if (id in this.state) this.state[id] = clone(value);
  }

  private questState(q: ForgeQuest): QuestState {
    const stage = typeof this.state[q.id] === "string" ? (this.state[q.id] as string) : "";
    return {
      id: q.id,
      name: q.name,
      stage,
      stageName: q.stages.find((s) => s.id === stage)?.name ?? "",
      status: questStatus(q, stage),
    };
  }

  /* ── Traversal (runtime spec §3) ── */

  private run(startId: string | null): Step {
    let id = startId;
    for (let steps = 0; ; steps++) {
      if (steps >= MAX_STEPS) {
        this.stop();
        throw new DialogueError(`Passed ${MAX_STEPS} nodes without a line or choice: the graph loops on itself near "${id}".`);
      }
      const node = id === null ? undefined : this.nodes.get(id);
      if (!node) return this.finish(null);

      if (node.type === "character") return this.presentLine(node.id, node.data);

      if (node.type === "action") {
        const d = node.data;
        switch (d.actionType) {
          case "end":
            return this.finish(node.id);
          case "trigger":
            this.trigger(node.id, d);
            break;
          case "setVariable":
            this.applyAction(d);
            break;
          case "custom":
            this.emit({ type: "action", nodeId: node.id, label: d.label ?? "", attributes: d.attributes ?? {} });
            break;
          case "jump":
            if (d.jumpTarget && this.nodes.has(d.jumpTarget)) {
              id = d.jumpTarget;
              continue;
            }
            break;
        }
      }

      if (this.isChoicePoint(node)) {
        const choices = this.choicesFrom(node.id);
        if (!choices.some((c) => c.available)) return this.finish(null);
        this.currentNodeId = node.id;
        this.current = { kind: "choices", nodeId: node.id, choices };
        this.emit({ type: "choices", nodeId: node.id, choices });
        return this.current;
      }
      id = this.autoExit(node.id)?.target ?? null;
    }
  }

  /** Branch nodes always ask the player; other nodes ask when any outgoing edge has option text. */
  private isChoicePoint(node: ForgeNode): boolean {
    const out = this.outgoing.get(node.id) ?? [];
    if (out.length === 0) return false;
    if (node.type === "action" && node.data.actionType === "branch") return true;
    return out.some((e) => (e.data?.optionText ?? "").trim() !== "");
  }

  private passes(edge: ForgeEdge): boolean {
    const group = edge.data?.conditionGroup;
    return !group || evaluateGroup(group, this.state, this.quests);
  }

  /** The first outgoing edge whose conditions pass, in file order. */
  private autoExit(nodeId: string): ForgeEdge | undefined {
    return (this.outgoing.get(nodeId) ?? []).find((e) => this.passes(e));
  }

  private choicesFrom(nodeId: string): Choice[] {
    const values = this.interpolationValues();
    return (this.outgoing.get(nodeId) ?? []).map((e, index) => ({
      index,
      edgeId: e.id,
      text: interpolate(e.data?.optionText ?? "", values),
      available: this.passes(e),
      targetId: e.target,
      metadata: e.data?.metadata ?? {},
    }));
  }

  private presentLine(nodeId: string, d: CharacterNodeData): Step {
    // Triggers waiting for "the next line": beforeNext fire now, afterNext once the player moves on.
    const waiting = this.pending;
    this.pending = [];
    for (const t of waiting) {
      if (t.mode === "beforeNext") this.fire(t);
      else this.armed.push(t);
    }

    const character = d.characterId ? this.characters.get(d.characterId) : undefined;
    const emotion = d.emotion ?? "";
    const line: Line = {
      nodeId,
      characterId: d.characterId ?? null,
      speaker: character?.name ?? d.name ?? "",
      text: interpolate(d.dialogue ?? "", this.interpolationValues()),
      emotion,
      portrait: resolvePortrait(character, d.portrait, emotion),
      color: character?.color ?? null,
      voLineId: d.voLineId ?? "",
      audioFile: d.audioFile ?? "",
      attributes: d.attributes ?? {},
    };

    // A line that leads straight to a Branch shows the Branch's options as its own choices.
    let choices: Choice[] = [];
    const node = this.nodes.get(nodeId)!;
    if (this.isChoicePoint(node)) {
      choices = this.choicesFrom(nodeId);
      if (!choices.some((c) => c.available)) choices = [];
    } else {
      const exit = this.autoExit(nodeId);
      const next = exit ? this.nodes.get(exit.target) : undefined;
      if (next && next.type === "action" && next.data.actionType === "branch") {
        const options = this.choicesFrom(next.id);
        if (options.some((c) => c.available)) choices = options;
      }
    }

    this.currentNodeId = nodeId;
    this.current = { kind: "line", line, choices };
    this.emit({ type: "line", line, choices });
    return this.current;
  }

  private leaveLine() {
    const armed = this.armed;
    this.armed = [];
    for (const t of armed) this.fire(t);
  }

  private trigger(nodeId: string, d: ActionNodeData) {
    const event = (d.event ?? "").trim() !== "" ? (d.event as string) : (d.label ?? "");
    const mode: TriggerMode = d.executionMode === "beforeNext" || d.executionMode === "afterNext" ? d.executionMode : "immediate";
    const t: PendingTrigger = { nodeId, event, params: { ...(d.params ?? {}) }, mode };
    if (mode === "immediate") this.fire(t);
    else this.pending.push(t);
  }

  private fire(t: PendingTrigger) {
    this.emit({ type: "trigger", nodeId: t.nodeId, event: t.event, params: t.params, mode: t.mode });
  }

  private finish(nodeId: string | null): Step {
    // Nothing more will play: triggers still waiting for a line fire now, in the order they were reached.
    const waiting = [...this.armed, ...this.pending];
    this.armed = [];
    this.pending = [];
    for (const t of waiting) this.fire(t);
    this.currentNodeId = nodeId;
    this.current = { kind: "end", nodeId };
    this.emit({ type: "end", nodeId });
    return this.current;
  }

  private applyAction(d: ActionNodeData) {
    const action = d.variableAction;
    if (!action || !action.variableId) return;
    const id = action.variableId;
    const previous = this.state[id];
    if (previous === undefined) return;

    const quest = this.quests.find((q) => q.id === id);
    if (quest) {
      const next = applyQuestAction(quest, action, previous);
      if (next === previous) return;
      this.state[id] = next;
      this.emit({ type: "quest", quest: this.questState(quest), previousStage: typeof previous === "string" ? previous : "" });
      return;
    }

    const next = applyOperation(action.operation, previous, action.value);
    if (next === previous || (Number.isNaN(next) && Number.isNaN(previous))) return;
    this.state[id] = next;
    const v = this.variables.find((x) => x.id === id)!;
    this.emit({ type: "variable", id, name: v.name, value: next, previous });
  }

  /** Values for `{name}` in text: variables by name. */
  private interpolationValues(): Record<string, unknown> {
    const out: Record<string, unknown> = {};
    for (const v of this.variables) out[v.name] = this.state[v.id] ?? v.defaultValue;
    return out;
  }
}

/** A Set Variable operation on a variable (runtime spec §5.4). */
export function applyOperation(op: string, current: Value, value: string | number | boolean | undefined): Value {
  switch (op) {
    case "set": return value !== undefined ? value : current;
    case "add": return asNumber(current) + asNumber(value ?? 0);
    case "subtract": return asNumber(current) - asNumber(value ?? 0);
    case "multiply": return asNumber(current) * asNumber(value ?? 1);
    case "divide": {
      const d = asNumber(value ?? 1);
      return d !== 0 ? asNumber(current) / d : current;
    }
    case "toggle": return !truthy(current);
    default: return current;
  }
}

/** The line's own portrait, else the character's for this emotion, else its default. */
export function resolvePortrait(character: ForgeCharacter | undefined, own: string | undefined, emotion: string): string {
  const override = (own ?? "").trim();
  if (override) return override;
  if (!character) return "";
  const byEmotion = character.emotionPortraits?.[emotion.trim().toLowerCase()];
  return byEmotion || character.portrait || "";
}

function clone<T>(v: T): T {
  if (Array.isArray(v)) return v.map(clone) as T;
  if (v && typeof v === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) out[k] = clone(x);
    return out as T;
  }
  return v;
}
