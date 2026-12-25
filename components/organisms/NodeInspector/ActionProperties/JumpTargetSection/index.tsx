"use client";

import { SkipForward, Crosshair } from "lucide-react";
import cn from "classnames";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { useShallow } from "zustand/react/shallow";
import type { ForgeNode, CharacterNodeData, ActionNodeData } from "@/types";
import fields from "../../fields.module.scss";
import style from "./JumpTargetSection.module.scss";

export function JumpTargetSection({ nodeId }: { nodeId: string }) {
  const outEdge = useGraphStore(useShallow((s) => s.edges.find((e) => e.source === nodeId) ?? null));
  const nodes = useGraphStore(useShallow((s) => s.nodes));
  const { setJumpTarget } = useGraphStore(useShallow((s) => ({ setJumpTarget: s.setJumpTarget })));
  const {
    pickingJumpFor,
    setPickingJumpFor,
  } = useEditorStore(
    useShallow((s) => ({
      pickingJumpFor: s.pickingJumpFor,
      setPickingJumpFor: s.setPickingJumpFor,
    })),
  );
  const isPicking = pickingJumpFor === nodeId;

  // A speaker usually has many lines, so a character node shows the start of
  // its line too: "Hero: "Where am I?"" rather than "Hero" three times.
  function nodeName(n: ForgeNode): string {
    if (n.type === "character") {
      const d = n.data as CharacterNodeData;
      const line = (d.dialogue ?? "").replace(/\s+/g, " ").trim();
      const snippet = line.length > 32 ? `${line.slice(0, 32).trimEnd()}…` : line;
      return snippet ? `${d.name || "Unnamed"}: "${snippet}"` : d.name || "Unnamed";
    }
    return (n.data as ActionNodeData).label || "Action";
  }

  // A Start node can't have incoming edges (validation error), so it isn't offered.
  const candidates = nodes.filter((n) => n.id !== nodeId && n.type !== "start");

  return (
    <div className={fields.field}>
      <div className={fields.sectionHeader}>
        <div className={fields.sectionHeaderLeft}>
          <SkipForward size={12} className={style.jumpIcon} />
          <p className={fields.fieldLabel}>Jump To</p>
        </div>
        <button
          type="button"
          onClick={() => setPickingJumpFor(isPicking ? null : nodeId)}
          title={isPicking ? "Cancel picking" : "Click a node on the canvas to pick"}
          className={cn(style.pickBtn, isPicking && style.pickBtnActive)}
        >
          <Crosshair size={10} />
          {isPicking ? "Cancel" : "Pick"}
        </button>
      </div>
      <select value={outEdge?.target ?? ""} onChange={(e) => setJumpTarget(nodeId, e.target.value || null)} aria-label="Jump target node" className={fields.select}>
        <option value="">— none —</option>
        {candidates.map((n) => <option key={n.id} value={n.id}>{nodeName(n)}</option>)}
      </select>
      {!outEdge && !isPicking && <p className={fields.emptyNote}>Pick a target node or draw an edge on the canvas.</p>}
    </div>
  );
}
