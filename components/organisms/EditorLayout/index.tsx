"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import cn from "classnames";
import { childVariant } from "@/lib/motionVariants";
import { PanelRail } from "@/components/atoms/PanelRail";
import { TopBar } from "@/components/organisms/TopBar";
import { Sidebar } from "@/components/organisms/Sidebar";
import { InspectorPanel } from "@/components/organisms/InspectorPanel";
import { MobileToolbar } from "@/components/organisms/MobileToolbar";
import { MobileNodeSheet } from "@/components/organisms/MobileNodeSheet";
import { GraphCanvas } from "@/components/organisms/GraphCanvas";
import { ValidationBar } from "@/components/organisms/ValidationBar";
import { PreviewModal } from "@/components/organisms/PreviewModal";
import { SettingsPanel } from "@/components/organisms/SettingsPanel";
import { WhatsNewModal } from "@/components/organisms/WhatsNewModal";
import { VariablesPanel } from "@/components/organisms/VariablesPanel";
import { CharacterLibraryPanel } from "@/components/organisms/CharacterLibraryPanel";
import { QuestsPanel } from "@/components/organisms/QuestsPanel";
import { QuestMap } from "@/components/organisms/QuestMap";
import { TimelineView } from "@/components/organisms/TimelineView";
import { useGraphStore } from "@/store/useGraphStore";
import { useValidationStore } from "@/store/useValidationStore";
import { useEditorStore } from "@/store/useEditorStore";
import { useVariableStore } from "@/store/useVariableStore";
import { validateGraph } from "@/lib/validate";
import { useIsMobile } from "@/hooks/useBreakpoint";
import { useCloudSync } from "@/hooks/useCloudSync";
import { useActivationTracking } from "./useActivationTracking";
import { useDemoLaunch } from "./useDemoLaunch";
import { useProjectStore } from "@/store/useProjectStore";
import style from "./EditorLayout.module.scss";
import { useShallow } from "zustand/react/shallow";

export function EditorLayout() {
  const setIssues = useValidationStore((s) => s.setIssues);
  const {
    previewOpen,
    setPreviewOpen,
    setMobileInspectorOpen,
    sidebarOpen,
    toggleSidebar,
    inspectorOpen,
    toggleInspector,
    setInspectorOpen,
    variablesPanelOpen,
    setVariablesPanelOpen,
    charactersPanelOpen,
    setCharactersPanelOpen,
    questsPanelOpen,
    setQuestsPanelOpen,
  } = useEditorStore(
    useShallow((s) => ({
      previewOpen: s.previewOpen,
      setPreviewOpen: s.setPreviewOpen,
      setMobileInspectorOpen: s.setMobileInspectorOpen,
      sidebarOpen: s.sidebarOpen,
      toggleSidebar: s.toggleSidebar,
      inspectorOpen: s.inspectorOpen,
      toggleInspector: s.toggleInspector,
      setInspectorOpen: s.setInspectorOpen,
      variablesPanelOpen: s.variablesPanelOpen,
      setVariablesPanelOpen: s.setVariablesPanelOpen,
      charactersPanelOpen: s.charactersPanelOpen,
      setCharactersPanelOpen: s.setCharactersPanelOpen,
      questsPanelOpen: s.questsPanelOpen,
      setQuestsPanelOpen: s.setQuestsPanelOpen,
    })),
  );
  const variables = useVariableStore((s) => s.variables);
  const isMobile = useIsMobile();
  const { initAuth } = useProjectStore(useShallow((s) => ({ initAuth: s.initAuth })));

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  useCloudSync();
  useDemoLaunch();
  useActivationTracking();

  useEffect(() => {
    const run = ({ nodes, edges, characters, settings, quests, chapters }: ReturnType<typeof useGraphStore.getState>) =>
      setIssues(validateGraph(nodes, edges, variables, { characters, settings, quests, chapters }));
    run(useGraphStore.getState());
    return useGraphStore.subscribe(run);
  }, [setIssues, variables]);

  /*
   * Picking something to inspect pulls the inspector open: the sheet on a
   * phone (nodes only), the panel on desktop. Keyed only on the selection —
   * reacting to `inspectorOpen` too would fight the user, snapping the panel
   * back open the moment they closed it with a node still selected. A store
   * subscription rather than a selector, so a new selection doesn't
   * re-render the whole editor from here.
   */
  useEffect(() => {
    const open = ({ selectedNodeId, selectedEdgeId }: ReturnType<typeof useEditorStore.getState>) => {
      if (isMobile) {
        if (selectedNodeId) setMobileInspectorOpen(true);
      } else if (selectedNodeId || selectedEdgeId) {
        setInspectorOpen(true);
      }
    };
    open(useEditorStore.getState());
    return useEditorStore.subscribe((state, prev) => {
      if (state.selectedNodeId !== prev.selectedNodeId || state.selectedEdgeId !== prev.selectedEdgeId) open(state);
    });
  }, [isMobile, setMobileInspectorOpen, setInspectorOpen]);

  return (
    <div className={style.container}>
      {/* Header stays outside the content's motion — it only inherits
          PageTransition's fade, it never translates. */}
      <TopBar />

      <div className={style.body}>
        <motion.div variants={childVariant} initial="hidden" animate="visible">
          <Sidebar />
        </motion.div>
        {!isMobile && (
          <PanelRail
            side="left"
            open={sidebarOpen}
            onToggle={toggleSidebar}
            label="Sidebar"
          />
        )}

        <motion.div
          className={cn(style.canvasWrapper, isMobile && style.mobileOffset)}
          variants={childVariant}
          initial="hidden"
          animate="visible"
        >
          <GraphCanvas />
        </motion.div>

        {!isMobile && (
          <motion.div
            className={style.rightGutter}
            variants={childVariant}
            initial="hidden"
            animate="visible"
          >
            <PanelRail
              side="right"
              open={inspectorOpen}
              onToggle={toggleInspector}
              label="Inspector"
            />
            <PanelRail
              side="right"
              open={charactersPanelOpen}
              onToggle={() => setCharactersPanelOpen(!charactersPanelOpen)}
              label="Characters"
            />
            <PanelRail
              side="right"
              open={questsPanelOpen}
              onToggle={() => setQuestsPanelOpen(!questsPanelOpen)}
              label="Quests"
            />
            <PanelRail
              side="right"
              open={variablesPanelOpen}
              onToggle={() => setVariablesPanelOpen(!variablesPanelOpen)}
              label="Variables"
            />
          </motion.div>
        )}

        {isMobile ? (
          <>
            <InspectorPanel />
            <CharacterLibraryPanel />
            <QuestsPanel />
            <VariablesPanel />
          </>
        ) : (
          <motion.div
            className={style.rightDock}
            initial={false}
            animate={{ width: inspectorOpen || charactersPanelOpen || questsPanelOpen || variablesPanelOpen ? 300 : 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <InspectorPanel />
            <CharacterLibraryPanel />
            <QuestsPanel />
            <VariablesPanel />
          </motion.div>
        )}
      </div>

      {!isMobile && (
        <motion.div variants={childVariant} initial="hidden" animate="visible">
          <ValidationBar />
        </motion.div>
      )}

      {isMobile && (
        <>
          <MobileToolbar />
          <MobileNodeSheet />
        </>
      )}

      <PreviewModal open={previewOpen} onClose={() => setPreviewOpen(false)} />
      <QuestMap />
      <TimelineView />
      <SettingsPanel />
      <WhatsNewModal />
    </div>
  );
}
