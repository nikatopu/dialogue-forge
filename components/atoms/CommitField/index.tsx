"use client";

import { useState } from "react";
import cn from "classnames";
import style from "./CommitField.module.scss";

type CommitFieldProps = {
  value: string;
  onCommit: (value: string) => void;
  placeholder?: string;
  /** A textarea instead of a one-line input. */
  multiline?: boolean;
  rows?: number;
  autoFocus?: boolean;
  invalid?: boolean;
  "aria-label"?: string;
};

/**
 * A text field that edits a store value on blur or Enter, not per keystroke,
 * so one edit is one undo step. Escape puts the old value back.
 */
export function CommitField({
  value, onCommit, placeholder, multiline, rows = 3, autoFocus, invalid, "aria-label": ariaLabel,
}: CommitFieldProps) {
  // null while not editing: the field shows the store value.
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? value;

  function commit() {
    if (draft !== null && draft !== value) onCommit(draft);
    setDraft(null);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) {
    if (e.key === "Escape" && draft !== null) {
      e.preventDefault();
      e.stopPropagation();
      setDraft(null);
      e.currentTarget.blur();
    } else if (e.key === "Enter" && (!multiline || e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      commit();
    }
  }

  const props = {
    value: shown,
    placeholder,
    autoFocus,
    "aria-label": ariaLabel,
    onBlur: commit,
    onKeyDown,
    className: cn(style.field, multiline && style.multiline, invalid && style.invalid),
  };

  return multiline
    ? <textarea {...props} rows={rows} onChange={(e) => setDraft(e.target.value)} />
    : <input {...props} onChange={(e) => setDraft(e.target.value)} />;
}
