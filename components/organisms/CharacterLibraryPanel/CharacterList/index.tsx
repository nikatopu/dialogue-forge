"use client";

import { ChevronRight, Trash2 } from "lucide-react";
import cn from "classnames";
import { CharacterAvatar } from "@/components/atoms/CharacterAvatar";
import { usePortraitSrc } from "@/hooks/usePortraitSrc";
import type { ProjectCharacter } from "@/types";
import style from "./CharacterList.module.scss";

type CharacterListProps = {
  characters: ProjectCharacter[];
  /** Lines per character id. */
  usage: Record<string, number>;
  deleteConfirmId: string | null;
  onOpen: (id: string) => void;
  onRequestDelete: (id: string | null) => void;
  onConfirmDelete: (id: string) => void;
};

export function CharacterList({
  characters, usage, deleteConfirmId, onOpen, onRequestDelete, onConfirmDelete,
}: CharacterListProps) {
  return (
    <ul className={style.list}>
      {characters.map((c) => (
        <CharacterRow
          key={c.id}
          character={c}
          lines={usage[c.id] ?? 0}
          confirming={deleteConfirmId === c.id}
          onOpen={() => onOpen(c.id)}
          onRequestDelete={() => onRequestDelete(c.id)}
          onCancelDelete={() => onRequestDelete(null)}
          onConfirmDelete={() => onConfirmDelete(c.id)}
        />
      ))}
    </ul>
  );
}

type CharacterRowProps = {
  character: ProjectCharacter;
  lines: number;
  confirming: boolean;
  onOpen: () => void;
  onRequestDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
};

function CharacterRow({
  character, lines, confirming, onOpen, onRequestDelete, onCancelDelete, onConfirmDelete,
}: CharacterRowProps) {
  const src = usePortraitSrc(character.portrait);
  const name = character.name || "Unnamed character";

  if (confirming) {
    return (
      <li className={cn(style.row, style.rowDeleting)}>
        <div className={style.confirm}>
          <p className={style.confirmText}>
            Delete <strong>{name}</strong>?
            {lines > 0 && (
              <> {lines === 1 ? "1 line keeps" : `${lines} lines keep`} the name and shows a warning until you pick another character.</>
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

  return (
    <li className={style.row}>
      <button type="button" className={style.open} onClick={onOpen}>
        <CharacterAvatar name={character.name} color={character.color} src={src} size="sm" />
        <span className={style.info}>
          <span className={cn(style.name, !character.name && style.unnamed)}>{name}</span>
          <span className={style.meta}>
            <span>{lines === 0 ? "No lines" : lines === 1 ? "1 line" : `${lines} lines`}</span>
            {character.tags.slice(0, 2).map((t) => <span key={t} className={style.tag}>{t}</span>)}
            {character.tags.length > 2 && <span className={style.more}>+{character.tags.length - 2}</span>}
          </span>
        </span>
        <ChevronRight size={13} className={style.chevron} />
      </button>
      <button
        type="button"
        className={style.trash}
        onClick={onRequestDelete}
        aria-label={`Delete ${name}`}
      >
        <Trash2 size={12} />
      </button>
    </li>
  );
}
