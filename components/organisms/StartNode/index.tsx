"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { BookOpen, Flag } from "lucide-react";
import { useValidationStore } from "@/store/useValidationStore";
import { useGraphStore } from "@/store/useGraphStore";
import cn from "classnames";
import type { StartFlowNode } from "@/types";
import style from "./StartNode.module.scss";

function StartNodeComponent({ id, data, selected }: NodeProps<StartFlowNode>) {
  const issueLevel = useValidationStore((s) => s.nodeLevels[id] ?? null);
  // "3. The Docks", or null: a string, so other chapter edits don't re-render every start.
  const chapter = useGraphStore((s) => {
    const i = data.chapterId ? s.chapters.findIndex((c) => c.id === data.chapterId) : -1;
    return i < 0 ? null : `${i + 1}. ${s.chapters[i].name || "Untitled chapter"}`;
  });

  return (
    <div className={cn(
      style.node,
      selected && style.nodeSelected,
      !selected && issueLevel === "error" && style.nodeError,
      !selected && issueLevel === "warning" && style.nodeWarning,
    )}>
      <div className={style.header}>
        <div className={style.iconBox}>
          <Flag size={14} style={{ color: "var(--accent-teal)" }} />
        </div>
        <div>
          <p className={style.typeLabel}>Start</p>
        </div>
        {issueLevel && (
          <div className={cn(style.issueDot, issueLevel === "error" ? style.issueDotError : style.issueDotWarning)} />
        )}
      </div>

      <div className={style.body}>
        <p className={style.name}>
          {data.name || <span style={{ fontStyle: "italic", color: "color-mix(in oklch, var(--muted-foreground) 50%, transparent)" }}>Unnamed</span>}
        </p>
        {chapter && (
          <p className={style.chapter} title="Chapter">
            <BookOpen size={10} className={style.chapterIcon} />
            <span className={style.chapterName}>{chapter}</span>
          </p>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="w-2.5! h-2.5! -bottom-1.25!" />
    </div>
  );
}

export const StartNode = memo(StartNodeComponent);
