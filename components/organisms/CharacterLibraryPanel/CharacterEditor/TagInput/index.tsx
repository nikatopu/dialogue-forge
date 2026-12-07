"use client";

import { useState } from "react";
import { X } from "lucide-react";
import style from "./TagInput.module.scss";

type TagInputProps = {
  tags: string[];
  onChange: (tags: string[]) => void;
};

/** Tags as chips. Enter or a comma adds one; Backspace in the empty field removes the last. */
export function TagInput({ tags, onChange }: TagInputProps) {
  const [text, setText] = useState("");

  function add(raw: string) {
    const tag = raw.trim();
    setText("");
    if (!tag || tags.some((t) => t.toLowerCase() === tag.toLowerCase())) return;
    onChange([...tags, tag]);
  }

  return (
    <div className={style.box}>
      {tags.map((t) => (
        <span key={t} className={style.chip}>
          {t}
          <button type="button" onClick={() => onChange(tags.filter((x) => x !== t))} aria-label={`Remove tag ${t}`}>
            <X size={9} />
          </button>
        </span>
      ))}
      <input
        value={text}
        onChange={(e) => {
          const v = e.target.value;
          if (v.endsWith(",")) add(v.slice(0, -1));
          else setText(v);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") { e.preventDefault(); add(text); }
          else if (e.key === "Backspace" && !text && tags.length) onChange(tags.slice(0, -1));
        }}
        onBlur={() => add(text)}
        placeholder={tags.length ? "Add tag" : "e.g. villain, act 1, merchant"}
        className={style.input}
        aria-label="Add a tag"
      />
    </div>
  );
}
