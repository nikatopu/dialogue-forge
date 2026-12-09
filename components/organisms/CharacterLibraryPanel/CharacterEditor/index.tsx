"use client";

import { useState } from "react";
import { ArrowLeft, Mic, Trash2 } from "lucide-react";
import cn from "classnames";
import { PortraitField } from "@/components/organisms/PortraitField";
import { CHARACTER_COLORS } from "@/lib/characters/library";
import type { ProjectCharacter } from "@/types";
import { CommitField } from "@/components/atoms/CommitField";
import { TagInput } from "./TagInput";
import { EmotionPortraits } from "./EmotionPortraits";
import style from "./CharacterEditor.module.scss";

type CharacterEditorProps = {
  character: ProjectCharacter;
  /** Lines this character speaks. */
  lines: number;
  emotionsInUse: string[];
  /** Another character already has this name. */
  duplicateName: boolean;
  /** Focus the name field (a character that was just created). */
  autoFocusName?: boolean;
  onChange: (patch: Partial<Omit<ProjectCharacter, "id">>) => void;
  onBack: () => void;
  onDelete: () => void;
};

/** Edits one character. Every field saves on its own, as one undo step. */
export function CharacterEditor({
  character, lines, emotionsInUse, duplicateName, autoFocusName, onChange, onBack, onDelete,
}: CharacterEditorProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const custom = !CHARACTER_COLORS.some((c) => c.toLowerCase() === character.color.toLowerCase());

  return (
    <div className={style.editor}>
      <button type="button" className={style.back} onClick={onBack}>
        <ArrowLeft size={12} /> All characters
      </button>

      <PortraitField
        value={character.portrait}
        onChange={(portrait) => onChange({ portrait })}
        name={character.name}
        color={character.color}
        emptyHint="Default portrait, shown on every line."
        size="xl"
      />

      <Field label="Name">
        <CommitField
          value={character.name}
          onCommit={(name) => onChange({ name })}
          placeholder="Character name"
          autoFocus={autoFocusName}
          invalid={duplicateName || !character.name}
          aria-label="Character name"
        />
        {duplicateName && <p className={style.warn}>Another character has this name.</p>}
        {lines > 0 && !duplicateName && (
          <p className={style.note}>Renaming updates all {lines === 1 ? "1 line" : `${lines} lines`}.</p>
        )}
      </Field>

      <Field label="Colour">
        <div className={style.swatches} role="radiogroup" aria-label="Colour">
          {CHARACTER_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={character.color.toLowerCase() === c}
              aria-label={c}
              className={cn(style.swatch, character.color.toLowerCase() === c && style.swatchActive)}
              style={{ "--swatch": c } as React.CSSProperties}
              onClick={() => onChange({ color: c })}
            />
          ))}
          <label
            className={cn(style.swatch, style.customSwatch, custom && style.swatchActive)}
            style={{ "--swatch": custom ? character.color : "transparent" } as React.CSSProperties}
            title="Custom colour"
          >
            <input
              type="color"
              value={character.color}
              onChange={(e) => onChange({ color: e.target.value })}
              aria-label="Custom colour"
            />
          </label>
        </div>
      </Field>

      <Field label="Description">
        <CommitField
          multiline
          value={character.description}
          onCommit={(description) => onChange({ description })}
          placeholder="Who they are, how they speak, what they want."
        />
      </Field>

      <Field label="Tags">
        <TagInput tags={character.tags} onChange={(tags) => onChange({ tags })} />
      </Field>

      <Field label="Emotion portraits">
        <EmotionPortraits
          character={character}
          emotionsInUse={emotionsInUse}
          onChange={(emotionPortraits) => onChange({ emotionPortraits })}
        />
      </Field>

      <div className={style.group}>
        <p className={style.groupTitle}><Mic size={11} /> Voice</p>
        <Field label="Voice actor">
          <CommitField
            value={character.voiceActor}
            onCommit={(voiceActor) => onChange({ voiceActor })}
            placeholder="Who voices this character"
          />
        </Field>
        <Field label="Voice notes">
          <CommitField
            multiline
            value={character.voiceNotes}
            onCommit={(voiceNotes) => onChange({ voiceNotes })}
            placeholder="Accent, pitch, pace, reference performances…"
          />
        </Field>
      </div>

      <div className={style.footer}>
        {confirmDelete ? (
          <div className={style.confirm}>
            <p className={style.confirmText}>
              Delete <strong>{character.name || "this character"}</strong>?
              {lines > 0 && <> {lines === 1 ? "Its line keeps" : `Its ${lines} lines keep`} the name and show a warning until you pick another character.</>}
            </p>
            <div className={style.confirmActions}>
              <button type="button" className={style.cancelBtn} onClick={() => setConfirmDelete(false)} autoFocus>Cancel</button>
              <button type="button" className={style.deleteBtn} onClick={onDelete}>Delete</button>
            </div>
          </div>
        ) : (
          <button type="button" className={style.deleteLink} onClick={() => setConfirmDelete(true)}>
            <Trash2 size={12} /> Delete character
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={style.field}>
      <p className={style.label}>{label}</p>
      {children}
    </div>
  );
}
