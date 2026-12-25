"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { NODE_OPTIONS, type NodeOption } from "@/components/nodes/nodeOptions";
import menu from "@/components/organisms/ContextMenu/ContextMenu.module.scss";
import style from "./ConnectMenu.module.scss";

export interface ConnectMenuState {
  /** Where the connection was dropped, in screen pixels. */
  x: number;
  y: number;
  fromNodeId: string;
  /** "source": dragged from a node's output, so the new node comes after it. */
  handle: "source" | "target";
}

/**
 * Opens where a connection is dropped on empty canvas (1.8-10): pick the next
 * node and it's added there, already connected. A Start can't come after a
 * node, and an End can't come before one, so each is left out of that list.
 */
export function ConnectMenu({ state, onPick, onClose }: {
  state: ConnectMenuState;
  onPick: (option: NodeOption) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const options = NODE_OPTIONS.filter((o) =>
    state.handle === "source" ? o.nodeType !== "start" : o.actionType !== "end");

  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    ref.current?.querySelector("button")?.focus();
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  // Keep the menu on screen near the right and bottom edges.
  const left = Math.min(state.x, window.innerWidth - 200);
  const top = Math.min(state.y, window.innerHeight - (options.length * 34 + 44));

  return createPortal(
    <div ref={ref} role="menu" aria-label="Add a connected node" style={{ top, left }} className={menu.menu}>
      <p className={style.heading}>{state.handle === "source" ? "Add next" : "Add before"}</p>
      {options.map((opt) => (
        <button key={opt.label} type="button" role="menuitem" onClick={() => onPick(opt)} className={menu.item}>
          <span className={style.iconWrap} style={{ backgroundColor: opt.iconBg, borderColor: opt.borderColor }}>
            <opt.icon size={12} style={{ color: opt.iconColor }} />
          </span>
          <span style={{ flex: 1 }}>{opt.label}</span>
        </button>
      ))}
    </div>,
    document.body,
  );
}
