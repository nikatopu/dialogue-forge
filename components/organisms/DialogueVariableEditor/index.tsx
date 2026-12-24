"use client";

import { useDialogueAutocomplete } from "./useDialogueAutocomplete";
import { VariablePicker } from "./VariablePicker";
import { AutocompleteDropdown } from "./AutocompleteDropdown";
import { PreviewStrip } from "./PreviewStrip";
import style from "./DialogueVariableEditor.module.scss";

interface DialogueVariableEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export function DialogueVariableEditor({ value, onChange, placeholder, rows = 3 }: DialogueVariableEditorProps) {
  const {
    rootRef, textareaRef, variables, previewText,
    pickerOpen, setPickerOpen, pickerSearch, setPickerSearch, filteredForPicker,
    autocompleteVisible, autocompleteIndex, filteredForAutocomplete,
    insertAtCursor, completeAutocomplete, handleTextareaChange, handleKeyDown,
  } = useDialogueAutocomplete(value, onChange);
  const hasVariables = variables.length > 0;

  return (
    <div ref={rootRef} className={style.root}>
      {hasVariables && (
        <VariablePicker
          open={pickerOpen}
          onToggle={() => { setPickerOpen((o) => !o); setPickerSearch(""); }}
          onClose={() => setPickerOpen(false)}
          search={pickerSearch}
          onSearchChange={setPickerSearch}
          items={filteredForPicker}
          onSelect={insertAtCursor}
        />
      )}

      <div className={style.textareaWrapper}>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={hasVariables ? handleTextareaChange : (e) => onChange(e.target.value)}
          onKeyDown={hasVariables ? handleKeyDown : undefined}
          placeholder={placeholder}
          rows={rows}
          className={style.textarea}
        />
        {hasVariables && autocompleteVisible && (
          <AutocompleteDropdown
            items={filteredForAutocomplete}
            activeIndex={autocompleteIndex}
            onSelect={completeAutocomplete}
          />
        )}
      </div>

      {value && <PreviewStrip text={previewText} />}
    </div>
  );
}
