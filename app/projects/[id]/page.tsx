"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { EditorLayout } from "@/components/organisms/EditorLayout";
import { projectService } from "@/lib/services/projectService";
import { analyticsService } from "@/lib/analytics/analyticsService";
import { portraitService } from "@/lib/services/portraitService";
import { openCloudProjectContent, restoreLocalDraft } from "@/store/projectContent";
import { useEditorStore } from "@/store/useEditorStore";
import { useProjectStore } from "@/store/useProjectStore";
import style from "./ProjectEditorPage.module.scss";
import { useShallow } from "zustand/react/shallow";

export default function ProjectEditorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const {
    setProjectName,
    setCurrentProjectId,
  } = useEditorStore(
    useShallow((s) => ({
      setProjectName: s.setProjectName,
      setCurrentProjectId: s.setCurrentProjectId,
    })),
  );
  const { user } = useProjectStore(useShallow((s) => ({ user: s.user })));

  useEffect(() => {
    if (!id) return;
    // Set when the visitor leaves before the project has loaded, so a late
    // response can't load into the local draft restored by the cleanup.
    let left = false;

    async function load() {
      setStatus("loading");
      try {
        const project = await projectService.get(id);
        if (left) return;
        if (!project) { setStatus("error"); return; }
        // Holds the local draft, so opening this project doesn't overwrite it (B-09).
        openCloudProjectContent({
          nodes: project.graph.nodes,
          edges: project.graph.edges,
          variables: project.graph.variables,
          characters: project.graph.characters,
          quests: project.graph.quests,
          chapters: project.graph.chapters,
          settings: project.graph.settings,
        });
        setProjectName(project.name);
        setCurrentProjectId(project.id);
        analyticsService.setProject(project.id);
        analyticsService.track("project_opened");
        setStatus("ready");
        // Undo history is empty right after opening, so uploads nothing
        // references any more (replaced portraits) can be deleted safely.
        portraitService
          .removeUnreferenced(project.id, {
            characters: project.graph.characters ?? [],
            nodes: project.graph.nodes,
          })
          .catch(() => {});
      } catch {
        if (!left) setStatus("error");
      }
    }

    load();

    return () => {
      left = true;
      // Detach from the cloud project first, so autosave can't send it the
      // draft that's about to be restored.
      setCurrentProjectId(null);
      analyticsService.setProject(null);
      restoreLocalDraft();
    };
  }, [id, setProjectName, setCurrentProjectId]);

  if (status === "loading") {
    return (
      <div className={style.loadingScreen}>
        <div className={style.loadingInner}>
          <Loader2 size={24} className="animate-spin" style={{ color: "var(--muted-foreground)" }} />
          <p className={style.loadingText}>Loading project…</p>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className={style.errorScreen}>
        <div className={style.errorInner}>
          <AlertTriangle size={32} style={{ color: "color-mix(in oklch, var(--accent-amber) 60%, transparent)" }} />
          <div>
            <p className={style.errorTitle}>Project not found</p>
            <p className={style.errorDesc}>
              {user
                ? "This project doesn't exist or you don't have access to it."
                : "Sign in to access cloud projects."}
            </p>
          </div>
          <Button size="sm" onClick={() => router.push("/projects")}>
            Back to projects
          </Button>
        </div>
      </div>
    );
  }

  return <EditorLayout />;
}
