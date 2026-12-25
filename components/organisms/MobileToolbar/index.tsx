"use client";

import {
  Plus,
  PanelLeft,
  Search,
  Play,
  Layers,
  ScrollText,
  Settings,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEditorStore } from "@/store/useEditorStore";
import { useGraphStore } from "@/store/useGraphStore";
import { track } from "@/lib/analytics";
import { choiceCounts } from "@/lib/analytics/funnel";
import cn from "classnames";
import style from "./MobileToolbar.module.scss";
import { useShallow } from "zustand/react/shallow";

interface ToolBtn {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
  primary?: boolean;
  active?: boolean;
}

export function MobileToolbar() {
  const {
    sidebarOpen,
    setSidebarOpen,
    mobileInspectorOpen,
    setMobileInspectorOpen,
    setNodeSheetOpen,
    setPreviewOpen,
    searchOpen,
    setSearchOpen,
    setSettingsOpen,
    selectedNodeId,
    variablesPanelOpen,
    setVariablesPanelOpen,
    charactersPanelOpen,
    setCharactersPanelOpen,
    questsPanelOpen,
    setQuestsPanelOpen,
  } = useEditorStore(
    useShallow((s) => ({
      sidebarOpen: s.sidebarOpen,
      setSidebarOpen: s.setSidebarOpen,
      mobileInspectorOpen: s.mobileInspectorOpen,
      setMobileInspectorOpen: s.setMobileInspectorOpen,
      setNodeSheetOpen: s.setNodeSheetOpen,
      setPreviewOpen: s.setPreviewOpen,
      searchOpen: s.searchOpen,
      setSearchOpen: s.setSearchOpen,
      setSettingsOpen: s.setSettingsOpen,
      selectedNodeId: s.selectedNodeId,
      variablesPanelOpen: s.variablesPanelOpen,
      setVariablesPanelOpen: s.setVariablesPanelOpen,
      charactersPanelOpen: s.charactersPanelOpen,
      setCharactersPanelOpen: s.setCharactersPanelOpen,
      questsPanelOpen: s.questsPanelOpen,
      setQuestsPanelOpen: s.setQuestsPanelOpen,
    })),
  );

  // One overlay at a time on a phone.
  const showOnly = (panel: "cast" | "quests" | "vars") => {
    setCharactersPanelOpen(panel === "cast" && !charactersPanelOpen);
    setQuestsPanelOpen(panel === "quests" && !questsPanelOpen);
    setVariablesPanelOpen(panel === "vars" && !variablesPanelOpen);
  };

  const buttons: ToolBtn[] = [
    {
      icon: PanelLeft,
      label: "Nodes",
      onClick: () => setSidebarOpen(!sidebarOpen),
      active: sidebarOpen,
    },
    {
      icon: Search,
      label: "Search",
      onClick: () => setSearchOpen(!searchOpen),
    },
    {
      icon: Play,
      label: "Preview",
      onClick: () => {
        const { nodes, edges } = useGraphStore.getState();
        track("preview_run", {
          surface: "mobile",
          node_count: nodes.length,
          ...choiceCounts(nodes, edges),
        });
        setPreviewOpen(true);
      },
    },
    {
      icon: Plus,
      label: "Add",
      onClick: () => setNodeSheetOpen(true),
      primary: true,
    },
    {
      icon: Layers,
      label: "Inspector",
      onClick: () => setMobileInspectorOpen(!mobileInspectorOpen),
      active: mobileInspectorOpen && !!selectedNodeId,
    },
    {
      icon: Users,
      label: "Cast",
      onClick: () => showOnly("cast"),
      active: charactersPanelOpen,
    },
    {
      icon: ScrollText,
      label: "Quests",
      onClick: () => showOnly("quests"),
      active: questsPanelOpen,
    },
    {
      icon: SlidersHorizontal,
      label: "Vars",
      onClick: () => showOnly("vars"),
      active: variablesPanelOpen,
    },
    { icon: Settings, label: "Settings", onClick: () => setSettingsOpen(true) },
  ];

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 380, damping: 36, delay: 0.1 }}
      className={style.toolbar}
    >
      <div className={style.content}>
        {buttons.map((btn) => {
          const Icon = btn.icon;
          return (
            <button
              key={btn.label}
              type="button"
              onClick={btn.onClick}
              className={cn(
                style.btn,
                btn.primary && style.btnPrimary,
                btn.active && style.btnActive,
              )}
            >
              <Icon size={btn.primary ? 22 : 20} />
              <span className={style.label}>{btn.label}</span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
