"use client";

import { GitBranch, Plus } from "lucide-react";
import { useGraphStore } from "@/store/useGraphStore";
import { addChoiceAfter } from "@/store/choiceActions";
import { choiceAfterMode } from "@/lib/choiceShortcuts";
import fields from "../fields.module.scss";
import style from "./AddChoiceSection.module.scss";

/**
 * "Add a choice" for a line or a Start node: a Branch with two replies after
 * it. Hidden once the node already leads to a choice.
 */
export function AddChoiceSection({ nodeId, isStart }: { nodeId: string; isStart: boolean }) {
  const mode = useGraphStore((s) => choiceAfterMode(s.nodes, s.edges, nodeId));
  if (!mode) return null;

  const what = isStart ? "this start" : "this line";
  const hint = mode === "new"
    ? `Let the player choose what happens after ${what}: adds a Branch with two replies.`
    : `Let the player choose here: adds a Branch after ${what}. What follows now becomes option 1, and a new reply option 2.`;

  return (
    <div className={style.card}>
      <div className={fields.sectionHeaderLeft}>
        <GitBranch size={12} className={style.icon} />
        <p className={fields.fieldLabel}>Player choice</p>
      </div>
      <p className={style.hint}>{hint}</p>
      <button type="button" onClick={() => addChoiceAfter(nodeId)} className={style.button}>
        <Plus size={13} strokeWidth={2.5} />
        Add a choice
      </button>
    </div>
  );
}
