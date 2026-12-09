"use client";

import { Zap, Flag, ChevronRight, RotateCcw, AlertTriangle, SlidersHorizontal, Mic } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import { CharacterAvatar } from "@/components/atoms/CharacterAvatar";
import { useGraphStore } from "@/store/useGraphStore";
import { usePortraitSrc } from "@/hooks/usePortraitSrc";
import { resolvePortrait } from "@/lib/characters/library";
import { interpolateText } from "@/lib/interpolation";
import type { VarState } from "@/lib/simulateVariables";
import type {
  ForgeNode, CharacterNodeData, ActionNodeData, StartNodeData,
  ProjectVariable, ProjectQuest, RuntimeState,
} from "@/types";
import { describeQuestAction } from "@/lib/quests";
import { TRIGGER_ACCENT, EXECUTION_LABELS, formatOpSymbol, formatQuestValue } from "../previewHelpers";
import { ChoiceList, type ChoiceListProps } from "./ChoiceList";
import style from "./DialogueView.module.scss";

type DialogueViewProps = {
  currentNode: ForgeNode | null;
  ended: boolean;
  varState: VarState;
  variables: ProjectVariable[];
  quests?: ProjectQuest[];
  onRestart: () => void;
  onClose: () => void;
} & ChoiceListProps;

export function DialogueView({
  currentNode, ended, varState, variables, quests = [], onRestart, onClose,
  choices, lockedEdgeIds, lockedEdgeReasons, onChoice,
}: DialogueViewProps) {
  const choiceProps: ChoiceListProps = { choices, lockedEdgeIds, lockedEdgeReasons, onChoice };

  if (!currentNode) return <NoStartNode />;
  if (ended) return <EndedState onRestart={onRestart} onClose={onClose} />;

  if (currentNode.type === "start") {
    return <StartStep data={currentNode.data as StartNodeData} choiceProps={choiceProps} />;
  }
  if (currentNode.type === "character") {
    return <CharacterStep data={currentNode.data as CharacterNodeData} varState={varState} variables={variables} choiceProps={choiceProps} />;
  }
  return <ActionStep data={currentNode.data as ActionNodeData} varState={varState} variables={variables} quests={quests} choiceProps={choiceProps} />;
}

function StartStep({ data, choiceProps }: { data: StartNodeData; choiceProps: ChoiceListProps }) {
  return (
    <div className={style.stack}>
      <div className={style.startStep}>
        <Flag size={16} className={style.startFlag} />
        <div><p className={style.startStepLabel}>Entry Point</p><p className={style.startStepName}>{data.name || "Unnamed"}</p></div>
      </div>
      <ChoiceList {...choiceProps} />
    </div>
  );
}

function CharacterStep({ data, varState, variables, choiceProps }: {
  data: CharacterNodeData; varState: VarState; variables: ProjectVariable[]; choiceProps: ChoiceListProps;
}) {
  const runtimeState: RuntimeState = Object.fromEntries(variables.map((v) => [v.name, varState[v.id] ?? v.defaultValue]));
  const displayDialogue = data.dialogue ? interpolateText(data.dialogue, runtimeState) : "";
  const character = useGraphStore((s) => (data.characterId ? s.characters.find((c) => c.id === data.characterId) : undefined));
  const portrait = usePortraitSrc(resolvePortrait(character, data));
  const name = character?.name ?? data.name;
  return (
    <div className={style.stack}>
      <div className={style.characterHeader}>
        <CharacterAvatar name={name} color={character?.color} src={portrait} size="lg" />
        <div>
          <p className={style.characterName} style={character ? { color: character.color } : undefined}>
            {name || <span className={style.charUnnamed}>Unnamed</span>}
          </p>
          <div className={style.characterMeta}>
            {data.emotion && <span className={style.characterEmotion}>{data.emotion}</span>}
            {data.voLineId && <span className={style.voLine}><Mic size={9} />{data.voLineId}</span>}
          </div>
        </div>
      </div>
      <div className={style.dialogueBubble}>
        {displayDialogue ? <p className={style.dialogueText}>{displayDialogue}</p> : <p className={style.dialogueEmpty}>No dialogue set.</p>}
      </div>
      <ChoiceList {...choiceProps} />
    </div>
  );
}

function ActionStep({ data, varState, variables, quests, choiceProps }: {
  data: ActionNodeData; varState: VarState; variables: ProjectVariable[]; quests: ProjectQuest[]; choiceProps: ChoiceListProps;
}) {
  if (data.actionType === "trigger") return <TriggerStep data={data} choiceProps={choiceProps} />;
  if (data.actionType === "setVariable") return <SetVariableStep data={data} varState={varState} variables={variables} quests={quests} choiceProps={choiceProps} />;
  return (
    <div className={style.stack}>
      <div className={style.actionStep}>
        <Zap size={16} className={style.actionZap} />
        <div><p className={style.actionLabel}>{data.actionType}</p><p className={style.actionName}>{data.label || "Action"}</p></div>
      </div>
      <ChoiceList {...choiceProps} />
    </div>
  );
}

function SetVariableStep({ data, varState, variables, quests, choiceProps }: {
  data: ActionNodeData; varState: VarState; variables: ProjectVariable[]; quests: ProjectQuest[]; choiceProps: ChoiceListProps;
}) {
  const va = data.variableAction;
  const varDef = va ? variables.find((v) => v.id === va.variableId) : null;
  const quest = va ? quests.find((q) => q.id === va.variableId) : undefined;
  const currentVal = va && varDef ? varState[va.variableId] : null;
  return (
    <div className={style.stack}>
      <div className={style.setVarCard}>
        <SlidersHorizontal size={15} className={style.setVarIcon} />
        <div>
          <p className={style.setVarLabel}>Set Variable</p>
          <p className={style.setVarName}>{data.label || "Set Variable"}</p>
          {quest && va && (
            <p className={style.setVarExpr}>
              <code>{quest.name || "Unnamed quest"} {describeQuestAction(quest, va)}</code>
              <span className={style.setVarCurrent}> (now: {formatQuestValue(quest, varState[quest.id])})</span>
            </p>
          )}
          {varDef && va && (
            <p className={style.setVarExpr}>
              <code>{varDef.name} {formatOpSymbol(va.operation)} {va.operation === "toggle" ? "!current" : String(va.value ?? "")}</code>
              {currentVal !== null && <span className={style.setVarCurrent}> (currently: {String(currentVal)})</span>}
            </p>
          )}
        </div>
      </div>
      <ChoiceList {...choiceProps} />
    </div>
  );
}

function TriggerStep({ data, choiceProps }: { data: ActionNodeData; choiceProps: ChoiceListProps }) {
  const cfg = TRIGGER_ACCENT;
  const eventName = data.event?.trim() || data.label?.trim() || "Unnamed event";
  const params = data.params ?? {};
  const hasParams = Object.keys(params).length > 0;
  return (
    <div className={style.stack}>
      <div className={style.triggerCard} style={{ backgroundColor: cfg.bg, borderColor: cfg.border }}>
        <div className={style.triggerHeader}>
          <Zap size={16} style={{ color: cfg.color, flexShrink: 0 }} />
          <div className={style.triggerMeta}>
            <div className={style.triggerLabels}>
              <p className={style.triggerTypeLabel}>TRIGGER</p>
              {data.label?.trim() && data.event?.trim() && (
                <Badge variant="outline" className={style.triggerBadge} style={{ color: cfg.color, borderColor: cfg.border }}>{data.label}</Badge>
              )}
            </div>
            <p className={style.triggerName}>{eventName}</p>
          </div>
          <span className={style.execLabel} style={{ color: cfg.color }}>{EXECUTION_LABELS[data.executionMode ?? "immediate"]}</span>
        </div>
        {hasParams && (
          <div className={style.triggerParams}>
            {Object.entries(params).map(([k, v]) => (
              <span key={k} className={style.paramChip}>{k}=<span className={style.paramValue}>{v}</span></span>
            ))}
          </div>
        )}
      </div>
      <ChoiceList {...choiceProps} />
    </div>
  );
}

function EndedState({ onRestart, onClose }: { onRestart: () => void; onClose: () => void }) {
  return (
    <div className={style.endState}>
      <div className={style.endIcon}><ChevronRight size={24} className={style.endGlyph} /></div>
      <div><p className={style.endTitle}>Dialogue ended</p><p className={style.endSub}>The conversation reached an end node.</p></div>
      <div className={style.endActions}>
        <Button variant="outline" size="sm" onClick={onRestart} className={style.restartBtn}><RotateCcw size={12} />Restart</Button>
        <Button size="sm" onClick={onClose}>Close</Button>
      </div>
    </div>
  );
}

function NoStartNode() {
  return (
    <div className={style.noStart}>
      <AlertTriangle size={32} className={style.noStartIcon} />
      <span className={style.noStartText}>Could not find a starting node.</span>
    </div>
  );
}
