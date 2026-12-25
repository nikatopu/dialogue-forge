"use client";

import { Network, Mouse, Sparkles } from "lucide-react";
import { useReactFlow } from "@xyflow/react";
import { useEditorStore } from "@/store/useEditorStore";
import { applyProjectContent } from "@/store/projectContent";
import { DEMO_PROJECT_CONTENT, DEMO_PROJECT_NAME } from "@/lib/demoProject";
import style from "./EmptyCanvasState.module.scss";
import { useShallow } from "zustand/react/shallow";

function KbdHint({ keys, label }: { keys: string[]; label: string }) {
  return (
    <span className={style.hintItem}>
      {keys.map((k) => <kbd key={k} className={style.hintKbd}>{k}</kbd>)}
      <span className={style.hintLabel}>{label}</span>
    </span>
  );
}

export function EmptyCanvasState() {
  const { setProjectName } = useEditorStore(useShallow((s) => ({ setProjectName: s.setProjectName })));
  const { fitView } = useReactFlow();

  function loadDemo() {
    applyProjectContent(DEMO_PROJECT_CONTENT);
    setProjectName(DEMO_PROJECT_NAME);
    // The canvas only auto-fits on mount, and the demo's coordinates sit off
    // the default viewport — without this the empty state vanishes and the
    // canvas still looks empty. Wait a tick for React Flow to measure nodes.
    setTimeout(() => fitView({ padding: 0.2, duration: 400 }), 50);
  }

  return (
    <div className={style.emptyState}>
      <div className={style.emptyInner}>
        <div className={style.emptyIconWrap}>
          <div className={style.emptyIconBox}>
            <Network size={32} className={style.emptyIconGlyph} />
          </div>
          <div className={style.emptyIconPing} />
        </div>

        <p className={style.emptyTitle}>Your canvas is empty</p>
        <p className={style.emptyDesc}>
          Drag a <span className={style.startWord}>Start</span>,{" "}
          <span className={style.characterWord}>Character</span>, or{" "}
          <span className={style.actionWord}>Action</span> node from the sidebar to begin
        </p>

        <button
          type="button"
          onClick={loadDemo}
          className={style.demoBtn}
        >
          <Sparkles size={14} />
          Load demo project
        </button>

        <div className={style.hints}>
          <span className={style.hintItem}><Mouse size={12} />Scroll to zoom</span>
          <span className={style.hintSep}>·</span>
          <KbdHint keys={["Space"]} label="pan" />
          <span className={style.hintSep}>·</span>
          <KbdHint keys={["Shift"]} label="multi-select" />
          <span className={style.hintSep}>·</span>
          <KbdHint keys={["Del"]} label="delete" />
          <span className={style.hintSep}>·</span>
          <KbdHint keys={["Ctrl", "D"]} label="duplicate" />
          <span className={style.hintSep}>·</span>
          <KbdHint keys={["Ctrl", "Z"]} label="undo" />
        </div>
      </div>
    </div>
  );
}
