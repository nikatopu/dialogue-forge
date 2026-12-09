import type {
  ActionNodeData, CharacterNodeData, ConditionGroup, ForgeNode, ProjectChapter, ProjectCharacter,
  ProjectQuest, ProjectVariable, StartNodeData,
} from "@/types";
import { describeQuestAction } from "@/lib/quests";
import type { TimelineStep } from "@/lib/timeline";
import { formatConditionGroup } from "@/components/organisms/PreviewModal/previewHelpers";
import { formatOpPreview } from "@/components/organisms/NodeInspector/nodeInspectorConfig";

/** What the Timeline needs to put a node into words. */
export interface TimelineContext {
  nodes: Map<string, ForgeNode>;
  characters: Map<string, ProjectCharacter>;
  variables: ProjectVariable[];
  quests: ProjectQuest[];
  chapters: ProjectChapter[];
}

export function speakerOf(node: ForgeNode, ctx: TimelineContext): { name: string; color?: string } {
  const d = node.data as CharacterNodeData;
  const c = d.characterId ? ctx.characters.get(d.characterId) : undefined;
  return { name: c?.name || d.name || "Unassigned", color: c?.color };
}

export function chapterLabel(node: ForgeNode, ctx: TimelineContext): string | null {
  const id = (node.data as StartNodeData).chapterId;
  const i = id ? ctx.chapters.findIndex((c) => c.id === id) : -1;
  return i < 0 ? null : `${i + 1}. ${ctx.chapters[i].name || "Untitled chapter"}`;
}

/** One line for an action node, e.g. "gold += 20", "Event: QuestStarted (questId: ring)". */
export function actionText(d: ActionNodeData, ctx: TimelineContext): string {
  switch (d.actionType) {
    case "setVariable": {
      const va = d.variableAction;
      if (!va?.variableId) return "Set Variable: nothing picked";
      const quest = ctx.quests.find((q) => q.id === va.variableId);
      if (quest) return `${quest.name || "Unnamed quest"} ${describeQuestAction(quest, va)}`;
      const v = ctx.variables.find((x) => x.id === va.variableId);
      return `${v?.name ?? "Unknown variable"} ${formatOpPreview(va.operation, va.value)}`;
    }
    case "trigger": {
      const params = Object.entries(d.params ?? {}).map(([k, v]) => `${k}: ${v}`).join(", ");
      return `Event: ${d.event || "no event name"}${params ? ` (${params})` : ""}`;
    }
    case "end":
      if (!d.label) return "End";
      return /^end\b/i.test(d.label) ? d.label : `End (${d.label})`;
    case "jump":
      return "Jump";
    case "branch":
      return d.label || "Choice";
    default:
      return d.label || d.actionType;
  }
}

/** A short name for a node, for "continues at …". */
export function nodeTitle(node: ForgeNode | undefined, ctx: TimelineContext): string {
  if (!node) return "a missing node";
  if (node.type === "start") return (node.data as StartNodeData).name || "Unnamed start";
  if (node.type === "character") {
    const text = (node.data as CharacterNodeData).dialogue?.trim() ?? "";
    const short = text.length > 40 ? `${text.slice(0, 40)}…` : text;
    return `${speakerOf(node, ctx).name}${short ? `: “${short}”` : ""}`;
  }
  return actionText(node.data as ActionNodeData, ctx);
}

export function conditionText(group: ConditionGroup | null, ctx: TimelineContext): string {
  return group ? formatConditionGroup(group, ctx.variables, ctx.quests) : "";
}

/** Counts for the toolbar: spoken lines and their words (for voice-over planning). */
export function lineStats(ids: string[], ctx: TimelineContext): { lines: number; words: number } {
  let lines = 0;
  let words = 0;
  for (const id of ids) {
    const n = ctx.nodes.get(id);
    if (n?.type !== "character") continue;
    lines++;
    const text = (n.data as CharacterNodeData).dialogue?.trim() ?? "";
    if (text) words += text.split(/\s+/).length;
  }
  return { lines, words };
}

/** The script as plain text, indented by choice, for pasting into a document or a recording sheet. */
export function timelineText(steps: TimelineStep[], ctx: TimelineContext): string {
  const out: string[] = [];
  const write = (list: TimelineStep[], indent: string) => {
    for (const s of list) {
      if (s.kind === "goto") { out.push(`${indent}-> continues at ${nodeTitle(ctx.nodes.get(s.nodeId), ctx)}`); continue; }
      if (s.kind === "say") {
        const cond = conditionText(s.condition, ctx);
        out.push(`${indent}> ${s.text ? `"${s.text}"` : "(continue)"}${cond ? `  [if ${cond}]` : ""}`);
        continue;
      }
      if (s.kind === "choices") {
        s.options.forEach((o, i) => {
          const cond = conditionText(o.condition, ctx);
          out.push(`${indent}  ${i + 1}. ${o.text ? `"${o.text}"` : "(no choice text)"}${cond ? `  [if ${cond}]` : ""}`);
          write(o.steps, `${indent}     `);
        });
        continue;
      }
      const node = ctx.nodes.get(s.nodeId);
      if (!node) continue;
      if (node.type === "start") {
        const chapter = chapterLabel(node, ctx);
        out.push(`${indent}== ${((node.data as StartNodeData).name || "Unnamed start").toUpperCase()}${chapter ? ` (${chapter})` : ""} ==`, "");
      } else if (node.type === "character") {
        const d = node.data as CharacterNodeData;
        const meta = [d.voLineId, d.audioFile].filter(Boolean).join(", ");
        out.push(`${indent}${speakerOf(node, ctx).name.toUpperCase()}${d.emotion ? ` (${d.emotion})` : ""}: ${d.dialogue ?? ""}${meta ? `  [${meta}]` : ""}`);
      } else {
        out.push(`${indent}[${actionText(node.data as ActionNodeData, ctx)}]`);
      }
    }
  };
  write(steps, "");
  return out.join("\n").trimEnd() + "\n";
}
