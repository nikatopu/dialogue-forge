"use client";

import { BottomSheet } from "@/components/atoms/BottomSheet";
import { useEditorStore } from "@/store/useEditorStore";
import { useGraphStore } from "@/store/useGraphStore";
import { trackNodeAdded } from "@/lib/analytics/funnel";
import { NODE_OPTIONS, optionData, type NodeOption } from "@/components/nodes/nodeOptions";
import style from "./MobileNodeSheet.module.scss";
import { useShallow } from "zustand/react/shallow";

export function MobileNodeSheet() {
  const {
    nodeSheetOpen,
    setNodeSheetOpen,
    setSelectedNodeId,
  } = useEditorStore(
    useShallow((s) => ({
      nodeSheetOpen: s.nodeSheetOpen,
      setNodeSheetOpen: s.setNodeSheetOpen,
      setSelectedNodeId: s.setSelectedNodeId,
    })),
  );
  const { addNode, nodes } = useGraphStore(useShallow((s) => ({ addNode: s.addNode, nodes: s.nodes })));

  function handleAdd(opt: NodeOption) {
    const offset = nodes.length * 28;
    const id = addNode(
      opt.nodeType,
      { x: 80 + offset, y: 80 + offset },
      optionData(opt),
    );
    setSelectedNodeId(id);
    setNodeSheetOpen(false);
    trackNodeAdded({
      nodeType: opt.nodeType,
      previousNodeCount: nodes.length,
      projectId: useEditorStore.getState().currentProjectId,
    });
  }

  return (
    <BottomSheet open={nodeSheetOpen} onClose={() => setNodeSheetOpen(false)} title="Add Node">
      <div className={style.grid}>
        {NODE_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          return (
            <button key={opt.label} type="button" onClick={() => handleAdd(opt)} className={style.nodeBtn}>
              <div
                className={style.nodeIconWrap}
                style={{ backgroundColor: opt.iconBg, borderColor: opt.borderColor }}
              >
                <Icon size={18} style={{ color: opt.iconColor }} />
              </div>
              <div className={style.nodeInfo}>
                <p className={style.nodeName}>{opt.label}</p>
                <p className={style.nodeDesc}>{opt.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </BottomSheet>
  );
}
