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
    };
    Views: Record<string, never>;
    Functions: {
      /** Bytes of portrait storage used by the calling user (v1.5.0). */
      portrait_storage_used: {
        Args: Record<string, never>;
        Returns: number;
      };
    };
    Enums: Record<string, never>;
  };
}

export type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
export type ProjectInsert = Database["public"]["Tables"]["projects"]["Insert"];
export type ProjectUpdate = Database["public"]["Tables"]["projects"]["Update"];
