import { useState, useCallback, useEffect } from "react";
import { useGraphStore } from "@/store/useGraphStore";
import { useVariableStore } from "@/store/useVariableStore";
import {
  buildInitialState,
  evaluateConditionGroup,
  applyVariableAction,
} from "@/lib/simulateVariables";
import type { StateChange, VarState } from "@/lib/simulateVariables";
import type { ActionNodeData, DialogueEdge } from "@/types";
import {
  findStartNodes, findFallbackRoot, formatConditionGroup, formatQuestValue,
  type Phase, type PreviewHistory,
} from "./previewHelpers";
import { useShallow } from "zustand/react/shallow";

export function usePreviewSession(open: boolean, onClose: () => void) {
  const {
    nodes,
    edges,
    quests,
  } = useGraphStore(
    useShallow((s) => ({
      nodes: s.nodes,
      edges: s.edges,
      quests: s.quests,
    })),
  );
  const variables = useVariableStore((s) => s.variables);
  const startNodes = findStartNodes(nodes);
  /** Variables or quests to set up before playing and to show in the state panel. */
  const hasState = variables.length > 0 || quests.length > 0;

  const [selectedStartId, setSelectedStartId] = useState<string | null>(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [history, setHistory] = useState<PreviewHistory[]>([]);
  const [ended, setEnded] = useState(false);
  const [phase, setPhase] = useState<Phase>("entry");
  const [varState, setVarState] = useState<VarState>({});
  const [stateChanges, setStateChanges] = useState<StateChange[]>([]);
  const [statePanelOpen, setStatePanelOpen] = useState(false);

  // Reset everything when the modal opens. Done while rendering (React's
  // "adjust state when a prop changes"), not in an effect, so the first
  // frame already shows the fresh session.
  const [sessionOpen, setSessionOpen] = useState(false);
  if (open !== sessionOpen) {
    setSessionOpen(open);
    if (open) {
      const starts = findStartNodes(nodes);
      setVarState(buildInitialState(variables, quests));
      setStateChanges([]);
      setHistory([]);
      setEnded(false);

      if (starts.length === 0) {
        const root = findFallbackRoot(nodes, edges);
        setSelectedStartId(root?.id ?? null);
        setCurrentId(root?.id ?? null);
        setPhase("playing");
      } else if (starts.length === 1) {
        setSelectedStartId(starts[0].id);
        setCurrentId(starts[0].id);
        setPhase(hasState ? "setup" : "playing");
      } else {
        setSelectedStartId(null);
        setCurrentId(null);
        setPhase("entry");
      }
    }
  }

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const currentNode = currentId ? nodes.find((n) => n.id === currentId) ?? null : null;

  const allOutgoing = edges.filter((e) => e.source === currentId);
  const lockedEdgeIds = new Set<string>();
  const lockedEdgeReasons = new Map<string, string>();
  for (const e of allOutgoing) {
    if (e.data?.conditionGroup && !evaluateConditionGroup(e.data.conditionGroup, varState, quests)) {
      lockedEdgeIds.add(e.id);
      lockedEdgeReasons.set(e.id, formatConditionGroup(e.data.conditionGroup, variables, quests));
    }
  }

  const handleChoice = useCallback((edge: DialogueEdge) => {
    const target = nodes.find((n) => n.id === edge.target);
    if (!target) return;
    setHistory((h) => [...h, { nodeId: currentId!, choiceText: edge.data?.optionText || undefined }]);

    if (target.type === "action" && (target.data as ActionNodeData).actionType === "setVariable") {
      const d = target.data as ActionNodeData;
      if (d.variableAction?.variableId) {
        setVarState((prev) => {
          const next = applyVariableAction(d.variableAction!, prev, quests);
          const id = d.variableAction!.variableId;
          const varDef = variables.find((v) => v.id === id);
          const quest = quests.find((q) => q.id === id);
          if ((varDef || quest) && next[id] !== prev[id]) {
            const change = quest
              ? { variableId: id, name: quest.name || "Unnamed quest", from: formatQuestValue(quest, prev[id]), to: formatQuestValue(quest, next[id]) }
              : { variableId: id, name: varDef!.name, from: prev[id], to: next[id] };
            setStateChanges((sc) => [...sc.slice(-19), change]);
          }
          return next;
        });
      }
    }

    setCurrentId(target.id);
    if (target.type === "action" && (target.data as ActionNodeData).actionType === "end") setEnded(true);
  }, [currentId, nodes, variables, quests]);

  const handleSelectEntry = useCallback((startId: string) => {
    setSelectedStartId(startId);
    if (hasState) {
      setPhase("setup");
    } else {
      setCurrentId(startId);
      setHistory([]);
      setEnded(false);
      setPhase("playing");
    }
  }, [hasState]);

  const handleStartPreview = useCallback((initialValues: VarState) => {
    setVarState(initialValues);
    setCurrentId(selectedStartId ?? findFallbackRoot(nodes, edges)?.id ?? null);
    setHistory([]);
    setEnded(false);
    setStateChanges([]);
    setPhase("playing");
  }, [selectedStartId, nodes, edges]);

  const handleRestart = useCallback(() => {
    setVarState(buildInitialState(variables, quests));
    setCurrentId(selectedStartId ?? findFallbackRoot(nodes, edges)?.id ?? null);
    setHistory([]);
    setEnded(false);
    setStateChanges([]);
  }, [selectedStartId, nodes, edges, variables, quests]);

  const handleBack = useCallback(() => {
    if (findStartNodes(nodes).length > 1) {
      setPhase("entry");
      setCurrentId(null);
      setHistory([]);
      setEnded(false);
    } else if (phase === "playing" && hasState) {
      setPhase("setup");
    }
  }, [nodes, phase, hasState]);

  return {
    nodes, variables, quests, hasState, startNodes, phase,
    currentNode, allOutgoing, lockedEdgeIds, lockedEdgeReasons,
    history, ended, varState, stateChanges,
    statePanelOpen, setStatePanelOpen,
    handleChoice, handleSelectEntry, handleStartPreview, handleRestart, handleBack,
  };
}
