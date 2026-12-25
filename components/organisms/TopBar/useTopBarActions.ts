import { useState, useRef, useCallback, useEffect } from "react";
import { useEditorStore } from "@/store/useEditorStore";
import { useGraphStore } from "@/store/useGraphStore";
import { applyProjectContent, readProjectContent } from "@/store/projectContent";
import { downloadProjectFile } from "@/lib/exportGraph";
import { parseGraphJson, readFileAsText } from "@/lib/importGraph";
import { storePortraitsLocally } from "@/lib/characters/portraits";
import { toast } from "@/lib/toast";
import { track } from "@/lib/analytics";
import { choiceCounts } from "@/lib/analytics/funnel";
import {
  getLastEngineChoice,
  setEnginePreference,
  shouldShowEnginePopup,
  type EngineChoice,
} from "@/lib/enginePreference";
import type { ProjectContent } from "@/types";
import { useShallow } from "zustand/react/shallow";

type PendingImport = (ProjectContent & { name?: string }) | null;

/** Choice counts of the graph on the canvas, for `export_clicked`. */
function currentChoiceCounts() {
  const { nodes, edges } = useGraphStore.getState();
  return choiceCounts(nodes, edges);
}

/** Which toolbar action the engine picker is currently gating. */
type PendingEngineAction = "export" | "save" | null;

export function useTopBarActions() {
  const {
    projectName,
    setProjectName,
  } = useEditorStore(
    useShallow((s) => ({
      projectName: s.projectName,
      setProjectName: s.setProjectName,
    })),
  );
  const nodeCount = useGraphStore((s) => s.nodes.length);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [saveFlash, setSaveFlash] = useState<"idle" | "saved" | "error">("idle");
  const [pendingImport, setPendingImport] = useState<PendingImport>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const [enginePickerOpen, setEnginePickerOpen] = useState(false);
  const [initialEngineChoice, setInitialEngineChoice] = useState<EngineChoice>({ engine: "unity" });
  const [pendingEngineAction, setPendingEngineAction] = useState<PendingEngineAction>(null);

  const doExport = useCallback((choice: EngineChoice) => {
    const content = readProjectContent();
    downloadProjectFile(content, projectName).catch(() => toast.error("Export failed. Please try again."));
    track("export_clicked", {
      engine: choice.engine,
      other_engine: choice.otherEngine,
      trigger: "menu",
      node_count: content.nodes.length,
      ...currentChoiceCounts(),
    });
  }, [projectName]);

  const doSave = useCallback(async (choice: EngineChoice) => {
    try {
      const content = readProjectContent();
      await downloadProjectFile(content, projectName);
      setSaveFlash("saved");
      track("export_clicked", {
        engine: choice.engine,
        other_engine: choice.otherEngine,
        trigger: "toolbar_save",
        node_count: content.nodes.length,
        ...currentChoiceCounts(),
      });
    } catch {
      setSaveFlash("error");
    } finally {
      setTimeout(() => setSaveFlash("idle"), 2000);
    }
  }, [projectName]);

  const openEnginePicker = useCallback((action: Exclude<PendingEngineAction, null>) => {
    setInitialEngineChoice(getLastEngineChoice() ?? { engine: "unity" });
    setPendingEngineAction(action);
    setEnginePickerOpen(true);
  }, []);

  const handleExport = useCallback(() => {
    if (shouldShowEnginePopup()) { openEnginePicker("export"); return; }
    doExport(getLastEngineChoice() ?? { engine: "other" });
  }, [doExport, openEnginePicker]);

  const handleSave = useCallback(() => {
    if (shouldShowEnginePopup()) { openEnginePicker("save"); return; }
    doSave(getLastEngineChoice() ?? { engine: "other" });
  }, [doSave, openEnginePicker]);

  // Ctrl/Cmd+S, as the Save tooltip and the Shortcuts list promise. Anywhere in
  // the editor, text fields included, instead of the browser's "Save page as".
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey || e.key.toLowerCase() !== "s") return;
      e.preventDefault();
      if (!e.repeat) handleSave();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSave]);

  const confirmEnginePicker = useCallback((choice: EngineChoice, dontShowAgain: boolean) => {
    setEnginePreference(choice, dontShowAgain);
    setEnginePickerOpen(false);
    if (pendingEngineAction === "export") doExport(choice);
    else if (pendingEngineAction === "save") doSave(choice);
    setPendingEngineAction(null);
  }, [pendingEngineAction, doExport, doSave]);

  const cancelEnginePicker = useCallback(() => {
    setEnginePickerOpen(false);
    setPendingEngineAction(null);
  }, []);

  const handleImportFile = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      e.target.value = "";
      try {
        const text = await readFileAsText(file);
        const result = parseGraphJson(text);
        if (!result.ok) { alert(`Import failed: ${result.error}`); return; }

        // Exports embed browser-only portraits as data URLs. A local project
        // moves them back into this browser's image storage (localStorage is
        // too small for them); a cloud project uploads them on its next save.
        const imported: ProjectContent = {
          nodes: result.nodes,
          edges: result.edges,
          variables: result.variables,
          characters: result.characters,
          quests: result.quests,
          chapters: result.chapters,
          settings: result.settings,
        };
        const content = useEditorStore.getState().currentProjectId
          ? imported
          : await storePortraitsLocally(imported);

        if (nodeCount > 0) {
          setPendingImport({ ...content, name: result.name });
        } else {
          applyProjectContent(content);
          if (result.name) setProjectName(result.name);
          track("project_created", { source: "import" });
        }
      } catch {
        alert("Failed to read the file.");
      }
    },
    [setProjectName, nodeCount],
  );

  const confirmImport = useCallback(() => {
    if (!pendingImport) return;
    const { name, ...content } = pendingImport;
    applyProjectContent(content);
    if (name) setProjectName(name);
    setPendingImport(null);
    track("project_created", { source: "import" });
  }, [pendingImport, setProjectName]);

  return {
    fileInputRef, saveFlash,
    pendingImport, setPendingImport, confirmImport,
    confirmClear, setConfirmClear,
    handleExport, handleSave, handleImportFile,
    enginePickerOpen, initialEngineChoice, confirmEnginePicker, cancelEnginePicker,
  };
}
