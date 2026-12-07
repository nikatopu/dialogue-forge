"use client";

import { useRef, useState } from "react";
import { ImageUp, Link2, Loader2, Trash2 } from "lucide-react";
import cn from "classnames";
import { CharacterAvatar } from "@/components/atoms/CharacterAvatar";
import { usePortraitSrc } from "@/hooks/usePortraitSrc";
import { usePortraitUpload } from "@/hooks/usePortraitUpload";
import { isDataUrl, isLocalAsset } from "@/lib/characters/portraits";
import style from "./PortraitField.module.scss";

type PortraitFieldProps = {
  /** Portrait reference: a URL, `asset:<id>` or a data URL. Empty for none. */
  value: string;
  onChange: (ref: string) => void;
  /** Character name and colour, for the preview's initials fallback. */
  name: string;
  color?: string;
  /** Shown under the buttons while the field is empty, e.g. what's used instead. */
  emptyHint?: string;
  size?: "md" | "lg" | "xl";
};

/**
 * Pick a portrait: upload an image (resized to 512 px; stored in the cloud
 * project, or in this browser for a local project), paste a link, or remove it.
 * Dropping an image file on the field uploads it too.
 */
export function PortraitField({ value, onChange, name, color, emptyHint, size = "lg" }: PortraitFieldProps) {
  const { upload, busy, error, clearError, isCloud } = usePortraitUpload();
  const src = usePortraitSrc(value);
  const fileRef = useRef<HTMLInputElement>(null);
  const [linking, setLinking] = useState(false);
  const [link, setLink] = useState("");
  const [dragging, setDragging] = useState(false);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    const ref = await upload(file);
    if (ref) { onChange(ref); setLinking(false); }
  }

  function commitLink() {
    const url = link.trim();
    setLinking(false);
    if (!url || url === value) return;
    clearError();
    onChange(url);
  }

  function openLink() {
    clearError();
    setLink(value && !isLocalAsset(value) && !isDataUrl(value) ? value : "");
    setLinking(true);
  }

  const status = error
    ? <span className={style.error}>{error}</span>
    : isLocalAsset(value)
    ? <span>Kept in this browser{isCloud ? "; uploads when the project saves" : ""}.</span>
    : !value && emptyHint
    ? <span>{emptyHint}</span>
    : null;

  return (
    <div
      className={cn(style.field, dragging && style.dragging)}
      onDragOver={(e) => {
        if (![...e.dataTransfer.items].some((i) => i.kind === "file")) return;
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        const file = e.dataTransfer.files[0];
        if (!file) return;
        e.preventDefault();
        setDragging(false);
        void handleFile(file);
      }}
    >
      <div className={style.row}>
        <span className={style.preview}>
          <CharacterAvatar name={name} color={color} src={src} size={size} />
          {busy && <span className={style.busy}><Loader2 size={16} className={style.spin} /></span>}
        </span>
        <div className={style.side}>
          <div className={style.actions}>
            <button type="button" className={style.action} onClick={() => fileRef.current?.click()} disabled={busy}>
              <ImageUp size={12} /> {value ? "Replace" : "Upload"}
            </button>
            <button type="button" className={style.action} onClick={openLink} disabled={busy}>
              <Link2 size={12} /> Link
            </button>
            {value && (
              <button
                type="button"
                className={cn(style.action, style.remove)}
                onClick={() => { clearError(); onChange(""); }}
                disabled={busy}
                aria-label="Remove portrait"
              >
                <Trash2 size={12} />
              </button>
            )}
          </div>
          {status && <p className={style.status}>{status}</p>}
        </div>
      </div>

      {linking && (
        <input
          autoFocus
          type="url"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          onBlur={commitLink}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); commitLink(); }
            if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setLinking(false); }
          }}
          placeholder="https://…/portrait.png"
          className={style.linkInput}
        />
      )}

      <input
        ref={fileRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className={style.file}
        onChange={(e) => { void handleFile(e.target.files?.[0]); e.target.value = ""; }}
      />
    </div>
  );
}
