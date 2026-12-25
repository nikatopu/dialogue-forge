"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Workflow,
  Save,
  Play,
  Download,
  Undo2,
  Redo2,
  Check,
  AlertCircle,
  User,
  AlignLeft,
} from "lucide-react";
import { Separator } from "@/components/atoms/Separator";
import { useEditorStore } from "@/store/useEditorStore";
import { useGraphStore } from "@/store/useGraphStore";
import { useProjectStore } from "@/store/useProjectStore";
import { ConfirmModal } from "@/components/organisms/ConfirmModal";
import { EnginePickerModal } from "@/components/organisms/EnginePickerModal";
import { SignInModal } from "@/components/organisms/SignInModal";
import { UserMenu, SignInButton } from "@/components/organisms/UserMenu";
import { ProfileSheet } from "@/components/organisms/ProfileSheet";
import { clearProjectContent } from "@/store/projectContent";
import { track } from "@/lib/analytics";
import { choiceCounts } from "@/lib/analytics/funnel";
import cn from "classnames";
import { useTopBarActions } from "./useTopBarActions";
import { ToolbarButton } from "./ToolbarButton";
import { ProjectNameField } from "./ProjectNameField";
import { MoreMenu } from "./MoreMenu";
import { AutosaveIndicator } from "./AutosaveIndicator";
import style from "./TopBar.module.scss";
import { useShallow } from "zustand/react/shallow";

export function TopBar() {
  const {
    autosaveStatus,
    setPreviewOpen,
    setSettingsOpen,
    openTimeline,
  } = useEditorStore(
    useShallow((s) => ({
      autosaveStatus: s.autosaveStatus,
      setPreviewOpen: s.setPreviewOpen,
      setSettingsOpen: s.setSettingsOpen,
      openTimeline: s.openTimeline,
    })),
  );
  // Counts, not the arrays: the bar re-renders when they change, not on every edit.
  const undo = useGraphStore((s) => s.undo);
  const redo = useGraphStore((s) => s.redo);
  const canUndo = useGraphStore((s) => s.past.length > 0);
  const canRedo = useGraphStore((s) => s.future.length > 0);
  const nodeCount = useGraphStore((s) => s.nodes.length);
  const {
    user,
    isAuthLoading,
  } = useProjectStore(
    useShallow((s) => ({
      user: s.user,
      isAuthLoading: s.isAuthLoading,
    })),
  );
  const [signInOpen, setSignInOpen] = useState(false);
  const [profileSheetOpen, setProfileSheetOpen] = useState(false);

  const {
    fileInputRef,
    saveFlash,
    pendingImport,
    setPendingImport,
    confirmImport,
    confirmClear,
    setConfirmClear,
    handleExport,
    handleSave,
    handleImportFile,
    enginePickerOpen,
    initialEngineChoice,
    confirmEnginePicker,
    cancelEnginePicker,
  } = useTopBarActions();

  function openPreview() {
    const { nodes, edges } = useGraphStore.getState();
    track("preview_run", { surface: "toolbar", node_count: nodes.length, ...choiceCounts(nodes, edges) });
    setPreviewOpen(true);
  }

  const SaveIcon =
    saveFlash === "saved" ? Check : saveFlash === "error" ? AlertCircle : Save;
  const saveFlashClass = cn(
    saveFlash === "saved" && style.saveFlashSaved,
    saveFlash === "error" && style.saveFlashError,
  );

  return (
    <header className={style.header}>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,.forge.json"
        className={style.hiddenInput}
        aria-label="Import JSON file"
        onChange={handleImportFile}
      />

      <Link href="/?stay=1" className={style.brand}>
        <div className={style.brandInner}>
          <div className={style.logo}>
            <Workflow size={14} className={style.logoIcon} />
          </div>
          <span className={style.brandName}>Dialogue Forge</span>
        </div>
      </Link>

      <div className={style.center}>
        <ProjectNameField />
      </div>

      <div className={style.actions}>
        <ToolbarButton
          icon={Undo2}
          tooltip="Undo (Ctrl+Z)"
          onClick={undo}
          disabled={!canUndo}
        />
        <ToolbarButton
          icon={Redo2}
          tooltip="Redo (Ctrl+Y)"
          onClick={redo}
          disabled={!canRedo}
        />
        <Separator
          orientation="vertical"
          className={cn(style.vSep, style.desktopOnly)}
        />
        <ToolbarButton
          icon={SaveIcon}
          tooltip={saveFlash === "saved" ? "Saved!" : "Save (Ctrl+S)"}
          onClick={handleSave}
          className={cn(style.desktopOnly, saveFlashClass)}
        />
        <Separator
          orientation="vertical"
          className={cn(style.vSepWide, style.desktopOnly)}
        />

        <button
          type="button"
          className={style.previewBtn}
          onClick={openPreview}
        >
          <Play size={12} className={style.previewIcon} />
          Preview
        </button>

        <MoreMenu
          onTimeline={() => openTimeline()}
          onImport={() => fileInputRef.current?.click()}
          onExport={handleExport}
          onSettings={() => setSettingsOpen(true)}
          onClearWorkspace={() => setConfirmClear(true)}
          nodesCount={nodeCount}
        />

        <ToolbarButton
          icon={AlignLeft}
          tooltip="Timeline"
          onClick={() => openTimeline()}
          disabled={nodeCount === 0}
          className={style.mobileOnly}
        />
        <ToolbarButton
          icon={SaveIcon}
          tooltip="Save"
          onClick={handleSave}
          className={cn(style.mobileOnly, saveFlashClass)}
        />
        <ToolbarButton
          icon={Download}
          tooltip="Export JSON"
          onClick={handleExport}
          className={style.mobileOnly}
        />

        <AutosaveIndicator status={autosaveStatus} />

        <Separator
          orientation="vertical"
          className={cn(style.vSep, style.desktopOnly)}
        />

        {!isAuthLoading && (
          <>
            <div className={style.desktopOnly}>
              {user ? (
                <UserMenu onSettings={() => setSettingsOpen(true)} />
              ) : (
                <SignInButton onClick={() => setSignInOpen(true)} />
              )}
            </div>
            <button
              type="button"
              className={style.mobileAccountBtn}
              onClick={() => setProfileSheetOpen(true)}
              aria-label="Account"
            >
              {user?.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- a Google/GitHub avatar URL; next/image would put each one through Vercel's billed image optimisation
                <img
                  src={user.avatarUrl}
                  alt=""
                  className={style.mobileAvatar}
                />
              ) : (
                <User size={16} />
              )}
            </button>
          </>
        )}
      </div>

      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
      <ProfileSheet
        open={profileSheetOpen}
        onClose={() => setProfileSheetOpen(false)}
        onSettings={() => setSettingsOpen(true)}
        onSignIn={() => setSignInOpen(true)}
      />
      <ConfirmModal
        open={pendingImport !== null}
        title="Replace current project?"
        message="Importing this file will replace your existing nodes and edges. Make sure you've exported anything you want to keep."
        confirmLabel="Import & replace"
        onConfirm={confirmImport}
        onCancel={() => setPendingImport(null)}
      />
      <ConfirmModal
        open={confirmClear}
        title="Clear workspace?"
        message="This will permanently delete all nodes, edges, characters, quests, chapters, variables and undo history. This cannot be undone."
        confirmLabel="Delete everything"
        onConfirm={() => {
          clearProjectContent();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />
      <EnginePickerModal
        open={enginePickerOpen}
        initialChoice={initialEngineChoice}
        onConfirm={confirmEnginePicker}
        onCancel={cancelEnginePicker}
      />
    </header>
  );
}
