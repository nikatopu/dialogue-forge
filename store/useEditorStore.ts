"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { heldDraftName } from "./localDraft";
import type { Theme, ThemeMode, AutosaveStatus, ForgeNodeType, ActionType } from "@/types";

/** A kind of node to add: a type, and for an action node which action. */
export interface NodeKind {
  type: ForgeNodeType;
  actionType?: ActionType;
}

interface ContextMenuState {
  x: number;
  y: number;
  nodeId: string;
}

interface EditorStore {
  /* UI state */
  sidebarOpen: boolean;
  inspectorOpen: boolean;
  selectedNodeId: string | null;
  projectName: string;
  theme: Theme;
  /** Light/dark axis, independent of `theme`. Defaults to dark. */
  mode: ThemeMode;
  contextMenu: ContextMenuState | null;
  previewOpen: boolean;
  searchOpen: boolean;
  settingsOpen: boolean;
  pickingJumpFor: string | null;
  /** Mobile: bottom sheet for creating new nodes */
  nodeSheetOpen: boolean;
  /** Mobile: whether the inspector bottom sheet is open */
  mobileInspectorOpen: boolean;
  /** Cloud: ID of the currently open cloud project (null = local draft) */
  currentProjectId: string | null;
  /** Cloud: autosave status indicator */
  autosaveStatus: AutosaveStatus;
  /** Currently selected edge ID (for edge inspector) */
  selectedEdgeId: string | null;
  /** Whether the Variables panel overlay is open */
  variablesPanelOpen: boolean;
  /** Whether the Character Library panel is open */
  charactersPanelOpen: boolean;
  /** The character open in the library's editor; null shows the list. */
  editingCharacterId: string | null;
  /** Whether the Quests panel is open (v1.6) */
  questsPanelOpen: boolean;
  /** The quest open in the Quests panel's editor; null shows the list. */
  editingQuestId: string | null;
  /**
   * Canvas filter (v1.6): a chapter id, NO_CHAPTER (lib/chapters) for flows
   * without one, or null to show everything. Not saved: a reload shows all.
   */
  chapterFilter: string | null;
  /** The quest whose map is open (v1.6); null when closed. */
  questMapId: string | null;
  /**
   * The Timeline view (v1.6): open, and the node it reads from (a start
   * node). null picks the selected start node or the first one.
   */
  timelineOpen: boolean;
  timelineStartId: string | null;
  /**
   * One-shot request to select a node and bring it into view, from outside the
   * canvas (the validation bar). The canvas consumes and clears it.
   */
  focusNodeId: string | null;
  /**
   * One-shot request from outside the canvas (the sidebar's "+" button) to
   * add a node. The canvas owns the React Flow viewport, so it consumes the
   * request, places the node in view, and clears it.
   */
  pendingNodeAdd: NodeKind | null;

  /* Actions */
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setInspectorOpen: (open: boolean) => void;
  toggleInspector: () => void;
  setSelectedNodeId: (id: string | null) => void;
  setProjectName: (name: string) => void;
  setTheme: (theme: Theme) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setContextMenu: (menu: ContextMenuState | null) => void;
  setPreviewOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  setPickingJumpFor: (id: string | null) => void;
  setNodeSheetOpen: (open: boolean) => void;
  setMobileInspectorOpen: (open: boolean) => void;
  setCurrentProjectId: (id: string | null) => void;
  setAutosaveStatus: (status: AutosaveStatus) => void;
  setSelectedEdgeId: (id: string | null) => void;
  setVariablesPanelOpen: (open: boolean) => void;
  setCharactersPanelOpen: (open: boolean) => void;
  /** Open the library at this character's editor (from a node or a validation issue). */
  openCharacter: (id: string) => void;
  setEditingCharacterId: (id: string | null) => void;
  setQuestsPanelOpen: (open: boolean) => void;
  /** Open the Quests panel at this quest's editor (from a validation issue or a node). */
  openQuest: (id: string) => void;
  setEditingQuestId: (id: string | null) => void;
  setChapterFilter: (filter: string | null) => void;
  setQuestMapId: (id: string | null) => void;
  /** Open the Timeline, from this start node or (null) the default one. */
  openTimeline: (startId?: string | null) => void;
  closeTimeline: () => void;
  setTimelineStartId: (id: string | null) => void;
  setFocusNodeId: (id: string | null) => void;
  setPendingNodeAdd: (kind: NodeKind | null) => void;
}

export const useEditorStore = create<EditorStore>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      inspectorOpen: true,
      selectedNodeId: null,
      projectName: "Untitled Project",
      theme: "default",
      mode: "dark",
      contextMenu: null,
      previewOpen: false,
      searchOpen: false,
      settingsOpen: false,
      pickingJumpFor: null,
      nodeSheetOpen: false,
      mobileInspectorOpen: false,
      currentProjectId: null,
      autosaveStatus: "idle",
      selectedEdgeId: null,
      variablesPanelOpen: false,
      charactersPanelOpen: false,
      editingCharacterId: null,
      questsPanelOpen: false,
      editingQuestId: null,
      chapterFilter: null,
      questMapId: null,
      timelineOpen: false,
      timelineStartId: null,
      focusNodeId: null,
      pendingNodeAdd: null,

      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setInspectorOpen: (open) => set({ inspectorOpen: open }),
      toggleInspector: () => set((s) => ({ inspectorOpen: !s.inspectorOpen })),
      setSelectedNodeId: (id) => set({ selectedNodeId: id }),
      setProjectName: (name) => set({ projectName: name }),
      setTheme: (theme) => set({ theme }),
      setMode: (mode) => set({ mode }),
      toggleMode: () => set((s) => ({ mode: s.mode === "dark" ? "light" : "dark" })),
      setContextMenu: (menu) => set({ contextMenu: menu }),
      setPreviewOpen: (open) => set({ previewOpen: open }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      setSettingsOpen: (open) => set({ settingsOpen: open }),
      setPickingJumpFor: (id) => set({ pickingJumpFor: id }),
      setNodeSheetOpen: (open) => set({ nodeSheetOpen: open }),
      setMobileInspectorOpen: (open) => set({ mobileInspectorOpen: open }),
      setCurrentProjectId: (id) => set({ currentProjectId: id }),
      setAutosaveStatus: (status) => set({ autosaveStatus: status }),
      setSelectedEdgeId: (id) => set({ selectedEdgeId: id }),
      setVariablesPanelOpen: (open) => set({ variablesPanelOpen: open }),
      setCharactersPanelOpen: (open) => set({ charactersPanelOpen: open }),
      // On mobile the inspector is a full-height sheet: close it so the library shows.
      openCharacter: (id) =>
        set({ charactersPanelOpen: true, editingCharacterId: id, mobileInspectorOpen: false }),
      setEditingCharacterId: (id) => set({ editingCharacterId: id }),
      setQuestsPanelOpen: (open) => set({ questsPanelOpen: open }),
      openQuest: (id) => set({ questsPanelOpen: true, editingQuestId: id, mobileInspectorOpen: false }),
      setEditingQuestId: (id) => set({ editingQuestId: id }),
      setChapterFilter: (filter) => set({ chapterFilter: filter }),
      setQuestMapId: (id) => set({ questMapId: id }),
      openTimeline: (startId = null) => set({ timelineOpen: true, timelineStartId: startId, mobileInspectorOpen: false }),
      closeTimeline: () => set({ timelineOpen: false }),
      setTimelineStartId: (id) => set({ timelineStartId: id }),
      setFocusNodeId: (id) => set({ focusNodeId: id }),
      setPendingNodeAdd: (kind) => set({ pendingNodeAdd: kind }),
    }),
    {
      name: "dialogue-forge-ui",
      version: 3,
      migrate: (persisted, version) => {
        const s = persisted as Record<string, unknown>;
        if (version < 2 && (s.theme === "dark" || s.theme === "light" || !s.theme)) {
          s.theme = "default";
        }
        // v3 split the light/dark axis out of `theme`; everything before it was dark-only.
        if (version < 3 && s.mode !== "light") {
          s.mode = "dark";
        }
        return s;
      },
      // On a phone the sidebar is a drawer over the canvas, so every visit
      // starts with it closed; the saved value only applies on wider screens.
      merge: (persisted, current) => {
        const merged = { ...current, ...(persisted as Partial<EditorStore>) };
        if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) {
          merged.sidebarOpen = false;
        }
        return merged;
      },
      partialize: (s) => ({
        sidebarOpen: s.sidebarOpen,
        inspectorOpen: s.inspectorOpen,
        // While a cloud project is open, keep the local draft's name (B-09).
        projectName: heldDraftName() ?? s.projectName,
        theme: s.theme,
        mode: s.mode,
      }),
    }
  )
);
