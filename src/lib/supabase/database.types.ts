export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '17.2';
  };
  public: {
    Tables: {
      user_progress: {
        Row: {
          bunpou_mastered: string[];
          created_at: string;
          display_name: string;
          kanji_mastered: string[];
          kanji_recall: Json;
          roadmap_done: string[];
          updated_at: string;
          user_id: string;
          vocab_mastered: string[];
        };
        Insert: {
          bunpou_mastered?: string[];
          created_at?: string;
          display_name?: string;
          kanji_mastered?: string[];
          kanji_recall?: Json;
          roadmap_done?: string[];
          updated_at?: string;
          user_id: string;
          vocab_mastered?: string[];
        };
        Update: {
          bunpou_mastered?: string[];
          created_at?: string;
          display_name?: string;
          kanji_mastered?: string[];
          kanji_recall?: Json;
          roadmap_done?: string[];
          updated_at?: string;
          user_id?: string;
          vocab_mastered?: string[];
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
