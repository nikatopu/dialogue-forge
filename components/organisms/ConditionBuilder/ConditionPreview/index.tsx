"use client";

import type { Condition, ConditionLogic, ProjectQuest, ProjectVariable } from "@/types";
import { describeQuestCondition, isQuestOperator } from "@/lib/quests";
import { OPERATOR_LABELS, NO_VALUE_OPERATORS, TWO_VALUE_OPERATORS } from "../conditionConfig";
import style from "./ConditionPreview.module.scss";

type ConditionPreviewProps = {
  conditions: Condition[];
  logic: ConditionLogic;
  variables: ProjectVariable[];
  quests?: ProjectQuest[];
};

export function ConditionPreview({ conditions, logic, variables, quests = [] }: ConditionPreviewProps) {
  return (
    <div className={style.preview}>
      {conditions.filter((c) => c.variableId).map((c, i) => {
        if (isQuestOperator(c.operator)) {
          const quest = quests.find((q) => q.id === c.variableId);
          return (
            <span key={i} className={style.previewLine}>
              {i > 0 && <span className={style.previewLogic}>{logic}</span>}
              <code className={style.previewCode}>
                {quest?.name || "Unknown quest"} {describeQuestCondition(quest, c)}
              </code>
            </span>
          );
        }
        const varName = variables.find((v) => v.id === c.variableId)?.name ?? c.variableId;
        const opLabel = OPERATOR_LABELS[c.operator] ?? c.operator;
        const valueStr = NO_VALUE_OPERATORS.has(c.operator)
          ? ""
          : TWO_VALUE_OPERATORS.has(c.operator)
            ? `${String(c.value)} – ${c.value2 !== undefined ? String(c.value2) : "?"}`
            : String(c.value);
        return (
          <span key={i} className={style.previewLine}>
            {i > 0 && <span className={style.previewLogic}>{logic}</span>}
            <code className={style.previewCode}>
              {varName} {opLabel}{valueStr ? ` ${valueStr}` : ""}
            </code>
          </span>
        );
      })}
    </div>
  );
}
