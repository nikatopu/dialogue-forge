export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          graph: Json;
          /** Generated column: jsonb_array_length(graph->'nodes'). Read-only. */
          node_count: number;
          preview_image: string | null;
          mode: "local" | "cloud";
          is_template: boolean;
          theme: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name?: string;
          graph?: Json;
          preview_image?: string | null;
          mode?: "local" | "cloud";
          is_template?: boolean;
          theme?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          graph?: Json;
          preview_image?: string | null;
          mode?: "local" | "cloud";
          is_template?: boolean;
          theme?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      email_preferences: {
        Row: {
          user_id: string;
          opted_in: boolean;
          /** Stamped by a trigger from the server clock. */
          opted_in_at: string | null;
          /** Stamped by a trigger from the server clock. */
          opted_out_at: string | null;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          opted_in?: boolean;
        };
        Update: {
          opted_in?: boolean;
        };
        Relationships: [];
      };
      /** Written only by the billing webhook (service role). Users can read their own. */
      subscriptions: {
        Row: {
          paddle_subscription_id: string;
          user_id: string;
          paddle_customer_id: string | null;
          plan: "pro" | "premium";
          billing_interval: "month" | "year" | null;
          status: string;
          current_period_end: string | null;
          cancel_at_period_end: boolean;
          last_event_at: string;
          updated_at: string;
        };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      /** Manual plan grants (e.g. Founding Forgers). Written from the SQL editor only. */
      plan_grants: {
        Row: {
          id: string;
          user_id: string;
          plan: "pro" | "premium";
          reason: string;
          expires_at: string | null;
          created_at: string;
        };
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      /** Bytes of portrait storage used by the calling user (v1.5.0). */
      portrait_storage_used: {
        Args: Record<string, never>;
        Returns: number;
      };
      /** The calling user's plan: "free", "pro" or "premium". */
      current_plan: {
        Args: Record<string, never>;
        Returns: string;
      };
      /** The calling user's portrait allowance in bytes. */
      portrait_storage_limit: {
        Args: Record<string, never>;
        Returns: number;
      };
      /** Billing webhook only (service role). True when the event was newer and applied. */
      upsert_paddle_subscription: {
        Args: {
          p_subscription_id: string;
          p_user_id: string;
          p_customer_id: string | null;
          p_plan: string;
          p_interval: string;
          p_status: string;
          p_current_period_end: string | null;
          p_cancel_at_period_end: boolean;
          p_occurred_at: string;
        };
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
  };
}

export type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
export type ProjectInsert = Database["public"]["Tables"]["projects"]["Insert"];
export type ProjectUpdate = Database["public"]["Tables"]["projects"]["Update"];
