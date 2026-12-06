"use client";

import { createClient } from "@/lib/supabase/client";

/**
 * Reads and writes the signed-in user's answer to "email me about new
 * releases". Row-level security limits both to the user's own row, and the
 * consent timestamps are stamped by the database, never sent from here.
 */
export const emailPreferenceService = {
  /**
   * The user's answer: true or false, or null if they haven't been asked yet.
   * Throws when the table can't be read, e.g. before the v1.4.5 migration.
   */
  async get(userId: string): Promise<boolean | null> {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("email_preferences")
      .select("opted_in")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw error;
    return data ? data.opted_in : null;
  },

  async set(userId: string, optedIn: boolean): Promise<void> {
    const supabase = createClient();
    const { error } = await supabase
      .from("email_preferences")
      .upsert({ user_id: userId, opted_in: optedIn }, { onConflict: "user_id" });
    if (error) throw error;
  },
};
