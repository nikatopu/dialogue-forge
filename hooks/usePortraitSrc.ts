"use client";

import { useEffect, useState } from "react";
import {
  cachedLocalPortraitUrl,
  isLocalAsset,
  localPortraitUrl,
} from "@/lib/characters/portraits";

/**
 * A portrait reference as an `<img src>`. URLs and data URLs pass straight
 * through; `asset:` references (images kept in this browser for local
 * projects) resolve asynchronously from IndexedDB. Empty while unresolved or
 * when the image is missing.
 */
export function usePortraitSrc(ref: string | undefined): string {
  const [resolved, setResolved] = useState<{ ref: string; url: string } | null>(null);
  const local = isLocalAsset(ref);

  useEffect(() => {
    if (!ref || !isLocalAsset(ref) || cachedLocalPortraitUrl(ref)) return;
    let cancelled = false;
    localPortraitUrl(ref).then((url) => {
      if (!cancelled && url) setResolved({ ref, url });
    });
    return () => { cancelled = true; };
  }, [ref]);

  if (!ref) return "";
  if (!local) return ref;
  return cachedLocalPortraitUrl(ref) ?? (resolved?.ref === ref ? resolved.url : "");
}
