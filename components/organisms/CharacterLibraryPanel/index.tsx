"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Users, X } from "lucide-react";
import cn from "classnames";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@/components/atoms/Button";
import { BottomSheet } from "@/components/atoms/BottomSheet";
import { ScrollArea } from "@/components/atoms/ScrollArea";
import { Separator } from "@/components/atoms/Separator";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { useIsMobile } from "@/hooks/useBreakpoint";
import { characterUsage, emotionsUsedBy, findCharacterByName, nameKey } from "@/lib/characters/library";
import { CharacterList } from "./CharacterList";
import { CharacterEditor } from "./CharacterEditor";
import style from "./CharacterLibraryPanel.module.scss";

/**
 * The project's cast: create, find, edit and delete characters. Docked in the
 * right column on desktop, a bottom sheet on mobile.
 */
export function CharacterLibraryPanel() {
  const { charactersPanelOpen: open, setCharactersPanelOpen, editingId, setEditingId } =
    useEditorStore(useShallow((s) => ({
      charactersPanelOpen: s.charactersPanelOpen,
      setCharactersPanelOpen: s.setCharactersPanelOpen,
      editingId: s.editingCharacterId,
      setEditingId: s.setEditingCharacterId,
    })));
  const { characters, requireVoLineIds, addCharacter, updateCharacter, removeCharacter, setProjectSettings } =
    useGraphStore(useShallow((s) => ({
      characters: s.characters,
      requireVoLineIds: !!s.settings.requireVoLineIds,
      addCharacter: s.addCharacter,
      updateCharacter: s.updateCharacter,
      removeCharacter: s.removeCharacter,
      setProjectSettings: s.setProjectSettings,
    })));
  // Shallow-compared, so dragging nodes around doesn't re-render the panel.
  const usage = useGraphStore(useShallow((s) => Object.fromEntries(characterUsage(s.nodes))));
  const isMobile = useIsMobile();

  const [search, setSearch] = useState("");
  const [createdId, setCreatedId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const editing = editingId ? characters.find((c) => c.id === editingId) : undefined;
  const emotionsInUse = useGraphStore(useShallow((s) => (editingId ? emotionsUsedBy(editingId, s.nodes) : [])));

  const query = nameKey(search);
  const filtered = [...characters]
    .sort((a, b) => a.name.localeCompare(b.name))
    .filter((c) => !query
      || nameKey(c.name).includes(query)
      || c.tags.some((t) => nameKey(t).includes(query))
      || nameKey(c.description).includes(query));

  function close() {
    setCharactersPanelOpen(false);
    setEditingId(null);
    setCreating(false);
  }

  function create() {
    const name = newName.trim();
    setCreating(false);
    setNewName("");
    if (!name) return;
    const existing = findCharacterByName(characters, name);
    const id = existing?.id ?? addCharacter({ name });
    setEditingId(id);
    setCreatedId(existing ? null : id);
    setSearch("");
  }

  function confirmDelete(id: string) {
    removeCharacter(id);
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
        <div className={style.headerIcon}><Users size={13} className={style.headerIconGlyph} /></div>
        <span className={style.headerTitle}>Characters</span>
        {characters.length > 0 && <span className={style.headerCount}>{characters.length}</span>}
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
        <Button variant="ghost" size="icon-sm" className={style.closeBtn} onClick={close} aria-label="Close characters panel">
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
        placeholder="Name the new character"
        className={style.createInput}
        aria-label="New character name"
      />
      <Button size="sm" onClick={create} disabled={!newName.trim()} className={style.createBtn}>Add</Button>
    </div>
  );

  const list = (
    <>
      {createRow}
      {characters.length === 0 && !creating && (
        <div className={style.emptyState}>
          <div className={style.emptyIcon}><Users size={24} className={style.emptyIconGlyph} /></div>
          <p className={style.emptyTitle}>No characters yet</p>
          <p className={style.emptySubtitle}>
            Build your cast once: name, colour, portraits and voice. Every line picks its speaker from here.
          </p>
          <Button size="sm" onClick={() => setCreating(true)} className={style.emptyBtn}>
            <Plus size={12} /> Add your first character
          </Button>
        </div>
      )}
      {filtered.length > 0 && (
        <CharacterList
          characters={filtered}
          usage={usage}
          deleteConfirmId={deleteConfirm}
          onOpen={(id) => { setEditingId(id); setCreatedId(null); setDeleteConfirm(null); }}
          onRequestDelete={setDeleteConfirm}
          onConfirmDelete={confirmDelete}
        />
      )}
      {query && filtered.length === 0 && characters.length > 0 && (
        <p className={style.noResults}>No characters match &ldquo;{search}&rdquo;</p>
      )}
      {characters.length > 0 && (
        <label className={style.setting}>
          <input
            type="checkbox"
            checked={requireVoLineIds}
            onChange={(e) => setProjectSettings({ requireVoLineIds: e.target.checked })}
          />
          <span>
            <span className={style.settingTitle}>Require a VO line ID on every line</span>
            <span className={style.settingHint}>Lines without one show in the validation bar.</span>
          </span>
        </label>
      )}
    </>
  );

  const body = editing ? (
    <CharacterEditor
      key={editing.id}
      character={editing}
      lines={usage[editing.id] ?? 0}
      emotionsInUse={emotionsInUse}
      duplicateName={!!editing.name && characters.some((c) => c.id !== editing.id && nameKey(c.name) === nameKey(editing.name))}
      autoFocusName={createdId === editing.id}
      onChange={(patch) => updateCharacter(editing.id, patch)}
      onBack={() => setEditingId(null)}
      onDelete={() => confirmDelete(editing.id)}
    />
  ) : list;

  const searchBox = !editing && characters.length > 0 && (
    <div className={style.searchArea}>
      <Search size={12} className={style.searchIcon} />
      <input
        placeholder="Search name, tag or description…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={style.searchInput}
        aria-label="Search characters"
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
      aria-label="Characters"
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
