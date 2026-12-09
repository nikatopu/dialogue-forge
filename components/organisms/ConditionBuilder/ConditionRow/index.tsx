"use client";

import { X } from "lucide-react";
import cn from "classnames";
import type { Condition, ConditionOperator, ProjectQuest, ProjectVariable } from "@/types";
import { QUEST_OPERATORS, QUEST_STAGE_OPERATORS } from "@/lib/quests";
import { OPERATORS_BY_TYPE, OPERATOR_LABELS, NO_VALUE_OPERATORS, TWO_VALUE_OPERATORS } from "../conditionConfig";
import style from "./ConditionRow.module.scss";

type ConditionRowProps = {
  condition: Condition;
  variables: ProjectVariable[];
  /** Quests (v1.6) can be checked like variables: their stage and status. */
  quests: ProjectQuest[];
  onUpdate: (patch: Partial<Condition>) => void;
  onRemove: () => void;
};

export function ConditionRow({ condition: cond, variables, quests, onUpdate, onRemove }: ConditionRowProps) {
  const quest = quests.find((q) => q.id === cond.variableId);
  const variable = quest ? undefined : variables.find((v) => v.id === cond.variableId);
  const varType = variable?.type ?? "string";
  const availableOps = quest ? QUEST_OPERATORS : OPERATORS_BY_TYPE[varType];
  const isLengthOp = cond.operator === "lengthEquals" || cond.operator === "lengthGreater" || cond.operator === "lengthLess";
  const isNumericType = varType === "number" || varType === "float";

  let valueField: React.ReactNode = null;
  if (quest && QUEST_STAGE_OPERATORS.has(cond.operator)) {
    valueField = (
      <select
        value={String(cond.value)}
        onChange={(e) => onUpdate({ value: e.target.value })}
        className={cn(style.condSelect, style.condValInput)}
        aria-label="Stage"
      >
        <option value="">stage</option>
        {quest.stages.map((s, i) => (
          <option key={s.id} value={s.id}>{i + 1}. {s.name || "Unnamed stage"}</option>
        ))}
      </select>
    );
  } else if (quest || NO_VALUE_OPERATORS.has(cond.operator)) {
    valueField = null;
  } else if (TWO_VALUE_OPERATORS.has(cond.operator)) {
    valueField = (
      <>
        <input
          type="number"
          value={String(cond.value)}
          onChange={(e) => { const raw = e.target.value; onUpdate({ value: raw === "" ? "" : Number(raw) }); }}
          placeholder="from"
          className={cn(style.condInput, style.condValInput)}
          aria-label="Min value"
        />
        <input
          type="number"
          value={cond.value2 !== undefined ? String(cond.value2) : ""}
          onChange={(e) => { const raw = e.target.value; onUpdate({ value2: raw === "" ? undefined : Number(raw) }); }}
          placeholder="to"
          className={cn(style.condInput, style.condValInput)}
          aria-label="Max value"
        />
      </>
    );
  } else {
    valueField = (
      <input
        type={isNumericType || isLengthOp ? "number" : "text"}
        value={String(cond.value)}
        onChange={(e) => {
          const raw = e.target.value;
          const coerced = isNumericType && !isNaN(Number(raw)) && raw !== "" ? Number(raw) : raw;
          onUpdate({ value: coerced });
        }}
        placeholder={isNumericType ? "0" : "value"}
        className={cn(style.condInput, style.condValInput)}
        aria-label="Comparison value"
      />
    );
  }

  return (
    <div className={style.conditionRow}>
      <select
        value={cond.variableId}
        onChange={(e) => onUpdate({ variableId: e.target.value })}
        className={cn(style.condSelect, style.condVarSelect)}
        aria-label="Variable or quest"
      >
        <option value="">{quests.length > 0 ? "variable or quest" : "variable"}</option>
        {quests.length > 0 ? (
          <>
            {variables.length > 0 && (
              <optgroup label="Variables">
                {variables.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
              </optgroup>
            )}
            <optgroup label="Quests">
              {quests.map((q) => <option key={q.id} value={q.id}>{q.name || "Unnamed quest"}</option>)}
            </optgroup>
          </>
        ) : (
          variables.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)
        )}
      </select>

      <select
        value={cond.operator}
        onChange={(e) => onUpdate({ operator: e.target.value as ConditionOperator })}
        className={cn(style.condSelect, style.condOpSelect)}
        aria-label="Operator"
      >
        {availableOps.map((op) => <option key={op} value={op}>{OPERATOR_LABELS[op] ?? op}</option>)}
      </select>

      {valueField}

      <button type="button" onClick={onRemove} className={style.removeBtn} title="Remove condition">
        <X size={11} />
      </button>
    </div>
  );
}
