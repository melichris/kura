export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      design_tokens: {
        Row: {
          created_at: string
          generated_css: string
          id: string
          is_active: boolean
          name: string
          portfolio_id: string
          raw_json: NonNullable<Json>
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          generated_css: string
          id?: string
          is_active?: boolean
          name: string
          portfolio_id: string
          raw_json: NonNullable<Json>
          storage_path: string
          user_id: string
        }
        Update: {
          created_at?: string
          generated_css?: string
          id?: string
          is_active?: boolean
          name?: string
          portfolio_id?: string
          raw_json?: NonNullable<Json>
          storage_path?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "design_tokens_portfolio_id_fkey"
            columns: ["portfolio_id"]
            isOneToOne: false
            referencedRelation: "portfolios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "design_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      experience: {
        Row: {
          created_at: string
          description: string | null
          entry_type: string
          id: string
          is_current: boolean
          location: string | null
          order_index: number
          organization: string
          portfolio_id: string
          title: string
          updated_at: string
          user_id: string
          year_end: string | null
          year_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          entry_type: string
          id?: string
          is_current?: boolean
          location?: string | null
          order_index?: number
          organization: string
          portfolio_id: string
          title: string
          updated_at?: string
          user_id: string
          year_end?: string | null
          year_start: string
        }
        Update: {
          created_at?: string
          description?: string | null
          entry_type?: string
          id?: string
          is_current?: boolean
          location?: string | null
          order_index?: number
          organization?: string
          portfolio_id?: string
          title?: string
          updated_at?: string
          user_id?: string
          year_end?: string | null
          year_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "experience_portfolio_id_fkey"
            columns: ["portfolio_id"]
            isOneToOne: false
            referencedRelation: "portfolios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "experience_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      media: {
        Row: {
          created_at: string
          file_name: string
          id: string
          is_active: boolean
          media_type: string
          mime_type: string | null
          portfolio_id: string
          public_url: string
          size_bytes: number | null
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          id?: string
          is_active?: boolean
          media_type: string
          mime_type?: string | null
          portfolio_id: string
          public_url: string
          size_bytes?: number | null
          storage_path: string
          user_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          id?: string
          is_active?: boolean
          media_type?: string
          mime_type?: string | null
          portfolio_id?: string
          public_url?: string
          size_bytes?: number | null
          storage_path?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "media_portfolio_id_fkey"
            columns: ["portfolio_id"]
            isOneToOne: false
            referencedRelation: "portfolios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          analytics: boolean
          created_at: string
          custom_domain: boolean
          id: string
          max_projects: number
          max_sections: number
          name: string
          stripe_price_id: string | null
        }
        ComputedFields: never
        Insert: {
          analytics?: boolean
          created_at?: string
          custom_domain?: boolean
          id: string
          max_projects?: number
          max_sections?: number
          name: string
          stripe_price_id?: string | null
        }
        Update: {
          analytics?: boolean
          created_at?: string
          custom_domain?: boolean
          id?: string
          max_projects?: number
          max_sections?: number
          name?: string
          stripe_price_id?: string | null
        }
        Relationships: []
      }
      portfolios: {
        Row: {
          active_token_id: string | null
          avatar_url: string | null
          bio_long: string | null
          bio_short: string | null
          company_name: string | null
          company_url: string | null
          created_at: string
          custom_domain: string | null
          cv_url: string | null
          display_name: string | null
          email: string | null
          github_url: string | null
          id: string
          is_published: boolean
          linkedin_url: string | null
          location: string | null
          own_company_name: string | null
          own_company_url: string | null
          slug: string
          tagline: string | null
          updated_at: string
          user_id: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          active_token_id?: string | null
          avatar_url?: string | null
          bio_long?: string | null
          bio_short?: string | null
          company_name?: string | null
          company_url?: string | null
          created_at?: string
          custom_domain?: string | null
          cv_url?: string | null
          display_name?: string | null
          email?: string | null
          github_url?: string | null
          id?: string
          is_published?: boolean
          linkedin_url?: string | null
          location?: string | null
          own_company_name?: string | null
          own_company_url?: string | null
          slug: string
          tagline?: string | null
          updated_at?: string
          user_id: string
          website_url?: string | null
        }
        Update: {
          active_token_id?: string | null
          avatar_url?: string | null
          bio_long?: string | null
          bio_short?: string | null
          company_name?: string | null
          company_url?: string | null
          created_at?: string
          custom_domain?: string | null
          cv_url?: string | null
          display_name?: string | null
          email?: string | null
          github_url?: string | null
          id?: string
          is_published?: boolean
          linkedin_url?: string | null
          location?: string | null
          own_company_name?: string | null
          own_company_url?: string | null
          slug?: string
          tagline?: string | null
          updated_at?: string
          user_id?: string
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_active_token"
            columns: ["active_token_id"]
            isOneToOne: false
            referencedRelation: "design_tokens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "portfolios_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          abbreviation: string
          archived_at: string | null
          card_gradient: string
          category: string
          company: string
          created_at: string
          description: string
          id: string
          is_featured: boolean
          links: NonNullable<Json>
          order_index: number
          portfolio_id: string
          role: string
          tags: string[]
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          abbreviation: string
          archived_at?: string | null
          card_gradient?: string
          category: string
          company: string
          created_at?: string
          description: string
          id?: string
          is_featured?: boolean
          links?: NonNullable<Json>
          order_index?: number
          portfolio_id: string
          role: string
          tags?: string[]
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          abbreviation?: string
          archived_at?: string | null
          card_gradient?: string
          category?: string
          company?: string
          created_at?: string
          description?: string
          id?: string
          is_featured?: boolean
          links?: NonNullable<Json>
          order_index?: number
          portfolio_id?: string
          role?: string
          tags?: string[]
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_portfolio_id_fkey"
            columns: ["portfolio_id"]
            isOneToOne: false
            referencedRelation: "portfolios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      sections: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          id: string
          is_visible: boolean
          label: string | null
          order_index: number
          portfolio_id: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          is_visible?: boolean
          label?: string | null
          order_index?: number
          portfolio_id: string
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          is_visible?: boolean
          label?: string | null
          order_index?: number
          portfolio_id?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sections_portfolio_id_fkey"
            columns: ["portfolio_id"]
            isOneToOne: false
            referencedRelation: "portfolios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sections_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          onboarded_at: string | null
          plan_id: string
          stripe_customer_id: string | null
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          onboarded_at?: string | null
          plan_id?: string
          stripe_customer_id?: string | null
          updated_at?: string
          username?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          onboarded_at?: string | null
          plan_id?: string
          stripe_customer_id?: string | null
          updated_at?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "users_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
