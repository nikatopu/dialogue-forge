"use client";

import { useEffect } from "react";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { trackOnce, trackSessionOnce } from "@/lib/analytics";
import { qualifyingBranches, takeBranchVia } from "@/lib/analytics/funnel";

/**
 * The two funnel events that describe reaching the editor, rather than
 * clicking something in it.
 *
 * `demo_loaded` marks the first time the editor is reached in a session, from
 * either `/editor` or a cloud project. `first_branch_created` cannot be read
 * off a single interaction — a branch qualifies once a Branch node has a second
 * outgoing edge, which may happen via a drag, a paste or an undo — so it is
 * derived from the graph itself.
 *
 * Only a branch the user built counts. Branches already on the canvas when the
 * editor opens, or that arrive with a bulk load (the demo, a template, an
 * import, a cloud project), are noted as known and never fire the event.
 * Without this, "Load demo" fired `first_branch_created` seconds after the
 * editor opened.
 */
export function useActivationTracking() {
  useEffect(() => {
    const { nodes } = useGraphStore.getState();
    const { currentProjectId } = useEditorStore.getState();

    trackSessionOnce("demo_loaded", {
      surface: currentProjectId ? "cloud" : "local",
      node_count: nodes.length,
    });
  }, []);

  useEffect(() => {
    const initial = useGraphStore.getState();
    const known = new Set(qualifyingBranches(initial.nodes, initial.edges).keys());
    let loads = initial.graphLoads;

    // `trackOnce` is a no-op after the milestone is claimed, so leaving the
    // subscription in place for the session costs one cheap scan per change.
    return useGraphStore.subscribe((state) => {
      // Read on every change, so a shortcut's note applies to its own change only.
      const via = takeBranchVia();
      const branches = qualifyingBranches(state.nodes, state.edges);

      if (state.graphLoads !== loads) {
        loads = state.graphLoads;
        for (const id of branches.keys()) known.add(id);
        return;
      }

      let widestNew = 0;
      for (const [id, count] of branches) {
        if (known.has(id)) continue;
        known.add(id);
        widestNew = Math.max(widestNew, count);
      }

      if (widestNew >= 2) {
        trackOnce("first_branch_created", { outgoing_edges: widestNew, via });
      }
    });
  }, []);
}
