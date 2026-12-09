"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Plus, ScrollText, Search, Trash2, X } from "lucide-react";
import cn from "classnames";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@/components/atoms/Button";
import { BottomSheet } from "@/components/atoms/BottomSheet";
import { ScrollArea } from "@/components/atoms/ScrollArea";
import { Separator } from "@/components/atoms/Separator";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { useIsMobile } from "@/hooks/useBreakpoint";
import { questUsage } from "@/lib/quests";
import type { ProjectQuest } from "@/types";
import { QuestEditor } from "./QuestEditor";
import style from "./QuestsPanel.module.scss";

const key = (s: string) => s.trim().toLowerCase();

function plural(n: number, one: string, many: string) {
  return n === 1 ? `1 ${one}` : `${n} ${many}`;
}

/**
 * The project's quests: create, find, edit and delete them. Docked in the
 * right column on desktop, a bottom sheet on mobile.
 */
export function QuestsPanel() {
  const { open, setOpen, editingId, setEditingId } = useEditorStore(useShallow((s) => ({
    open: s.questsPanelOpen,
    setOpen: s.setQuestsPanelOpen,
    editingId: s.editingQuestId,
    setEditingId: s.setEditingQuestId,
  })));
  const { quests, addQuest, updateQuest, removeQuest } = useGraphStore(useShallow((s) => ({
    quests: s.quests,
    addQuest: s.addQuest,
    updateQuest: s.updateQuest,
    removeQuest: s.removeQuest,
  })));
  // "setters:checks" per quest: a string, so dragging nodes doesn't re-render the panel.
  const usage = useGraphStore(useShallow((s) => Object.fromEntries(
    [...questUsage(s.nodes, s.edges)].map(([id, u]) => [id, `${u.setters.length}:${u.checks.length}`]),
  )));
  const isMobile = useIsMobile();

  const [search, setSearch] = useState("");
  const [createdId, setCreatedId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const editing = editingId ? quests.find((q) => q.id === editingId) : undefined;
  const counts = (id: string) => {
    const [setters = 0, checks = 0] = (usage[id] ?? "0:0").split(":").map(Number);
    return { setters, checks, total: setters + checks };
  };

  const query = key(search);
  const filtered = quests.filter((q) => !query || key(q.name).includes(query) || key(q.description).includes(query));

  function close() {
    setOpen(false);
    setEditingId(null);
    setCreating(false);
  }

  function create() {
    const name = newName.trim();
    setCreating(false);
    setNewName("");
    if (!name) return;
    const existing = quests.find((q) => key(q.name) === key(name));
    const id = existing?.id ?? addQuest({ name });
    setEditingId(id);
    setCreatedId(existing ? null : id);
    setSearch("");
  }

  function confirmDelete(id: string) {
    removeQuest(id);
    setDeleteConfirm(null);
    if (editingId === id) setEditingId(null);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "Escape" || e.defaultPrevented) return;
    e.preventDefault();
    if (deleteConfirm) setDeleteConfirm(null);
    else if (creating) setCreating(false);
    else if (editing) setEditingId(null);
    else close();
  }

  const header = (
    <div className={style.header}>
      <div className={style.headerLeft}>
        <div className={style.headerIcon}><ScrollText size={13} className={style.headerIconGlyph} /></div>
        <span className={style.headerTitle}>Quests</span>
        {quests.length > 0 && <span className={style.headerCount}>{quests.length}</span>}
      </div>
      <div className={style.headerRight}>
        <Button
          variant="ghost"
          size="sm"
          className={style.newBtn}
          onClick={() => { setEditingId(null); setCreating(true); }}
          disabled={creating}
        >
          <Plus size={12} /> New
        </Button>
        <Button variant="ghost" size="icon-sm" className={style.closeBtn} onClick={close} aria-label="Close quests panel">
          <X size={14} />
        </Button>
      </div>
    </div>
  );

  const createRow = creating && (
    <div className={style.createRow}>
      <input
        autoFocus
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") { e.preventDefault(); create(); }
          if (e.key === "Escape") { e.preventDefault(); setCreating(false); setNewName(""); }
        }}
        placeholder="Name the new quest"
        className={style.createInput}
        aria-label="New quest name"
      />
      <Button size="sm" onClick={create} disabled={!newName.trim()} className={style.createBtn}>Add</Button>
    </div>
  );

  const list = (
    <>
      {createRow}
      {quests.length === 0 && !creating && (
        <div className={style.emptyState}>
          <div className={style.emptyIcon}><ScrollText size={24} className={style.emptyIconGlyph} /></div>
          <p className={style.emptyTitle}>No quests yet</p>
          <p className={style.emptySubtitle}>
            A quest is a list of stages. Set Variable nodes move it along, and choices can check how far it got.
          </p>
          <Button size="sm" onClick={() => setCreating(true)} className={style.emptyBtn}>
            <Plus size={12} /> Add your first quest
          </Button>
        </div>
      )}
      {filtered.length > 0 && (
        <ul className={style.list}>
          {filtered.map((q) => (
            <QuestRow
              key={q.id}
              quest={q}
              {...counts(q.id)}
              confirming={deleteConfirm === q.id}
              onOpen={() => { setEditingId(q.id); setCreatedId(null); setDeleteConfirm(null); }}
              onRequestDelete={() => setDeleteConfirm(q.id)}
              onCancelDelete={() => setDeleteConfirm(null)}
              onConfirmDelete={() => confirmDelete(q.id)}
            />
          ))}
        </ul>
      )}
      {query && filtered.length === 0 && quests.length > 0 && (
        <p className={style.noResults}>No quests match &ldquo;{search}&rdquo;</p>
      )}
    </>
  );

  const body = editing ? (
    <QuestEditor
      key={editing.id}
      quest={editing}
      uses={counts(editing.id).total}
      duplicateName={!!editing.name && quests.some((q) => q.id !== editing.id && key(q.name) === key(editing.name))}
      autoFocusName={createdId === editing.id}
      onChange={(patch) => updateQuest(editing.id, patch)}
      onBack={() => setEditingId(null)}
      onDelete={() => confirmDelete(editing.id)}
    />
  ) : list;

  const searchBox = !editing && quests.length > 0 && (
    <div className={style.searchArea}>
      <Search size={12} className={style.searchIcon} />
      <input
        placeholder="Search quests…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={style.searchInput}
        aria-label="Search quests"
      />
      {search && (
        <button type="button" onClick={() => setSearch("")} className={style.clearBtn} aria-label="Clear search">
          <X size={10} />
        </button>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <BottomSheet open={open} onClose={close} size="full">
        <div className={style.sheet} onKeyDown={onKeyDown}>
          {header}
          <Separator className={style.headerSeparator} />
          {searchBox}
          <div className={style.body}>{body}</div>
        </div>
      </BottomSheet>
    );
  }

  return (
    <motion.aside
      initial={false}
      // Height inside the right dock; the dock itself owns the horizontal collapse.
      animate={{ flexGrow: open ? 1.5 : 0, opacity: open ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
      className={cn(style.panel, open && style.panelOpen)}
      inert={!open}
      onKeyDown={onKeyDown}
      aria-label="Quests"
    >
      {header}
      <Separator className={style.headerSeparator} />
      {searchBox}
      <ScrollArea className={style.scroll}>
        <div className={style.body}>{body}</div>
      </ScrollArea>
    </motion.aside>
  );
}

type QuestRowProps = {
  quest: ProjectQuest;
  setters: number;
  checks: number;
  total: number;
  confirming: boolean;
  onOpen: () => void;
  onRequestDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
};

function QuestRow({
  quest, setters, checks, total, confirming, onOpen, onRequestDelete, onCancelDelete, onConfirmDelete,
}: QuestRowProps) {
  const name = quest.name || "Unnamed quest";

  if (confirming) {
    return (
      <li className={cn(style.row, style.rowDeleting)}>
        <div className={style.confirm}>
          <p className={style.confirmText}>
            Delete <strong>{name}</strong>?
            {total > 0 && (
              <> {total === 1 ? "The node or choice that uses it shows" : `The ${total} nodes and choices that use it show`} an error until you change {total === 1 ? "it" : "them"}.</>
            )}
          </p>
          <div className={style.confirmActions}>
            <button type="button" className={style.cancelBtn} onClick={onCancelDelete} autoFocus>Cancel</button>
            <button type="button" className={style.deleteBtn} onClick={onConfirmDelete}>Delete</button>
          </div>
        </div>
      </li>
    );
  }

  const endings = quest.stages.filter((s) => s.outcome).length;
  const used = [
    setters > 0 && plural(setters, "node", "nodes"),
    checks > 0 && plural(checks, "choice", "choices"),
  ].filter(Boolean).join(", ");
  const usedTitle = [
    setters > 0 && `Moved by ${plural(setters, "Set Variable node", "Set Variable nodes")}`,
    checks > 0 && `checked by ${plural(checks, "choice", "choices")}`,
  ].filter(Boolean).join(", ");
  return (
    <li className={style.row}>
      <button type="button" className={style.open} onClick={onOpen} title={usedTitle || undefined}>
        <span className={style.info}>
          <span className={cn(style.name, !quest.name && style.unnamed)}>{name}</span>
          <span className={style.meta}>
            <span>{plural(quest.stages.length, "stage", "stages")}</span>
            {endings === 0 && quest.stages.length > 0 && <span className={style.metaWarn}>no ending</span>}
            <span className={style.dot}>·</span>
            <span>{used || "Not used yet"}</span>
          </span>
        </span>
        <ChevronRight size={13} className={style.chevron} />
      </button>
      <button type="button" className={style.trash} onClick={onRequestDelete} aria-label={`Delete ${name}`}>
        <Trash2 size={12} />
      </button>
    </li>
  );
}
