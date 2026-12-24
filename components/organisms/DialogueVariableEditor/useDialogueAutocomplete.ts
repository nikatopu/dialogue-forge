import { useRef, useState, useEffect, useCallback } from "react";
import { useVariableStore } from "@/store/useVariableStore";
import { interpolateText } from "@/lib/interpolation";
import type { RuntimeState } from "@/types";
import { getAutocompletePrefix } from "./dialogueEditorHelpers";

export function useDialogueAutocomplete(value: string, onChange: (v: string) => void) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const variables = useVariableStore((s) => s.variables);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerSearch, setPickerSearch] = useState("");
  // The "{name" being typed at the cursor, or null when autocomplete is closed.
  // Kept in state (set on each change) rather than read from the textarea
  // during render.
  const [autocompletePrefix, setAutocompletePrefix] = useState<string | null>(null);
  const [autocompleteIndex, setAutocompleteIndex] = useState(0);
  const autocompleteVisible = autocompletePrefix !== null;

  const runtimeState: RuntimeState = Object.fromEntries(variables.map((v) => [v.name, v.defaultValue]));
  const previewText = value ? interpolateText(value, runtimeState) : "";

  const filteredForPicker = variables.filter((v) =>
    !pickerSearch || v.name.toLowerCase().includes(pickerSearch.toLowerCase()),
  );

  const filteredForAutocomplete = variables.filter((v) =>
    autocompletePrefix === null ? false : v.name.toLowerCase().startsWith(autocompletePrefix.toLowerCase()),
  );

  const insertAtCursor = useCallback((varName: string) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const inserted = `{${varName}}`;
    const next = el.value.slice(0, start) + inserted + el.value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + inserted.length, start + inserted.length);
    });
    setPickerOpen(false);
  }, [onChange]);

  const completeAutocomplete = useCallback((varName: string) => {
    const el = textareaRef.current;
    if (!el) return;
    const cursorPos = el.selectionStart ?? el.value.length;
    const before = el.value.slice(0, cursorPos);
    const bracePos = before.lastIndexOf("{");
    if (bracePos === -1) return;
    const inserted = `{${varName}}`;
    const next = el.value.slice(0, bracePos) + inserted + el.value.slice(cursorPos);
    onChange(next);
    const newCursor = bracePos + inserted.length;
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(newCursor, newCursor);
    });
    setAutocompletePrefix(null);
    setAutocompleteIndex(0);
  }, [onChange]);

  function handleTextareaChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    onChange(e.target.value);
    const prefix = getAutocompletePrefix(e.target.value, e.target.selectionStart ?? 0);
    setAutocompletePrefix(prefix);
    if (prefix !== null) setAutocompleteIndex(0);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (!autocompleteVisible || filteredForAutocomplete.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAutocompleteIndex((i) => (i + 1) % filteredForAutocomplete.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setAutocompleteIndex((i) => (i - 1 + filteredForAutocomplete.length) % filteredForAutocomplete.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = filteredForAutocomplete[autocompleteIndex];
      if (selected) completeAutocomplete(selected.name);
    } else if (e.key === "Escape") {
      setAutocompletePrefix(null);
    }
  }

  useEffect(() => {
    function onMouseDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setAutocompletePrefix(null);
        setPickerOpen(false);
      }
    }
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

  return {
    textareaRef, rootRef, variables, previewText,
    pickerOpen, setPickerOpen, pickerSearch, setPickerSearch, filteredForPicker,
    autocompleteVisible, autocompleteIndex, filteredForAutocomplete,
    insertAtCursor, completeAutocomplete, handleTextareaChange, handleKeyDown,
  };
}
