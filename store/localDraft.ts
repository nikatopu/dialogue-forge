"use client";

import { createJSONStorage } from "zustand/middleware";

/**
 * The local draft and an open cloud project share the same stores (graph,
 * variables, project name), and those stores persist to localStorage. So
 * opening a cloud project used to overwrite the local draft with it (B-09).
 *
 * While a cloud project is open, the draft is "held": the stores keep
 * working in memory, but writes to the draft's localStorage keys are
 * skipped, so the draft stays as it was. Leaving the project releases the
 * hold and the stores are reloaded from the draft (see `restoreLocalDraft`
 * in store/projectContent.ts). A cloud project is saved by useCloudSync,
 * never through these keys.
 */

let held = false;
let draftName: string | null = null;

/** Start holding the local draft. `currentName` is the draft's project name. */
export function holdLocalDraft(currentName: string): void {
  if (held) return;
  held = true;
  draftName = currentName;
}

/** Stop holding the draft. Returns the draft's project name, or null if it wasn't held. */
export function releaseLocalDraft(): string | null {
  if (!held) return null;
  const name = draftName;
  held = false;
  draftName = null;
  return name;
}

export function isLocalDraftHeld(): boolean {
  return held;
}

/** The draft's project name while it is held, so the editor store persists that instead. */
export function heldDraftName(): string | null {
  return held ? draftName : null;
}

/**
 * localStorage for the draft's stores, ignoring writes while the draft is
 * held. Touching `window` inside the factory makes it throw on the server,
 * which zustand treats as "no storage", the same as its default.
 */
export const localDraftStorage = createJSONStorage(() => {
  const storage = window.localStorage;
  return {
    getItem: (name: string) => storage.getItem(name),
    setItem: (name: string, value: string) => {
      if (!held) storage.setItem(name, value);
    },
    removeItem: (name: string) => {
      if (!held) storage.removeItem(name);
    },
  };
});
