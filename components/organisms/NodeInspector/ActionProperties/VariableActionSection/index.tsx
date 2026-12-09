"use client";

import { ScrollText, SlidersHorizontal } from "lucide-react";
import { Separator } from "@/components/atoms/Separator";
import { useVariableStore } from "@/store/useVariableStore";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { describeQuestAction } from "@/lib/quests";
import type { ActionNodeData, VariableOperation } from "@/types";
import { OPERATIONS, formatOpPreview } from "../../nodeInspectorConfig";
import { InlineInput } from "../../InlineInput";
import fields from "../../fields.module.scss";
import style from "./VariableActionSection.module.scss";

type VariableActionSectionProps = {
  data: ActionNodeData;
  onUpdate: (p: Partial<ActionNodeData>) => void;
};

export function VariableActionSection({ data, onUpdate }: VariableActionSectionProps) {
  const variables = useVariableStore((s) => s.variables);
  const quests = useGraphStore((s) => s.quests);
  const openQuest = useEditorStore((s) => s.openQuest);
  const va = data.variableAction;

  function setField(patch: Partial<NonNullable<ActionNodeData["variableAction"]>>) {
    onUpdate({
      variableAction: {
        variableId: va?.variableId ?? "",
        operation: va?.operation ?? "set",
        value: va?.value,
        ...patch,
      },
    });
  }

  const selectedVar = variables.find((v) => v.id === va?.variableId);
  const selectedQuest = quests.find((q) => q.id === va?.variableId);
  const isToggle = va?.operation === "toggle";

  /** Picking a quest or a variable resets what the node does to that kind's default. */
  function pickTarget(id: string) {
    const quest = quests.find((q) => q.id === id);
    if (quest) setField({ variableId: id, operation: "advance", value: undefined });
    else if (selectedQuest) setField({ variableId: id, operation: "set", value: undefined });
    else setField({ variableId: id });
  }

  return (
    <>
      <Separator className={style.separator} />
      <div className={fields.field}>
        <div className={fields.sectionHeaderLeft}>
          <SlidersHorizontal size={12} className={style.icon} />
          <p className={fields.fieldLabel}>Variable Action</p>
        </div>
        {variables.length === 0 && quests.length === 0 ? (
          <p className={fields.emptyNote}>No variables or quests yet. Create some in the Variables or Quests panel.</p>
        ) : (
          <>
            <div className={fields.field}>
              <p className={fields.fieldLabel}>{quests.length > 0 ? "Variable or quest" : "Variable"}</p>
              <select value={va?.variableId ?? ""} onChange={(e) => pickTarget(e.target.value)} className={fields.select} aria-label="Variable or quest to change">
                <option value="">{quests.length > 0 ? "— select variable or quest —" : "— select variable —"}</option>
                {variables.length > 0 && (
                  <optgroup label="Variables">
                    {variables.map((v) => <option key={v.id} value={v.id}>{v.name} ({v.type})</option>)}
                  </optgroup>
                )}
                {quests.length > 0 && (
                  <optgroup label="Quests">
                    {quests.map((q) => <option key={q.id} value={q.id}>{q.name || "Unnamed quest"} (quest)</option>)}
                  </optgroup>
                )}
              </select>
            </div>
            {selectedQuest ? (
              <>
                <div className={fields.field}>
                  <p className={fields.fieldLabel}>Change</p>
                  <select
                    value={va?.operation === "set" ? "set" : "advance"}
                    onChange={(e) => setField({ operation: e.target.value as VariableOperation, value: e.target.value === "set" ? "" : undefined })}
                    className={fields.select}
                    aria-label="Quest change"
                  >
                    <option value="advance">Advance to the next stage</option>
                    <option value="set">Set the stage</option>
                  </select>
                </div>
                {va?.operation === "set" && (
                  <div className={fields.field}>
                    <p className={fields.fieldLabel}>Stage</p>
                    <select value={String(va.value ?? "")} onChange={(e) => setField({ value: e.target.value })} className={fields.select} aria-label="Quest stage">
                      <option value="">Not started</option>
                      {selectedQuest.stages.map((s, i) => (
                        <option key={s.id} value={s.id}>
                          {i + 1}. {s.name || "Unnamed stage"}{s.outcome === "success" ? " (completes)" : s.outcome === "failure" ? " (fails)" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <div className={style.varPreview}>
                  <span className={style.varPreviewText}>{selectedQuest.name || "Unnamed quest"} {describeQuestAction(selectedQuest, va ?? { variableId: selectedQuest.id, operation: "advance" })}</span>
                </div>
                <button type="button" className={style.questLink} onClick={() => openQuest(selectedQuest.id)}>
                  <ScrollText size={11} /> Edit quest stages
                </button>
              </>
            ) : (
            <>
            <div className={fields.field}>
              <p className={fields.fieldLabel}>Operation</p>
              <select value={va?.operation ?? "set"} onChange={(e) => setField({ operation: e.target.value as VariableOperation })} className={fields.select} aria-label="Operation">
                {OPERATIONS.map((op) => <option key={op.value} value={op.value}>{op.label}</option>)}
              </select>
            </div>
            {!isToggle && (
              <div className={fields.field}>
                <p className={fields.fieldLabel}>Value</p>
                {selectedVar?.type === "boolean" ? (
                  <select value={String(va?.value ?? "true")} onChange={(e) => setField({ value: e.target.value === "true" })} className={fields.select} aria-label="Boolean value">
                    <option value="true">true</option>
                    <option value="false">false</option>
                  </select>
                ) : (
                  <InlineInput
                    value={String(va?.value ?? "")}
                    placeholder={selectedVar?.type === "number" ? "0" : "value"}
                    onCommit={(v) => {
                      const coerced = selectedVar?.type === "number" ? (isNaN(Number(v)) ? v : Number(v)) : v;
                      setField({ value: coerced as string | number });
                    }}
                  />
                )}
              </div>
            )}
            {va?.variableId && va?.operation && (
              <div className={style.varPreview}>
                <span className={style.varPreviewText}>{selectedVar?.name ?? "?"} {formatOpPreview(va.operation, va.value)}</span>
              </div>
            )}
            </>
            )}
          </>
        )}
      </div>
    </>
  );
}
