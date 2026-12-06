"use client";

import { useEffect } from "react";
import { useProjectStore } from "@/store/useProjectStore";
import { useEmailPreferenceStore } from "@/store/useEmailPreferenceStore";

/** The email opt-in for whoever is signed in, loaded on sign-in and cleared on sign-out. */
export function useEmailPreference() {
  const userId = useProjectStore((s) => s.user?.id ?? null);
  const preference = useEmailPreferenceStore();

  useEffect(() => {
    const store = useEmailPreferenceStore.getState();
    if (userId) void store.load(userId);
    else store.clear();
  }, [userId]);

  return preference;
}
