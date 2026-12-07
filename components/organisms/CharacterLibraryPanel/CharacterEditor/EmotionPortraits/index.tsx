"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { PortraitField } from "@/components/organisms/PortraitField";
import { COMMON_EMOTIONS, emotionKey } from "@/lib/characters/library";
import type { ProjectCharacter } from "@/types";
import style from "./EmotionPortraits.module.scss";

type EmotionPortraitsProps = {
  character: ProjectCharacter;
  /** Emotions this character's lines already use, suggested first. */
  emotionsInUse: string[];
  onChange: (emotionPortraits: Record<string, string>) => void;
};

/**
 * One portrait per emotion. A line whose emotion matches shows that portrait
 * instead of the default. Rows added here stay local until they get an image,
 * so the library never stores empty entries.
 */
export function EmotionPortraits({ character, emotionsInUse, onChange }: EmotionPortraitsProps) {
  const [pending, setPending] = useState<string[]>([]);
  const [adding, setAdding] = useState("");
  const listId = `emotions-${character.id}`;

  const saved = Object.keys(character.emotionPortraits);
  const rows = [...saved, ...pending.filter((e) => !saved.includes(e))];
  const suggestions = [...emotionsInUse, ...COMMON_EMOTIONS].filter((e, i, all) => all.indexOf(e) === i && !rows.includes(e));
  const missing = emotionsInUse.filter((e) => !rows.includes(e));

  function add(raw: string) {
    const key = emotionKey(raw);
    setAdding("");
    if (!key || rows.includes(key)) return;
    setPending((p) => [...p, key]);
  }

  function set(emotion: string, ref: string) {
    const next = { ...character.emotionPortraits };
    if (ref) next[emotion] = ref;
    else delete next[emotion];
    onChange(next);
    setPending((p) => p.filter((e) => e !== emotion));
  }

  return (
    <div className={style.container}>
      {rows.map((emotion) => (
        <div key={emotion} className={style.row}>
          <div className={style.rowHeader}>
            <span className={style.emotion}>{emotion}</span>
            <button
              type="button"
              className={style.remove}
              onClick={() => set(emotion, "")}
              aria-label={`Remove the ${emotion} portrait`}
            >
              <X size={11} />
            </button>
          </div>
          <PortraitField
            value={character.emotionPortraits[emotion] ?? ""}
            onChange={(ref) => set(emotion, ref)}
            name={character.name}
            color={character.color}
            emptyHint="Upload or link an image for this emotion."
            size="md"
          />
        </div>
      ))}

      <div className={style.addRow}>
        <input
          value={adding}
          list={listId}
          onChange={(e) => setAdding(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(adding); } }}
          placeholder="Emotion, e.g. angry"
          className={style.addInput}
          aria-label="Emotion to add a portrait for"
        />
        <datalist id={listId}>{suggestions.map((e) => <option key={e} value={e} />)}</datalist>
        <button type="button" className={style.addBtn} onClick={() => add(adding)} disabled={!emotionKey(adding)}>
          <Plus size={12} /> Add
        </button>
      </div>
      {missing.length > 0 && (
        <p className={style.hint}>
          Lines use {missing.map((e, i) => (
            <span key={e}>
              {i > 0 && ", "}
              <button type="button" className={style.suggestion} onClick={() => add(e)}>{e}</button>
            </span>
          ))} without a portrait of their own.
        </p>
      )}
    </div>
  );
}
