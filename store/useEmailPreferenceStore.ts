"use client";

import { create } from "zustand";
import { emailPreferenceService } from "@/lib/services/emailPreferenceService";

/**
 * The signed-in user's answer to "email me about new releases".
 *
 * - `unknown`: not loaded yet, or signed out.
 * - `unavailable`: couldn't be read (e.g. the v1.4.5 migration hasn't run);
 *   every opt-in surface hides itself rather than show a broken switch.
 * - `unasked`: no answer yet, so the one-time prompt may show.
 * - `in` / `out`: the user's answer. Off is the default; only `in` may ever
 *   receive product email.
 */
export type EmailPreferenceStatus = "unknown" | "unavailable" | "unasked" | "in" | "out";

interface EmailPreferenceStore {
  userId: string | null;
  status: EmailPreferenceStatus;
  saving: boolean;
  load: (userId: string) => Promise<void>;
  /** Saves the answer. Resolves false if it couldn't be saved. */
  choose: (optedIn: boolean) => Promise<boolean>;
  clear: () => void;
}

export const useEmailPreferenceStore = create<EmailPreferenceStore>((set, get) => ({
  userId: null,
  status: "unknown",
  saving: false,

  async load(userId) {
    // Settings and the prompt both ask; one request per signed-in user is enough.
    if (get().userId === userId) return;
    set({ userId, status: "unknown" });
    try {
      const optedIn = await emailPreferenceService.get(userId);
      if (get().userId !== userId) return;
      set({ status: optedIn === null ? "unasked" : optedIn ? "in" : "out" });
    } catch {
      if (get().userId !== userId) return;
      set({ status: "unavailable" });
    }
  },

  async choose(optedIn) {
    const { userId, status } = get();
    if (!userId || status === "unknown" || status === "unavailable") return false;
    set({ saving: true });
    try {
      await emailPreferenceService.set(userId, optedIn);
      if (get().userId === userId) set({ status: optedIn ? "in" : "out" });
      return true;
    } catch {
      return false;
    } finally {
      set({ saving: false });
    }
  },

  clear() {
    set({ userId: null, status: "unknown", saving: false });
  },
}));
