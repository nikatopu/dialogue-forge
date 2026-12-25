"use client";

import { useGraphStore } from "./useGraphStore";
import { useEditorStore } from "./useEditorStore";
import { withBranchVia } from "@/lib/analytics/funnel";

/**
 * The choice shortcuts as the inspector and the context menu run them
 * (deliverable 1.8-10). The graph changes are in lib/choiceShortcuts.
 */

/** "Add a choice" after a line or Start, then show and select the new Branch. */
export function addChoiceAfter(nodeId: string): void {
  const branchId = withBranchVia("add_choice", () => useGraphStore.getState().addChoiceAfter(nodeId));
  if (branchId) useEditorStore.getState().setFocusNodeId(branchId);
}

/** "Add option" on a Branch. The Branch stays selected, so its options stay in view. */
export function addBranchOption(branchId: string): void {
  withBranchVia("add_option", () => useGraphStore.getState().addBranchOption(branchId));
}
