"use client";

import { useId, useMemo, useState } from "react";
import { Check, ChevronDown, Plus, UserX, BookUser, RotateCcw } from "lucide-react";
import cn from "classnames";
import { CharacterAvatar } from "@/components/atoms/CharacterAvatar";
import { usePortraitSrc } from "@/hooks/usePortraitSrc";
import { findCharacterByName, nameKey } from "@/lib/characters/library";
import type { ProjectCharacter } from "@/types";
import style from "./CharacterPicker.module.scss";

type CharacterPickerProps = {
  characters: ProjectCharacter[];
  /** The line's `characterId`, if any. */
  value: string | undefined;
  /** The name stored on the line: shown when its character is missing or unlinked. */
  lineName: string;
  onSelect: (characterId: string | null) => void;
  /** Create a character with this name and assign it. */
  onCreate: (name: string) => void;
  /** Re-add a deleted character under its old id, relinking every line that used it. */
  onRestore: () => void;
  /** Open the character in the library. */
  onManage: (characterId: string) => void;
};

export function CharacterPicker({
  characters, value, lineName, onSelect, onCreate, onRestore, onManage,
}: CharacterPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const listId = useId();

  const current = value ? characters.find((c) => c.id === value) : undefined;
  const missing = !!value && !current;
  const unlinked = !value && lineName.trim() !== "";

  const sorted = useMemo(
    () => [...characters].sort((a, b) => a.name.localeCompare(b.name)),
    [characters],
  );
  const filtered = query.trim()
    ? sorted.filter((c) => nameKey(c.name).includes(nameKey(query)) || c.tags.some((t) => nameKey(t).includes(nameKey(query))))
    : sorted;
  const canCreate = query.trim() !== "" && !findCharacterByName(characters, query);

  // Rows: characters, then "create", then "no character". Keyboard moves over all of them.
  type Row = { kind: "character"; character: ProjectCharacter } | { kind: "create" } | { kind: "clear" };
  const rows: Row[] = [
    ...filtered.map((character) => ({ kind: "character" as const, character })),
    ...(canCreate ? [{ kind: "create" as const }] : []),
    ...(value ? [{ kind: "clear" as const }] : []),
  ];

  function close() {
    setOpen(false);
    setQuery("");
    setHighlight(0);
  }

  function choose(row: Row | undefined) {
    if (!row) return;
    if (row.kind === "character") onSelect(row.character.id);
    else if (row.kind === "create") onCreate(query.trim());
    else onSelect(null);
    close();
  }

  function toggle() {
    if (open) { close(); return; }
    setOpen(true);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") { e.preventDefault(); setHighlight((h) => Math.min(h + 1, rows.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHighlight((h) => Math.max(h - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); choose(rows[highlight]); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
  }

  const triggerName = current?.name ?? (lineName.trim() || "");

  return (
    <div className={style.container}>
      <button
        type="button"
        className={cn(style.trigger, open && style.triggerOpen, (missing || unlinked) && style.triggerWarn)}
        // While open, keep focus in the search box so its blur doesn't close
        // the list just before this click toggles it.
        onMouseDown={(e) => { if (open) e.preventDefault(); }}
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <SelectedAvatar character={current} name={triggerName} />
        <span className={cn(style.triggerName, !triggerName && style.placeholder)}>
          {triggerName || "Choose a character"}
        </span>
        <ChevronDown size={13} className={cn(style.chevron, open && style.chevronOpen)} />
      </button>

      {missing && !open && (
        <p className={style.notice}>
          {lineName ? <>&ldquo;{lineName}&rdquo; was removed from the library.</> : <>This line&apos;s character was removed.</>}
          <span className={style.noticeActions}>
            <button type="button" className={style.linkBtn} onClick={onRestore}>
              <RotateCcw size={10} /> Re-add
            </button>
            <button type="button" className={style.linkBtn} onClick={toggle}>Pick another</button>
          </span>
        </p>
      )}
      {unlinked && !open && (
        <p className={style.notice}>
          &ldquo;{lineName}&rdquo; isn&apos;t in the character library.
          <span className={style.noticeActions}>
            <button type="button" className={style.linkBtn} onClick={() => onCreate(lineName.trim())}>
              <Plus size={10} /> Add to library
            </button>
          </span>
        </p>
      )}

      {open && (
        <div className={style.panel}>
          <input
            autoFocus
            value={query}
            onChange={(e) => { setQuery(e.target.value); setHighlight(0); }}
            onKeyDown={onKeyDown}
            onBlur={close}
            placeholder={characters.length ? "Search or create…" : "Name a new character…"}
            className={style.search}
            role="combobox"
            aria-expanded
            aria-controls={listId}
          />
          <ul id={listId} role="listbox" className={style.list}>
            {rows.map((row, i) => (
              <li
                key={row.kind === "character" ? row.character.id : row.kind}
                role="option"
                aria-selected={i === highlight}
                className={cn(style.option, i === highlight && style.optionActive)}
                onMouseEnter={() => setHighlight(i)}
                // mousedown, not click: fires before the search input's blur.
                onMouseDown={(e) => { e.preventDefault(); choose(row); }}
              >
                {row.kind === "character" && (
                  <>
                    <OptionAvatar character={row.character} />
                    <span className={style.optionName}>{row.character.name || "Unnamed"}</span>
                    {row.character.id === value && <Check size={12} className={style.check} />}
                  </>
                )}
                {row.kind === "create" && (
                  <>
                    <span className={style.optionIcon}><Plus size={12} /></span>
                    <span className={style.optionName}>Create &ldquo;{query.trim()}&rdquo;</span>
                  </>
                )}
                {row.kind === "clear" && (
                  <>
                    <span className={style.optionIcon}><UserX size={12} /></span>
                    <span className={cn(style.optionName, style.muted)}>No character</span>
                  </>
                )}
              </li>
            ))}
            {rows.length === 0 && <li className={style.empty}>Type a name to create your first character.</li>}
          </ul>
        </div>
      )}

      {current && !open && (
        <button type="button" className={style.manage} onClick={() => onManage(current.id)}>
          <BookUser size={11} /> Edit {current.name || "character"} in the library
        </button>
      )}
    </div>
  );
}

function SelectedAvatar({ character, name }: { character?: ProjectCharacter; name: string }) {
  const src = usePortraitSrc(character?.portrait);
  return <CharacterAvatar name={name} color={character?.color} src={src} size="xs" />;
}

function OptionAvatar({ character }: { character: ProjectCharacter }) {
  const src = usePortraitSrc(character.portrait);
  return <CharacterAvatar name={character.name} color={character.color} src={src} size="xs" />;
}
