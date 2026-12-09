"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlignLeft, Check, Copy, CornerDownRight, Flag, GitBranch, LocateFixed, SkipForward, Square,
  SlidersHorizontal, Zap,
} from "lucide-react";
import cn from "classnames";
import { useShallow } from "zustand/react/shallow";
import { ViewModal } from "@/components/atoms/ViewModal";
import { Button } from "@/components/atoms/Button";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { useVariableStore } from "@/store/useVariableStore";
import { buildTimeline, timelineNodeIds, type TimelineStep } from "@/lib/timeline";
import { chapterOf, NO_CHAPTER } from "@/lib/chapters";
import type { ActionNodeData, CharacterNodeData, ForgeNode, StartNodeData } from "@/types";
import { findFallbackRoot } from "@/components/organisms/PreviewModal/previewHelpers";
import {
  actionText, chapterLabel, conditionText, lineStats, nodeTitle, speakerOf, timelineText,
  type TimelineContext,
} from "./describe";
import style from "./TimelineView.module.scss";

const ACTION_ICONS: Record<string, React.ElementType> = {
  setVariable: SlidersHorizontal,
  trigger: Zap,
  end: Square,
  jump: SkipForward,
  branch: GitBranch,
};

/**
 * The Timeline (v1.6): one flow read top to bottom, like a script, with every
 * choice's lines shown under it. For reading, review and voice recording.
 */
export function TimelineView() {
  const { open, startId, selectedNodeId, closeTimeline, setStartId, setFocusNodeId } = useEditorStore(useShallow((s) => ({
    open: s.timelineOpen,
    startId: s.timelineStartId,
    selectedNodeId: s.selectedNodeId,
    closeTimeline: s.closeTimeline,
    setStartId: s.setTimelineStartId,
    setFocusNodeId: s.setFocusNodeId,
  })));
  const { nodes, edges, characters, quests, chapters } = useGraphStore(useShallow((s) => ({
    nodes: s.nodes, edges: s.edges, characters: s.characters, quests: s.quests, chapters: s.chapters,
  })));
  const variables = useVariableStore((s) => s.variables);
  const [copied, setCopied] = useState(false);
  const [flashId, setFlashId] = useState<string | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Start nodes in story order: by chapter, then as they are on the canvas.
  const startGroups = useMemo(() => {
    const ids = new Set(chapters.map((c) => c.id));
    const groups = [...chapters.map((c, i) => ({ key: c.id, label: `${i + 1}. ${c.name || "Untitled chapter"}`, starts: [] as ForgeNode[] })),
      { key: NO_CHAPTER, label: chapters.length > 0 ? "No chapter" : "", starts: [] as ForgeNode[] }];
    const byKey = new Map(groups.map((g) => [g.key, g]));
    for (const n of nodes) if (n.type === "start") byKey.get(chapterOf(n, ids))!.starts.push(n);
    return groups.filter((g) => g.starts.length > 0);
  }, [nodes, chapters]);

  const allStarts = startGroups.flatMap((g) => g.starts);
  const selectedStart = allStarts.find((n) => n.id === selectedNodeId);
  const fromId = (startId && nodes.some((n) => n.id === startId) ? startId : null)
    ?? selectedStart?.id ?? allStarts[0]?.id ?? findFallbackRoot(nodes, edges)?.id ?? null;

  const ctx: TimelineContext = useMemo(() => ({
    nodes: new Map(nodes.map((n) => [n.id, n])),
    characters: new Map(characters.map((c) => [c.id, c])),
    variables, quests, chapters,
  }), [nodes, characters, variables, quests, chapters]);
  const steps = useMemo(() => (open && fromId ? buildTimeline(fromId, nodes, edges) : []), [open, fromId, nodes, edges]);
  const stats = useMemo(() => lineStats(timelineNodeIds(steps), ctx), [steps, ctx]);

  useEffect(() => {
    if (!flashId) return;
    const t = setTimeout(() => setFlashId(null), 1400);
    return () => clearTimeout(t);
  }, [flashId]);

  function jumpTo(id: string) {
    const el = bodyRef.current?.querySelector(`[data-tl="${CSS.escape(id)}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    setFlashId(id);
  }

  function showOnCanvas(id: string) {
    setFocusNodeId(id);
    closeTimeline();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(timelineText(steps, ctx));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked: nothing else to do.
    }
  }

  const toolbar = allStarts.length > 0 && (
    <>
      <label className={style.pickLabel} htmlFor="timeline-start">Read from</label>
      <select
        id="timeline-start"
        className={style.pick}
        value={fromId ?? ""}
        onChange={(e) => setStartId(e.target.value)}
      >
        {startGroups.map((g) => {
          const options = g.starts.map((n) => (
            <option key={n.id} value={n.id}>{(n.data as StartNodeData).name || "Unnamed start"}</option>
          ));
          return g.label ? <optgroup key={g.key} label={g.label}>{options}</optgroup> : options;
        })}
      </select>
      <span className={style.stats}>
        {stats.lines === 1 ? "1 line" : `${stats.lines} lines`} · {stats.words === 1 ? "1 word" : `${stats.words} words`}
      </span>
    </>
  );

  const actions = steps.length > 0 && (
    <Button variant="ghost" size="sm" className={style.copyBtn} onClick={copy}>
      {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? "Copied" : "Copy as text"}
    </Button>
  );

  function renderSteps(list: TimelineStep[]): React.ReactNode {
    return list.map((s, i) => {
      if (s.kind === "goto") {
        return (
          <button key={`goto-${s.nodeId}-${i}`} type="button" className={style.goto} onClick={() => jumpTo(s.nodeId)}>
            <CornerDownRight size={12} /> Continues at <span className={style.gotoTarget}>{nodeTitle(ctx.nodes.get(s.nodeId), ctx)}</span>
          </button>
        );
      }
      if (s.kind === "say") {
        const cond = conditionText(s.condition, ctx);
        return (
          <p key={`say-${s.edgeId}`} className={style.say}>
            <CornerDownRight size={12} className={style.sayIcon} />
            <span>{s.text ? `“${s.text}”` : <em>Continue</em>}</span>
            {cond && <span className={style.cond}>if {cond}</span>}
          </p>
        );
      }
      if (s.kind === "choices") {
        return (
          <ol key={`ch-${s.fromId}`} className={style.choices}>
            {s.options.map((o, n) => {
              const cond = conditionText(o.condition, ctx);
              return (
                <li key={o.edgeId} className={style.option}>
                  <p className={style.optionHead}>
                    <span className={style.optionNum}>{n + 1}</span>
                    <span className={style.optionText}>{o.text ? `“${o.text}”` : <em>No choice text</em>}</span>
                    {cond && <span className={style.cond}>if {cond}</span>}
                  </p>
                  {o.steps.length > 0 && <div className={style.optionBody}>{renderSteps(o.steps)}</div>}
                </li>
              );
            })}
          </ol>
        );
      }
      const node = ctx.nodes.get(s.nodeId);
      if (!node) return null;
      return <NodeBlock key={node.id} node={node} ctx={ctx} flash={flashId === node.id} onShow={() => showOnCanvas(node.id)} />;
    });
  }

  return (
    <ViewModal
      open={open}
      onClose={closeTimeline}
      icon={AlignLeft}
      title="Timeline"
      subtitle="Read one flow top to bottom, like a script. Every choice's lines are shown under it."
      toolbar={toolbar || undefined}
      actions={actions || undefined}
    >
      <div ref={bodyRef} className={style.script}>
        {steps.length === 0
          ? <p className={style.empty}>Nothing to read yet. Add a start node and connect some lines to it.</p>
          : renderSteps(steps)}
      </div>
    </ViewModal>
  );
}

function NodeBlock({ node, ctx, flash, onShow }: { node: ForgeNode; ctx: TimelineContext; flash: boolean; onShow: () => void }) {
  const show = (
    <button type="button" className={style.show} onClick={onShow} aria-label="Show on canvas" title="Show on canvas">
      <LocateFixed size={12} />
    </button>
  );

  if (node.type === "start") {
    const chapter = chapterLabel(node, ctx);
    return (
      <div data-tl={node.id} className={cn(style.block, style.startBlock, flash && style.flash)}>
        <Flag size={13} className={style.startIcon} />
        <span className={style.startName}>{(node.data as StartNodeData).name || "Unnamed start"}</span>
        {chapter && <span className={style.chapter}>{chapter}</span>}
        {show}
      </div>
    );
  }

  if (node.type === "character") {
    const d = node.data as CharacterNodeData;
    const who = speakerOf(node, ctx);
    const meta = [d.voLineId, d.audioFile].filter(Boolean).join(" · ");
    return (
      <div data-tl={node.id} className={cn(style.block, style.lineBlock, flash && style.flash)}>
        <p className={style.lineHead}>
          <span className={style.speaker} style={who.color ? { color: who.color } : undefined}>{who.name}</span>
          {d.emotion && <span className={style.emotion}>({d.emotion})</span>}
          {meta && <span className={style.vo}>{meta}</span>}
          {show}
        </p>
        <p className={cn(style.dialogue, !d.dialogue && style.dialogueEmpty)}>{d.dialogue || "No dialogue yet"}</p>
      </div>
    );
  }

  const d = node.data as ActionNodeData;
  const Icon = ACTION_ICONS[d.actionType] ?? Zap;
  return (
    <p data-tl={node.id} className={cn(style.block, style.actionBlock, d.actionType === "end" && style.endBlock, flash && style.flash)}>
      <Icon size={12} className={style.actionIcon} />
      <span className={style.actionText}>{actionText(d, ctx)}</span>
      {show}
    </p>
  );
}
