"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Copy, Trash2, Layers, ClipboardCopy, GitBranch, Plus, type LucideIcon } from "lucide-react";
import { useEditorStore } from "@/store/useEditorStore";
import { useGraphStore } from "@/store/useGraphStore";
import { addBranchOption, addChoiceAfter } from "@/store/choiceActions";
import { choiceAfterMode } from "@/lib/choiceShortcuts";
import type { ActionNodeData } from "@/types";
import cn from "classnames";
import style from "./ContextMenu.module.scss";
import { useShallow } from "zustand/react/shallow";

interface MenuItem {
  icon: LucideIcon;
  label: string;
  shortcut: string | null;
  danger?: boolean;
  action: () => void;
}

export function ContextMenu() {
  const {
    contextMenu,
    setContextMenu,
    setSelectedNodeId,
  } = useEditorStore(
    useShallow((s) => ({
      contextMenu: s.contextMenu,
      setContextMenu: s.setContextMenu,
      setSelectedNodeId: s.setSelectedNodeId,
    })),
  );
  const {
    removeNode,
    duplicateNode,
    copySelected,
  } = useGraphStore(
    useShallow((s) => ({
      removeNode: s.removeNode,
      duplicateNode: s.duplicateNode,
      copySelected: s.copySelected,
    })),
  );
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contextMenu) return;

    function onPointerDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setContextMenu(null);
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setContextMenu(null);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [contextMenu, setContextMenu]);

  if (!contextMenu) return null;

  const { x, y, nodeId } = contextMenu;
  const { nodes, edges } = useGraphStore.getState();
  const node = nodes.find((n) => n.id === nodeId);
  const isBranch = node?.type === "action" && (node.data as ActionNodeData).actionType === "branch";

  // The choice shortcuts (1.8-10), where they apply.
  const choiceItems: MenuItem[] = [];
  if (choiceAfterMode(nodes, edges, nodeId)) {
    choiceItems.push({
      icon: GitBranch, label: "Add a choice", shortcut: null,
      action() { setContextMenu(null); addChoiceAfter(nodeId); },
    });
  }
  if (isBranch) {
    choiceItems.push({
      icon: Plus, label: "Add option", shortcut: null,
      action() { setContextMenu(null); setSelectedNodeId(nodeId); addBranchOption(nodeId); },
    });
  }

  const items: (MenuItem | null)[] = [
    {
      icon: Layers, label: "Inspect", shortcut: null,
      action() { setSelectedNodeId(nodeId); setContextMenu(null); },
    },
    ...choiceItems,
    {
      icon: Copy, label: "Duplicate", shortcut: "Ctrl+D",
      action() { duplicateNode(nodeId); setContextMenu(null); },
    },
    {
      icon: ClipboardCopy, label: "Copy", shortcut: "Ctrl+C",
      action() { copySelected([nodeId]); setContextMenu(null); },
    },
    null,
    {
      icon: Trash2, label: "Delete", shortcut: "Del", danger: true,
      action() { removeNode(nodeId); setSelectedNodeId(null); setContextMenu(null); },
    },
  ];

  return createPortal(
    <div ref={ref} style={{ top: y, left: x }} className={style.menu}>
      {items.map((item, i) =>
        item === null ? (
          <div key={i} className={style.divider} />
        ) : (
          <button
            key={item.label}
            type="button"
            onClick={item.action}
            className={cn(style.item, item.danger && style.itemDanger)}
          >
            <item.icon size={14} className={style.itemIcon} />
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.shortcut && <span className={style.shortcut}>{item.shortcut}</span>}
          </button>
        ),
      )}
    </div>,
    document.body,
  );
}
