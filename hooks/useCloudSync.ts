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

    /** False once the editor has left this project (see app/projects/[id]/page.tsx). */
    const stillOpen = () => useEditorStore.getState().currentProjectId === projectId;

    function scheduleSync() {
      // Leaving a project restores the local draft into the same stores before
      // this subscription is torn down; never save that into the project.
      if (!stillOpen()) return;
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
        if (!stillOpen()) return;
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

          await projectService.saveGraph(projectId, content, projectName);

          setAutosaveStatus("saved");
          analyticsService.track("project_cloud_saved");

          setTimeout(() => setAutosaveStatus("idle"), 2000);
        } catch (err) {
          setAutosaveStatus("error");
          // Supabase errors aren't always Error instances, but they have a message.
          const msg =
            err instanceof Error
              ? err.message
              : typeof err === "object" && err !== null && "message" in err
                ? String((err as { message: unknown }).message)
                : "";
          if (!navigator.onLine) {
            toast.warning("Offline — changes will sync when reconnected.");
          } else if (/too large/i.test(msg)) {
            // projectService's size check says how big the project is and what
            // the limit is; a connection error would send people the wrong way (B-10).
            toast.error(msg);
          } else if (msg.includes("projects_graph_size_check")) {
            // The database's own size check, if the request got that far.
            toast.error("This project is too large to save (limit 5 MB). Split it into smaller projects.");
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
        state.quests !== prev.quests ||
        state.chapters !== prev.chapters ||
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
