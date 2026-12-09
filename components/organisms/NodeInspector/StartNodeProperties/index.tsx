"use client";

import cn from "classnames";
import { AlignLeft } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import type { StartNodeData } from "@/types";
import { InlineInput } from "../InlineInput";
import fields from "../fields.module.scss";
import style from "./StartNodeProperties.module.scss";

type StartNodePropertiesProps = {
  nodeId: string;
  data: StartNodeData;
  onUpdate: (p: Partial<StartNodeData>) => void;
};

const NEW_CHAPTER = "__new__";

export function StartNodeProperties({ nodeId, data, onUpdate }: StartNodePropertiesProps) {
  const { chapters, addChapter, setStartChapter } = useGraphStore(useShallow((s) => ({
    chapters: s.chapters,
    addChapter: s.addChapter,
    setStartChapter: s.setStartChapter,
  })));
  const setSidebarOpen = useEditorStore((s) => s.setSidebarOpen);
  const openTimeline = useEditorStore((s) => s.openTimeline);
  const current = data.chapterId && chapters.some((c) => c.id === data.chapterId) ? data.chapterId : "";

  function pick(value: string) {
    if (value === NEW_CHAPTER) {
      const id = addChapter();
      setStartChapter(nodeId, id);
      setSidebarOpen(true);
      return;
    }
    setStartChapter(nodeId, value || null);
  }

  return (
    <div className={style.fields}>
      <div className={fields.field}>
        <p className={fields.fieldLabel}>Entry Name</p>
        <InlineInput value={data.name} placeholder="e.g. Main Story, Combat" onCommit={(v) => onUpdate({ name: v })} />
        <p className={cn(fields.emptyNote, style.note)}>
          Start nodes are entry points for your dialogue graph. Connect outgoing edges to begin the flow.
        </p>
      </div>

      <button type="button" className={style.timelineBtn} onClick={() => openTimeline(nodeId)}>
        <AlignLeft size={12} /> Read as a script (Timeline)
      </button>

      <div className={fields.field}>
        <p className={fields.fieldLabel}>Chapter</p>
        <select className={fields.select} value={current} onChange={(e) => pick(e.target.value)} aria-label="Chapter">
          <option value="">No chapter</option>
          {chapters.map((c, i) => (
            <option key={c.id} value={c.id}>{`${i + 1}. ${c.name || "Untitled chapter"}`}</option>
          ))}
          <option value={NEW_CHAPTER}>New chapter…</option>
        </select>
        <p className={cn(fields.emptyNote, style.note)}>
          Everything this start leads to belongs to its chapter. Pick a chapter in the sidebar to see only its part of the graph.
        </p>
      </div>
    </div>
  );
}
