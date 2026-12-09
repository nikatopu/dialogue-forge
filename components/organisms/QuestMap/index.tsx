"use client";

import { useMemo } from "react";
import { AlertTriangle, CircleCheck, CircleX, GitBranch, Network, Zap } from "lucide-react";
import cn from "classnames";
import { useShallow } from "zustand/react/shallow";
import { ViewModal } from "@/components/atoms/ViewModal";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { buildQuestMap, type QuestMap as QuestMapData, type QuestMapRef } from "@/lib/questMap";
import style from "./QuestMap.module.scss";

/**
 * The quest map (v1.6): every stage of a quest, with the Set Variable nodes
 * that move the quest there and the choices that check it. Opened from the
 * quest editor; clicking a node or choice shows it on the canvas.
 */
export function QuestMap() {
  const { questMapId, setQuestMapId, setFocusNodeId } = useEditorStore(useShallow((s) => ({
    questMapId: s.questMapId,
    setQuestMapId: s.setQuestMapId,
    setFocusNodeId: s.setFocusNodeId,
  })));
  const quest = useGraphStore((s) => (questMapId ? s.quests.find((q) => q.id === questMapId) : undefined));
  // A string, so moving nodes on the canvas doesn't rebuild the map.
  const mapKey = useGraphStore((s) => (quest ? JSON.stringify(buildQuestMap(quest, s.nodes, s.edges)) : ""));
  const map = useMemo(() => (mapKey ? (JSON.parse(mapKey) as QuestMapData) : null), [mapKey]);

  const close = () => setQuestMapId(null);
  const show = (ref: QuestMapRef) => {
    setFocusNodeId(ref.nodeId);
    close();
  };

  return (
    <ViewModal
      open={!!quest && !!map}
      onClose={close}
      icon={Network}
      title={quest ? `${quest.name || "Unnamed quest"}: quest map` : "Quest map"}
      subtitle="Each stage, the nodes that move the quest there, and the choices that check it. Click one to show it on the canvas."
    >
      {quest && map && (
        <div className={style.map}>
          {map.fromAnyStage.length > 0 && (
            <div className={style.anyStage}>
              <p className={style.anyStageTitle}>
                <AlertTriangle size={13} /> Advance from any stage
              </p>
              <p className={style.anyStageText}>
                Nothing before {map.fromAnyStage.length === 1 ? "this Advance node" : "these Advance nodes"} says which stage the quest is at, so {map.fromAnyStage.length === 1 ? "it moves" : "they move"} it one stage on from wherever it is. Add a quest condition to the choice that leads there to tie {map.fromAnyStage.length === 1 ? "it" : "them"} to a stage.
              </p>
              <div className={style.chips}>
                {map.fromAnyStage.map((r, i) => <Chip key={`${r.nodeId}-${i}`} ref_={r} kind="move" onClick={() => show(r)} />)}
              </div>
            </div>
          )}

          {quest.stages.length === 0 ? (
            <p className={style.empty}>This quest has no stages yet. Add some in the Quests panel.</p>
          ) : (
            <div className={style.grid} role="list">
              <div className={cn(style.row, style.headRow)} aria-hidden>
                <span className={style.colHead}>Moved here by</span>
                <span className={cn(style.colHead, style.colHeadStage)}>Stage</span>
                <span className={style.colHead}>Checked by</span>
              </div>
              {map.rows.map((row, i) => {
                const stage = quest.stages.find((s) => s.id === row.stageId);
                const first = i === 0;
                const last = i === map.rows.length - 1;
                return (
                  <div key={row.stageId || "not-started"} className={style.row} role="listitem">
                    <div className={cn(style.side, style.sideLeft)}>
                      <span className={style.sideLabel}>Moved here by</span>
                      {row.movedBy.length > 0
                        ? row.movedBy.map((r, j) => <Chip key={`${r.nodeId}-${j}`} ref_={r} kind="move" onClick={() => show(r)} />)
                        : <span className={style.none}>{first ? "Every quest starts here" : "Nothing yet"}</span>}
                    </div>
                    <div className={cn(style.stageCell, first && style.stageFirst, last && style.stageLast)}>
                      <div className={cn(
                        style.stage,
                        !stage && style.stageNotStarted,
                        stage?.outcome === "success" && style.stageSuccess,
                        stage?.outcome === "failure" && style.stageFailure,
                      )}>
                        <span className={style.stageNum}>{stage ? i : "–"}</span>
                        <span className={style.stageText}>
                          <span className={style.stageName}>{stage ? stage.name || "Unnamed stage" : "Not started"}</span>
                          {stage?.outcome === "success" && <span className={style.outcome}><CircleCheck size={10} /> Completes the quest</span>}
                          {stage?.outcome === "failure" && <span className={style.outcome}><CircleX size={10} /> Fails the quest</span>}
                        </span>
                      </div>
                    </div>
                    <div className={cn(style.side, style.sideRight)}>
                      <span className={style.sideLabel}>Checked by</span>
                      {row.checkedBy.length > 0
                        ? row.checkedBy.map((r, j) => <Chip key={`${r.nodeId}-${j}`} ref_={r} kind="check" onClick={() => show(r)} />)
                        : <span className={style.none}>—</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {map.statusChecks.length > 0 && (
            <div className={style.status}>
              <p className={style.statusTitle}>Choices that check the quest&apos;s status</p>
              <div className={style.chips}>
                {map.statusChecks.map((r, i) => <Chip key={`${r.nodeId}-${i}`} ref_={r} kind="check" onClick={() => show(r)} />)}
              </div>
            </div>
          )}
        </div>
      )}
    </ViewModal>
  );
}

function Chip({ ref_, kind, onClick }: { ref_: QuestMapRef; kind: "move" | "check"; onClick: () => void }) {
  const Icon = kind === "move" ? Zap : GitBranch;
  return (
    <button type="button" className={cn(style.chip, kind === "check" && style.chipCheck)} onClick={onClick} title="Show on canvas">
      <Icon size={11} className={style.chipIcon} />
      <span className={style.chipText}>
        <span className={style.chipTitle}>{ref_.title}</span>
        <span className={style.chipDetail}>{ref_.detail}</span>
      </span>
    </button>
  );
}
