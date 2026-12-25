"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, Wand2 } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { useGraphStore } from "@/store/useGraphStore";
import { useEditorStore } from "@/store/useEditorStore";
import { DialogueVariableEditor } from "@/components/organisms/DialogueVariableEditor";
import { PortraitField } from "@/components/organisms/PortraitField";
import { COMMON_EMOTIONS, emotionKey, suggestVoLineId } from "@/lib/characters/library";
import type { CharacterNodeData } from "@/types";
import { InlineInput } from "../InlineInput";
import { CharacterPicker } from "./CharacterPicker";
import { AddChoiceSection } from "../AddChoiceSection";
import fields from "../fields.module.scss";
import style from "./CharacterProperties.module.scss";

type CharacterPropertiesProps = {
  nodeId: string;
  data: CharacterNodeData;
  onUpdate: (p: Partial<CharacterNodeData>) => void;
};

export function CharacterProperties({ nodeId, data, onUpdate }: CharacterPropertiesProps) {
  const { characters, addCharacter, setNodeCharacter, restoreCharacter } = useGraphStore(
    useShallow((s) => ({
      characters: s.characters,
      addCharacter: s.addCharacter,
      setNodeCharacter: s.setNodeCharacter,
      restoreCharacter: s.restoreCharacter,
    })),
  );
  const requireVoLineIds = useGraphStore((s) => !!s.settings.requireVoLineIds);
  const openCharacter = useEditorStore((s) => s.openCharacter);
  const character = data.characterId ? characters.find((c) => c.id === data.characterId) : undefined;
  const speaker = character?.name ?? data.name;

  const [localDialogue, setLocalDialogue] = useState(data.dialogue);
  const dialogueDirty = useRef(false);

  useEffect(() => {
    if (!dialogueDirty.current) setLocalDialogue(data.dialogue);
  }, [data.dialogue]);

  function handleDialogueChange(v: string) {
    dialogueDirty.current = true;
    setLocalDialogue(v);
    onUpdate({ dialogue: v });
  }

  // The character's emotion portraits first, then common ones.
  const emotionSuggestions = [
    ...Object.keys(character?.emotionPortraits ?? {}),
    ...COMMON_EMOTIONS,
  ].filter((e, i, all) => all.indexOf(e) === i);

  const emotion = emotionKey(data.emotion);
  const fallbackHint = !character
    ? "Pick a character to use its portraits."
    : emotion && character.emotionPortraits[emotion]
    ? `Uses ${character.name}'s “${emotion}” portrait.`
    : character.portrait
    ? `Uses ${character.name}'s default portrait.`
    : `${character.name || "This character"} has no portrait yet.`;

  function suggestId() {
    onUpdate({ voLineId: suggestVoLineId(speaker, useGraphStore.getState().nodes) });
  }

  return (
    <>
      <div className={fields.field}>
        <p className={fields.fieldLabel}>Character</p>
        <CharacterPicker
          characters={characters}
          value={data.characterId}
          lineName={data.name}
          onSelect={(id) => setNodeCharacter(nodeId, id)}
          onCreate={(name) => addCharacter({ name }, nodeId)}
          onRestore={() => data.characterId && restoreCharacter(data.characterId, data.name)}
          onManage={openCharacter}
        />
      </div>
      <div className={fields.field}>
        <p className={fields.fieldLabel}>Dialogue</p>
        <DialogueVariableEditor
          value={localDialogue}
          onChange={handleDialogueChange}
          placeholder="What does this character say?"
          rows={4}
        />
      </div>
      <div className={fields.field}>
        <p className={fields.fieldLabel}>Emotion</p>
        <InlineInput
          value={data.emotion ?? ""}
          placeholder="e.g. happy, sad, angry"
          suggestions={emotionSuggestions}
          onCommit={(v) => onUpdate({ emotion: v })}
        />
      </div>
      {/* High up, where a new line's inspector shows it without scrolling (1.8-10). */}
      <AddChoiceSection nodeId={nodeId} isStart={false} />
      <div className={fields.field}>
        <p className={fields.fieldLabel}>Portrait for this line</p>
        <PortraitField
          value={data.portrait ?? ""}
          onChange={(ref) => onUpdate({ portrait: ref })}
          name={speaker}
          color={character?.color}
          emptyHint={fallbackHint}
          size="md"
        />
      </div>

      <div className={style.voice}>
        <p className={style.voiceTitle}><Mic size={11} /> Voice</p>
        <div className={fields.field}>
          <div className={fields.sectionHeader}>
            <p className={fields.fieldLabel}>
              VO line ID{requireVoLineIds && <span className={style.required}> · required</span>}
            </p>
            {!data.voLineId && (
              <button type="button" className={style.suggest} onClick={suggestId}>
                <Wand2 size={10} /> Suggest
              </button>
            )}
          </div>
          <InlineInput
            value={data.voLineId ?? ""}
            placeholder="e.g. ELDER_VOSS_004"
            onCommit={(v) => onUpdate({ voLineId: v.trim() || undefined })}
          />
        </div>
        <div className={fields.field}>
          <p className={fields.fieldLabel}>Audio file</p>
          <InlineInput
            value={data.audioFile ?? ""}
            placeholder="e.g. vo/elder_voss_004.wav"
            onCommit={(v) => onUpdate({ audioFile: v.trim() || undefined })}
          />
        </div>
      </div>
    </>
  );
}
