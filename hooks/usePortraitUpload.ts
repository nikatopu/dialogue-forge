"use client";

import { useCallback, useState } from "react";
import { useEditorStore } from "@/store/useEditorStore";
import { PortraitError, preparePortraitImage, saveLocalPortrait } from "@/lib/characters/portraits";

/**
 * Turn a picked image file into a portrait reference for the open project:
 * resized, then uploaded to the cloud project's folder, or, for a local
 * project, kept in this browser (`asset:` reference).
 */
export function usePortraitUpload() {
  const projectId = useEditorStore((s) => s.currentProjectId);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = useCallback(async (file: Blob): Promise<string | null> => {
    setBusy(true);
    setError(null);
    try {
      const image = await preparePortraitImage(file);
      if (projectId) {
        const { portraitService } = await import("@/lib/services/portraitService");
        return await portraitService.upload(image, projectId);
      }
      return await saveLocalPortrait(image);
    } catch (e) {
      setError(e instanceof PortraitError ? e.message : "Couldn't add that image. Try again.");
      return null;
    } finally {
      setBusy(false);
    }
  }, [projectId]);

  const clearError = useCallback(() => setError(null), []);

  return { upload, busy, error, clearError, isCloud: !!projectId };
}
