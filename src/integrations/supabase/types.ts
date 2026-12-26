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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      blog_posts: {
        Row: {
          content: string
          created_at: string
          excerpt: string | null
          featured_image: string | null
          id: string
          published_at: string | null
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          excerpt?: string | null
          featured_image?: string | null
          id?: string
          published_at?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          excerpt?: string | null
          featured_image?: string | null
          id?: string
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      generated_recipes: {
        Row: {
          created_at: string
          description: string
          difficulty: string
          featured_product_handle: string
          featured_product_name: string
          id: string
          image_url: string | null
          ingredients: NonNullable<Json>
          instructions: NonNullable<Json>
          is_approved: boolean
          is_featured: boolean
          occasion: string
          prep_time: string
          product_handles: NonNullable<Json>
          servings: number
          slug: string
          tagline: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          difficulty?: string
          featured_product_handle: string
          featured_product_name: string
          id?: string
          image_url?: string | null
          ingredients?: NonNullable<Json>
          instructions?: NonNullable<Json>
          is_approved?: boolean
          is_featured?: boolean
          occasion: string
          prep_time?: string
          product_handles?: NonNullable<Json>
          servings?: number
          slug: string
          tagline?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          difficulty?: string
          featured_product_handle?: string
          featured_product_name?: string
          id?: string
          image_url?: string | null
          ingredients?: NonNullable<Json>
          instructions?: NonNullable<Json>
          is_approved?: boolean
          is_featured?: boolean
          occasion?: string
          prep_time?: string
          product_handles?: NonNullable<Json>
          servings?: number
          slug?: string
          tagline?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          address: string | null
          city: string | null
          company: string | null
          created_at: string
          crm_synced: boolean
          detail: Json | null
          email: string
          event_kind: string | null
          id: string
          message: string | null
          name: string
          offering: string
          phone: string | null
          source: string
          state: string | null
          status: string
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          company?: string | null
          created_at?: string
          crm_synced?: boolean
          detail?: Json | null
          email: string
          event_kind?: string | null
          id?: string
          message?: string | null
          name: string
          offering: string
          phone?: string | null
          source?: string
          state?: string | null
          status?: string
          zip?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          company?: string | null
          created_at?: string
          crm_synced?: boolean
          detail?: Json | null
          email?: string
          event_kind?: string | null
          id?: string
          message?: string | null
          name?: string
          offering?: string
          phone?: string | null
          source?: string
          state?: string | null
          status?: string
          zip?: string | null
        }
        Relationships: []
      }
      location_hours: {
        Row: {
          fetched_at: string
          maps_uri: string | null
          slug: string
          special_days: NonNullable<Json>
          weekday_text: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          fetched_at?: string
          maps_uri?: string | null
          slug: string
          special_days?: NonNullable<Json>
          weekday_text?: NonNullable<Json>
        }
        Update: {
          fetched_at?: string
          maps_uri?: string | null
          slug?: string
          special_days?: NonNullable<Json>
          weekday_text?: NonNullable<Json>
        }
        Relationships: []
      }
      processed_image_cache: {
        Row: {
          created_at: string
          id: string
          original_url: string
          processed_url: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          original_url: string
          processed_url?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          original_url?: string
          processed_url?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      social_club_applications: {
        Row: {
          address: string | null
          celebration_date: string | null
          celebration_note: string | null
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          phone: string | null
          status: string
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          celebration_date?: string | null
          celebration_note?: string | null
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          phone?: string | null
          status?: string
          tier: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          celebration_date?: string | null
          celebration_note?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          phone?: string | null
          status?: string
          tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      story_submissions: {
        Row: {
          author_location: string | null
          author_name: string
          created_at: string
          id: string
          is_approved: boolean
          text: string
        }
        ComputedFields: never
        Insert: {
          author_location?: string | null
          author_name: string
          created_at?: string
          id?: string
          is_approved?: boolean
          text: string
        }
        Update: {
          author_location?: string | null
          author_name?: string
          created_at?: string
          id?: string
          is_approved?: boolean
          text?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wholesale_applications: {
        Row: {
          additional_notes: string | null
          business_type: string
          company_name: string
          contact_name: string
          created_at: string
          email: string
          estimated_monthly_volume: string | null
          id: string
          locations_count: number | null
          phone: string | null
          product_interests: string[] | null
          status: string
          tax_id: string | null
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          additional_notes?: string | null
          business_type: string
          company_name: string
          contact_name: string
          created_at?: string
          email: string
          estimated_monthly_volume?: string | null
          id?: string
          locations_count?: number | null
          phone?: string | null
          product_interests?: string[] | null
          status?: string
          tax_id?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          additional_notes?: string | null
          business_type?: string
          company_name?: string
          contact_name?: string
          created_at?: string
          email?: string
          estimated_monthly_volume?: string | null
          id?: string
          locations_count?: number | null
          phone?: string | null
          product_interests?: string[] | null
          status?: string
          tax_id?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      wholesale_customers: {
        Row: {
          application_id: string | null
          business_type: string
          company_name: string
          created_at: string
          discount_tier: string | null
          id: string
          is_active: boolean | null
          payment_terms: string | null
          shopify_company_location_id: string | null
          tax_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          application_id?: string | null
          business_type: string
          company_name: string
          created_at?: string
          discount_tier?: string | null
          id?: string
          is_active?: boolean | null
          payment_terms?: string | null
          shopify_company_location_id?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          application_id?: string | null
          business_type?: string
          company_name?: string
          created_at?: string
          discount_tier?: string | null
          id?: string
          is_active?: boolean | null
          payment_terms?: string | null
          shopify_company_location_id?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wholesale_customers_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "wholesale_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      wholesale_prices: {
        Row: {
          created_at: string
          id: string
          product_handle: string
          retail_price: number | null
          updated_at: string
          variant_id: string | null
          wholesale_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_handle: string
          retail_price?: number | null
          updated_at?: string
          variant_id?: string | null
          wholesale_price: number
        }
        Update: {
          created_at?: string
          id?: string
          product_handle?: string
          retail_price?: number | null
          updated_at?: string
          variant_id?: string | null
          wholesale_price?: number
        }
        Relationships: []
      }
    }
    Views: {
      wholesale_customer_profile: {
        Row: {
          business_type: string | null
          company_name: string | null
          created_at: string | null
          discount_tier: string | null
          id: string | null
          is_active: boolean | null
          payment_terms: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          business_type?: string | null
          company_name?: string | null
          created_at?: string | null
          discount_tier?: string | null
          id?: string | null
          is_active?: boolean | null
          payment_terms?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          business_type?: string | null
          company_name?: string | null
          created_at?: string | null
          discount_tier?: string | null
          id?: string | null
          is_active?: boolean | null
          payment_terms?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      enqueue_transactional_email: {
        Args: {
          p_html: string
          p_subject: string
          p_template_name: string
          p_to: string
        }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_wholesale_customer: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
