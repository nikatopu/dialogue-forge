"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, GitBranch, Network, Plus, StickyNote, Trash2, Zap } from "lucide-react";
import cn from "classnames";
import { CommitField } from "@/components/atoms/CommitField";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { createStage, describeQuestAction, describeQuestCondition, isQuestOperator, stageReferences } from "@/lib/quests";
import type { ActionNodeData, Condition, ConditionGroup, ForgeNode, DialogueEdge, ProjectQuest, QuestOutcome, QuestStage } from "@/types";
import style from "./QuestEditor.module.scss";

type QuestEditorProps = {
  quest: ProjectQuest;
  /** Nodes and choices that use the quest. */
  uses: number;
  /** Another quest already has this name. */
  duplicateName: boolean;
  /** Focus the name field (a quest that was just created). */
  autoFocusName?: boolean;
  onChange: (patch: Partial<Omit<ProjectQuest, "id">>) => void;
  onBack: () => void;
  onDelete: () => void;
};

type Ref = { kind: "set" | "check"; nodeId: string; title: string; detail: string };

function conditionsOf(group: ConditionGroup | null | undefined): Condition[] {
  if (!group) return [];
  return group.conditions.flatMap((c) => ("logic" in c ? conditionsOf(c) : [c]));
}

/** Where the quest is used, as plain data, so the store selector can compare it as a string. */
function questRefs(quest: ProjectQuest, nodes: ForgeNode[], edges: DialogueEdge[]): Ref[] {
  const refs: Ref[] = [];
  const labelOf = new Map(nodes.map((n) => [n.id, nodeLabel(n)]));
  for (const n of nodes) {
    if (n.type !== "action") continue;
    const d = n.data as ActionNodeData;
    if (d.actionType === "setVariable" && d.variableAction?.variableId === quest.id) {
      refs.push({ kind: "set", nodeId: n.id, title: d.label || "Set Variable", detail: describeQuestAction(quest, d.variableAction) });
    }
  }
  for (const e of edges) {
    for (const c of conditionsOf(e.data?.conditionGroup)) {
      if (c.variableId !== quest.id || !isQuestOperator(c.operator)) continue;
      const option = e.data?.optionText?.trim();
      refs.push({
        kind: "check",
        nodeId: e.source,
        title: option ? `“${option}”` : `Choice after ${labelOf.get(e.source) ?? "a node"}`,
        detail: describeQuestCondition(quest, c),
      });
    }
  }
  return refs;
}

function nodeLabel(n: ForgeNode): string {
  const d = n.data as { name?: string; label?: string };
  return d.name || d.label || n.type || "node";
}

const OUTCOMES: { value: "" | QuestOutcome; label: string }[] = [
  { value: "", label: "Step" },
  { value: "success", label: "Completes quest" },
  { value: "failure", label: "Fails quest" },
];

/** Edits one quest. Every field saves on its own, as one undo step. */
export function QuestEditor({
  quest, uses, duplicateName, autoFocusName, onChange, onBack, onDelete,
}: QuestEditorProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [newStageId, setNewStageId] = useState<string | null>(null);
  const [notesOpen, setNotesOpen] = useState<Set<string>>(new Set());
  const [stageConfirm, setStageConfirm] = useState<{ id: string; refs: number } | null>(null);
  const setFocusNodeId = useEditorStore((s) => s.setFocusNodeId);
  const setQuestMapId = useEditorStore((s) => s.setQuestMapId);

  const refsKey = useGraphStore((s) => JSON.stringify(questRefs(quest, s.nodes, s.edges)));
  const refs = useMemo(() => JSON.parse(refsKey) as Ref[], [refsKey]);

  const { stages } = quest;
  const setStages = (next: QuestStage[]) => onChange({ stages: next });
  const patchStage = (id: string, patch: Partial<QuestStage>) =>
    setStages(stages.map((s) => {
      if (s.id !== id) return s;
      const next = { ...s, ...patch };
      if (!next.outcome) delete next.outcome;
      return next;
    }));

  function addStage() {
    // New steps go before the endings at the bottom, so "Completed" stays last.
    let at = stages.length;
    while (at > 0 && stages[at - 1].outcome) at--;
    const stage = createStage("");
    setStages([...stages.slice(0, at), stage, ...stages.slice(at)]);
    setNewStageId(stage.id);
  }

  function moveStage(index: number, delta: -1 | 1) {
    const to = index + delta;
    if (to < 0 || to >= stages.length) return;
    const next = [...stages];
    [next[index], next[to]] = [next[to], next[index]];
    setStages(next);
  }

  function requestRemoveStage(id: string) {
    const { nodes, edges } = useGraphStore.getState();
    const count = stageReferences(quest.id, id, nodes, edges);
    if (count === 0) removeStage(id);
    else setStageConfirm({ id, refs: count });
  }

  function removeStage(id: string) {
    setStages(stages.filter((s) => s.id !== id));
    setStageConfirm(null);
  }

  function toggleNotes(id: string) {
    setNotesOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  const hasEnding = stages.some((s) => s.outcome);
  const setters = refs.filter((r) => r.kind === "set");
  const checks = refs.filter((r) => r.kind === "check");

  return (
    <div className={style.editor}>
      <div className={style.topRow}>
        <button type="button" className={style.back} onClick={onBack}>
          <ArrowLeft size={12} /> All quests
        </button>
        <button type="button" className={style.mapBtn} onClick={() => setQuestMapId(quest.id)}>
          <Network size={12} /> Quest map
        </button>
      </div>

      <Field label="Name">
        <CommitField
          value={quest.name}
          onCommit={(name) => onChange({ name: name.trim() })}
          placeholder="Quest name"
          autoFocus={autoFocusName}
          invalid={duplicateName || !quest.name}
          aria-label="Quest name"
        />
        {duplicateName && <p className={style.warn}>Another quest has this name.</p>}
      </Field>

      <Field label="Description">
        <CommitField
          multiline
          value={quest.description}
          onCommit={(description) => onChange({ description })}
          placeholder="What the player is trying to do, for your team and your engine."
        />
      </Field>

      <Field label="Stages">
        <p className={style.note}>
          In story order. &ldquo;Advance&rdquo; moves to the next stage; a stage that completes or fails the quest ends it.
        </p>
        {stages.length === 0 && <p className={style.warn}>Add a stage so Set Variable nodes can start this quest.</p>}
        <ol className={style.stages}>
          {stages.map((stage, i) => {
            const confirming = stageConfirm?.id === stage.id;
            const showNotes = notesOpen.has(stage.id) || !!stage.description;
            return (
              <li
                key={stage.id}
                className={cn(
                  style.stage,
                  stage.outcome === "success" && style.stageSuccess,
                  stage.outcome === "failure" && style.stageFailure,
                  confirming && style.stageDeleting,
                )}
              >
                <div className={style.stageTop}>
                  <span className={style.stageNum} aria-hidden>{i + 1}</span>
                  <CommitField
                    value={stage.name}
                    onCommit={(name) => patchStage(stage.id, { name: name.trim() })}
                    placeholder="Stage name"
                    autoFocus={newStageId === stage.id}
                    invalid={!stage.name}
                    aria-label={`Stage ${i + 1} name`}
                  />
                </div>
                <div className={style.stageBottom}>
                  <select
                    className={style.outcome}
                    value={stage.outcome ?? ""}
                    onChange={(e) => patchStage(stage.id, { outcome: (e.target.value || undefined) as QuestOutcome | undefined })}
                    aria-label={`Stage ${i + 1} outcome`}
                  >
                    {OUTCOMES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <div className={style.stageTools}>
                    <button
                      type="button"
                      className={cn(style.tool, showNotes && style.toolActive)}
                      onClick={() => toggleNotes(stage.id)}
                      disabled={!!stage.description}
                      aria-label={`Notes for stage ${i + 1}`}
                      aria-pressed={showNotes}
                      title="Notes"
                    >
                      <StickyNote size={11} />
                    </button>
                    <button type="button" className={style.tool} onClick={() => moveStage(i, -1)} disabled={i === 0} aria-label={`Move stage ${i + 1} up`}>
                      <ArrowUp size={11} />
                    </button>
                    <button type="button" className={style.tool} onClick={() => moveStage(i, 1)} disabled={i === stages.length - 1} aria-label={`Move stage ${i + 1} down`}>
                      <ArrowDown size={11} />
                    </button>
                    <button type="button" className={cn(style.tool, style.toolDanger)} onClick={() => requestRemoveStage(stage.id)} aria-label={`Delete stage ${i + 1}`}>
                      <Trash2 size={11} />
                    </button>
                  </div>
                </div>
                {showNotes && (
                  <CommitField
                    multiline
                    rows={2}
                    value={stage.description}
                    onCommit={(description) => patchStage(stage.id, { description })}
                    placeholder="Notes: what happens at this stage, journal text…"
                    aria-label={`Stage ${i + 1} notes`}
                  />
                )}
                {confirming && (
                  <div className={style.stageConfirm}>
                    <p className={style.confirmText}>
                      {stageConfirm.refs === 1 ? "1 node or choice points" : `${stageConfirm.refs} nodes and choices point`} at this stage and will show an error until you pick another.
                    </p>
                    <div className={style.confirmActions}>
                      <button type="button" className={style.cancelBtn} onClick={() => setStageConfirm(null)} autoFocus>Cancel</button>
                      <button type="button" className={style.deleteBtn} onClick={() => removeStage(stage.id)}>Delete stage</button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
        <button type="button" className={style.addStage} onClick={addStage}>
          <Plus size={12} /> Add stage
        </button>
        {stages.length > 0 && !hasEnding && (
          <p className={style.warn}>No stage ends this quest. Set one to &ldquo;Completes quest&rdquo; or &ldquo;Fails quest&rdquo;.</p>
        )}
      </Field>

      <Field label="Used in">
        {refs.length === 0 ? (
          <p className={style.note}>
            Nothing uses this quest yet. Add a Set Variable node and pick it to start the quest, or add a condition to a choice to check it.
          </p>
        ) : (
          <ul className={style.refs}>
            {[...setters, ...checks].map((r, i) => (
              <li key={`${r.kind}-${r.nodeId}-${i}`}>
                <button type="button" className={style.ref} onClick={() => setFocusNodeId(r.nodeId)} title="Show on canvas">
                  {r.kind === "set" ? <Zap size={11} className={style.refIcon} /> : <GitBranch size={11} className={style.refIcon} />}
                  <span className={style.refText}>
                    <span className={style.refTitle}>{r.title}</span>
                    <span className={style.refDetail}>{r.detail}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Field>

      <div className={style.footer}>
        {confirmDelete ? (
          <div className={style.confirm}>
            <p className={style.confirmText}>
              Delete <strong>{quest.name || "this quest"}</strong>?
              {uses > 0 && <> {uses === 1 ? "The node or choice that uses it shows" : `The ${uses} nodes and choices that use it show`} an error until you change {uses === 1 ? "it" : "them"}.</>}
            </p>
            <div className={style.confirmActions}>
              <button type="button" className={style.cancelBtn} onClick={() => setConfirmDelete(false)} autoFocus>Cancel</button>
              <button type="button" className={style.deleteBtn} onClick={onDelete}>Delete</button>
            </div>
          </div>
        ) : (
          <button type="button" className={style.deleteLink} onClick={() => setConfirmDelete(true)}>
            <Trash2 size={12} /> Delete quest
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={style.field}>
      <p className={style.label}>{label}</p>
      {children}
    </div>
  );
}
