"use client";

import { useState } from "react";
import { SlidersHorizontal, Play } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { buildInitialState, type VarState } from "@/lib/simulateVariables";
import type { ProjectQuest, ProjectVariable } from "@/types";
import style from "./SetupPhase.module.scss";

type SetupPhaseProps = {
  variables: ProjectVariable[];
  quests?: ProjectQuest[];
  onStart: (state: VarState) => void;
  onSkip: () => void;
};

export function SetupPhase({ variables, quests = [], onStart, onSkip }: SetupPhaseProps) {
  const [values, setValues] = useState<VarState>(() => buildInitialState(variables, quests));

  function setValue(id: string, raw: string, type: ProjectVariable["type"]) {
    let coerced: number | boolean | string;
    if (type === "number") coerced = isNaN(Number(raw)) ? 0 : Number(raw);
    else if (type === "boolean") coerced = raw === "true";
    else coerced = raw;
    setValues((v) => ({ ...v, [id]: coerced }));
  }

  return (
    <div className={style.container}>
      <div className={style.hint}>
        <SlidersHorizontal size={14} className={style.hintIcon} />
        <p>
          Set the starting {variables.length > 0 && quests.length > 0 ? "values for your variables and the stage of each quest" : quests.length > 0 ? "stage of each quest" : "values for your variables"}.
          These simulate the game state when the dialogue begins.
        </p>
      </div>

      <div className={style.rows}>
        {variables.map((v) => (
          <div key={v.id} className={style.row}>
            <div className={style.rowLeft}>
              <p className={style.varName}>{v.name}</p>
              <span className={style.varType}>{v.type}</span>
            </div>
            {v.type === "boolean" ? (
              <select
                value={String(values[v.id] ?? v.defaultValue)}
                onChange={(e) => setValue(v.id, e.target.value, v.type)}
                className={style.select}
                aria-label={`Initial value for ${v.name}`}
              >
                <option value="true">true</option>
                <option value="false">false</option>
              </select>
            ) : (
              <input
                value={String(values[v.id] ?? v.defaultValue)}
                onChange={(e) => setValue(v.id, e.target.value, v.type)}
                className={style.input}
                placeholder={String(v.defaultValue)}
              />
            )}
          </div>
        ))}
        {quests.map((q) => (
          <div key={q.id} className={style.row}>
            <div className={style.rowLeft}>
              <p className={style.varName}>{q.name || "Unnamed quest"}</p>
              <span className={style.varType}>quest</span>
            </div>
            <select
              value={String(values[q.id] ?? "")}
              onChange={(e) => setValues((v) => ({ ...v, [q.id]: e.target.value }))}
              className={style.select}
              aria-label={`Starting stage for ${q.name || "quest"}`}
            >
              <option value="">Not started</option>
              {q.stages.map((s, i) => (
                <option key={s.id} value={s.id}>{i + 1}. {s.name || "Unnamed stage"}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className={style.actions}>
        <Button variant="outline" size="sm" onClick={onSkip} className={style.actionBtn}>
          Use Defaults
        </Button>
        <Button size="sm" onClick={() => onStart(values)} className={style.startBtn}>
          <Play size={12} className={style.playIcon} />
          Start Preview
        </Button>
      </div>
    </div>
  );
}
