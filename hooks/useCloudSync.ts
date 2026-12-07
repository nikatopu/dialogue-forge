"use client";

import { useEffect, useRef } from "react";
import { projectService } from "@/lib/services/projectService";
import { ensureProjectPortraits } from "@/lib/services/portraitService";
import { analyticsService } from "@/lib/analytics/analyticsService";
import { useGraphStore } from "@/store/useGraphStore";
import { useVariableStore } from "@/store/useVariableStore";
import { useEditorStore } from "@/store/useEditorStore";
import { readProjectContent } from "@/store/projectContent";
import { useProjectStore } from "@/store/useProjectStore";
import { PLANS } from "@/lib/billing/plans";
import { toast } from "@/lib/toast";

const DEBOUNCE_MS = 3000;

/**
 * Subscribes to graph/name changes and debounce-saves to Supabase
 * when the user is signed in and has a currentProjectId.
 *
 * Guest users (no projectId) are unaffected — localStorage handles them.
 */
export function useCloudSync() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { user } = useProjectStore();
  const { currentProjectId, setAutosaveStatus } = useEditorStore();

  useEffect(() => {
    if (!user || !currentProjectId) return;

    const projectId = currentProjectId;
    let pendingSave = false;

    function scheduleSync() {
      if (timerRef.current) clearTimeout(timerRef.current);

      // This runs on every frame of a node drag. Setting the status when it is
      // already "saving" still notifies every component that reads the whole
      // editor store, and those re-renders made clicks on cloud project pages
      // slow (p75 INP 440 ms vs 160 ms on /editor). Only set it when it changes.
      if (useEditorStore.getState().autosaveStatus !== "saving") {
        setAutosaveStatus("saving");
      }

      timerRef.current = setTimeout(async () => {
        if (pendingSave) return; // prevent duplicate in-flight writes
        pendingSave = true;

        const { projectName } = useEditorStore.getState();

        try {
          if (!navigator.onLine) {
            setAutosaveStatus("offline");
            pendingSave = false;
            return;
          }

          // Portraits that only exist in this browser (or inline, from an
          // import) are uploaded first, so the saved project works anywhere.
          const { content, changed } = await ensureProjectPortraits(readProjectContent(), projectId);
          if (changed.size > 0) useGraphStore.getState().replacePortraitRefs(changed);

          const { plan } = useProjectStore.getState();
          await projectService.saveGraph(projectId, content, projectName, PLANS[plan].limits.projectBytes);

          setAutosaveStatus("saved");
          analyticsService.track("project_cloud_saved");

          setTimeout(() => setAutosaveStatus("idle"), 2000);
        } catch (err) {
          setAutosaveStatus("error");
          const msg = err instanceof Error ? err.message : "";
          if (!navigator.onLine) {
            toast.warning("Offline — changes will sync when reconnected.");
          } else if (/too large/i.test(msg)) {
            // From our size check or the database's; both say what the limit is.
            toast.error(msg);
          } else if (msg.toLowerCase().includes("auth") || msg.toLowerCase().includes("jwt")) {
            toast.error("Session expired. Sign in again to continue saving.");
          } else {
            toast.error("Autosave failed. Check your connection.");
          }
        } finally {
          pendingSave = false;
        }
      }, DEBOUNCE_MS);
    }

    // Only project content is saved; clipboard and undo-history changes aren't.
    const unsubGraph = useGraphStore.subscribe((state, prev) => {
      if (
        state.nodes !== prev.nodes ||
        state.edges !== prev.edges ||
        state.characters !== prev.characters ||
        state.settings !== prev.settings
      ) {
        scheduleSync();
      }
    });
    // Variables belong to the project too (before v1.5 they were never saved).
    const unsubVariables = useVariableStore.subscribe((state, prev) => {
      if (state.variables !== prev.variables) scheduleSync();
    });

    let prevName = useEditorStore.getState().projectName;
    const unsubEditor = useEditorStore.subscribe((state) => {
      if (state.projectName !== prevName) {
        prevName = state.projectName;
        scheduleSync();
      }
    });

    return () => {
      unsubGraph();
      unsubVariables();
      unsubEditor();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [user, currentProjectId, setAutosaveStatus]);
}
