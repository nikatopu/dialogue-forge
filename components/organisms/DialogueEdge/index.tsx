"use client";

import { memo, useState, useRef, useCallback, useEffect } from "react";
import { BaseEdge, EdgeLabelRenderer, getBezierPath, type EdgeProps } from "@xyflow/react";
import { GitMerge, Plus } from "lucide-react";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import cn from "classnames";
import type { DialogueEdge as DialogueEdgeType } from "@/types";
import style from "./DialogueEdge.module.scss";

/**
 * How wide the line's invisible hit area is, in canvas units. React Flow's
 * default is 20; a little wider so a click or double-click near the line
 * still lands on it.
 */
const HIT_WIDTH = 28;

function DialogueEdgeComponent({
  id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, selected,
}: EdgeProps<DialogueEdgeType>) {
  const [hovered, setHovered] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const lineRef = useRef<SVGGElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  // Narrow selectors: every edge is mounted at once, so a whole-store
  // subscription re-rendered all of them on each keystroke and selection.
  const updateEdgeLabel = useGraphStore((s) => s.updateEdgeLabel);
  const isSelectedEdge = useEditorStore((s) => s.selectedEdgeId === id);
  const setSelectedEdgeId = useEditorStore((s) => s.setSelectedEdgeId);
  const setSelectedNodeId = useEditorStore((s) => s.setSelectedNodeId);

  const [edgePath, labelX, labelY] = getBezierPath({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition });
  const active = selected || hovered || isSelectedEdge;
  const hasCondition = !!(data?.conditionGroup);
  const optionText = data?.optionText ?? "";

  const startEdit = useCallback(() => {
    setDraft(optionText);
    setEditing(true);
    setTimeout(() => inputRef.current?.focus(), 20);
  }, [optionText]);

  const commitEdit = useCallback(() => {
    const next = draft.trim();
    // Leaving the field unchanged shouldn't count as an edit (and an autosave).
    if (next !== optionText) updateEdgeLabel(id, next);
    setEditing(false);
  }, [id, draft, optionText, updateEdgeLabel]);

  const select = useCallback(() => {
    setSelectedEdgeId(id);
    setSelectedNodeId(null);
  }, [id, setSelectedEdgeId, setSelectedNodeId]);

  /*
   * A click selects the edge and opens it in the inspector. It used to
   * toggle, so the two clicks of a double-click selected and then deselected
   * it; the second click (detail 2) is now left to the double-click.
   */
  const handleClick = useCallback((e: React.MouseEvent) => {
    if (e.detail > 1) return;
    select();
  }, [select]);

  const handleDoubleClick = useCallback(() => {
    select();
    startEdit();
  }, [select, startEdit]);

  const showLabel = editing || !!optionText || active || hasCondition;

  /*
   * Backstop for mouseleave. The label swaps between the chip and the input
   * right under the cursor, and WebKit can then lose track of the element
   * the cursor is over and never send the leave, leaving the line lit. While
   * hovered, the first move outside the line and its label clears it.
   */
  useEffect(() => {
    if (!hovered) return;
    const onMove = (e: PointerEvent) => {
      const t = e.target as Node | null;
      if (t && (lineRef.current?.contains(t) || labelRef.current?.contains(t))) return;
      setHovered(false);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, [hovered]);

  return (
    <>
      {/*
       * The handlers sit on a group around BaseEdge so they get the events
       * from its wide hit path. A separate hit path drawn before BaseEdge
       * (as this used to be) is covered by that one and never gets a click:
       * the line could only be edited from the label at its middle, which
       * is invisible on a line without text.
       */}
      <g
        ref={lineRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
      >
        <title>{optionText ? "Double-click to edit the choice text" : "Double-click to add choice text"}</title>
        <BaseEdge
          id={id}
          path={edgePath}
          interactionWidth={HIT_WIDTH}
          // react-flow.css sets the stroke with !important, so it only lights up on
          // its own :hover and .selected. This keeps it lit while the label is
          // hovered or the edge is open in the inspector too.
          className={active ? style.pathActive : undefined}
          style={{
            stroke: active
              ? "oklch(0.585 0.233 260)"
              : hasCondition
              ? "color-mix(in oklch, var(--accent-violet) 60%, transparent)"
              : "oklch(1 0 0 / 25%)",
            strokeWidth: active ? 2 : 1.5,
            transition: "stroke 0.15s, stroke-width 0.15s",
            strokeDasharray: hasCondition && !active ? "4 3" : undefined,
          }}
        />
      </g>
      {showLabel && (
        <EdgeLabelRenderer>
          <div
            ref={labelRef}
            style={{ transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`, pointerEvents: "all" }}
            className="absolute nodrag nopan"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {editing ? (
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={commitEdit}
                onKeyDown={(e) => { if (e.key === "Enter") commitEdit(); if (e.key === "Escape") setEditing(false); }}
                placeholder="Choice text…"
                aria-label="Choice text"
                className={style.labelInput}
              />
            ) : (
              <div className={style.labelWrap}>
                {optionText ? (
                  <button
                    type="button"
                    onClick={handleClick}
                    onDoubleClick={handleDoubleClick}
                    title="Double-click to edit"
                    className={cn(style.labelBtn, active ? style.labelBtnActive : style.labelBtnIdle)}
                  >
                    {optionText}
                  </button>
                ) : active ? (
                  // An empty label says what it's for, and one click starts typing.
                  // Any click: on a short line this chip covers the line, so the
                  // second click of a double-click on the line lands here.
                  <button
                    type="button"
                    onClick={handleDoubleClick}
                    title="Add the text the player picks to take this path"
                    className={cn(style.labelBtn, style.labelBtnEmpty)}
                  >
                    <Plus size={9} aria-hidden />
                    Add choice text
                  </button>
                ) : null}
                {hasCondition && (
                  <span
                    className={cn(style.condBadge, active && style.condBadgeActive)}
                    title="Has conditions"
                    onClick={handleClick}
                    onDoubleClick={handleDoubleClick}
                  >
                    <GitMerge size={8} />
                  </span>
                )}
              </div>
            )}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

export const DialogueEdge = memo(DialogueEdgeComponent);
