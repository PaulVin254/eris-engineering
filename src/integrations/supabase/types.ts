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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      audit_requests: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          phone: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          phone: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string
        }
        Relationships: []
      }
      chat_history: {
        Row: {
          content: string
          created_at: string | null
          id: string
          phone: string | null
          role: string
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          phone?: string | null
          role: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          phone?: string | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_history_phone_fkey"
            columns: ["phone"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["phone"]
          },
        ]
      }
      contact_leads: {
        Row: {
          budget_range: string
          created_at: string | null
          email: string
          id: string
          message: string | null
          name: string
          phone: string
          project_type: string
          source_page: string | null
          updated_at: string | null
        }
        Insert: {
          budget_range: string
          created_at?: string | null
          email: string
          id?: string
          message?: string | null
          name: string
          phone: string
          project_type: string
          source_page?: string | null
          updated_at?: string | null
        }
        Update: {
          budget_range?: string
          created_at?: string | null
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string
          project_type?: string
          source_page?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          budget: string | null
          created_at: string | null
          email: string
          fear: string | null
          id: number
          name: string
          phone: string | null
          source: string | null
        }
        Insert: {
          budget?: string | null
          created_at?: string | null
          email: string
          fear?: string | null
          id?: number
          name: string
          phone?: string | null
          source?: string | null
        }
        Update: {
          budget?: string | null
          created_at?: string | null
          email?: string
          fear?: string | null
          id?: number
          name?: string
          phone?: string | null
          source?: string | null
        }
        Relationships: []
      }
      eris_intake: {
        Row: {
          asset_location: string | null
          boq_link: string | null
          boq_uploaded: boolean | null
          brevo_email_sent: boolean | null
          created_at: string | null
          documentation_status: string | null
          email: string
          estimated_valuation: string | null
          follow_up_notes: string | null
          full_name: string
          id: string
          phone_number: string
          report_sent: boolean | null
          whatsapp_strike_sent: boolean | null
        }
        Insert: {
          asset_location?: string | null
          boq_link?: string | null
          boq_uploaded?: boolean | null
          brevo_email_sent?: boolean | null
          created_at?: string | null
          documentation_status?: string | null
          email: string
          estimated_valuation?: string | null
          follow_up_notes?: string | null
          full_name: string
          id?: string
          phone_number: string
          report_sent?: boolean | null
          whatsapp_strike_sent?: boolean | null
        }
        Update: {
          asset_location?: string | null
          boq_link?: string | null
          boq_uploaded?: boolean | null
          brevo_email_sent?: boolean | null
          created_at?: string | null
          documentation_status?: string | null
          email?: string
          estimated_valuation?: string | null
          follow_up_notes?: string | null
          full_name?: string
          id?: string
          phone_number?: string
          report_sent?: boolean | null
          whatsapp_strike_sent?: boolean | null
        }
        Relationships: []
      }
      eris_sessions: {
        Row: {
          context: Json | null
          last_message_at: string | null
          phone: string
          state: string | null
          updated_at: string | null
        }
        Insert: {
          context?: Json | null
          last_message_at?: string | null
          phone: string
          state?: string | null
          updated_at?: string | null
        }
        Update: {
          context?: Json | null
          last_message_at?: string | null
          phone?: string
          state?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "eris_sessions_phone_fkey"
            columns: ["phone"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["phone"]
          },
        ]
      }
      interactions: {
        Row: {
          created_at: string | null
          event_type: string
          id: string
          metadata: Json | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "interactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          created_at: string | null
          id: string
          invoice_id: string | null
          quantity: number | null
          sku_raw: string | null
          total_kes: number | null
          unit_price_kes: number | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          invoice_id?: string | null
          quantity?: number | null
          sku_raw?: string | null
          total_kes?: number | null
          unit_price_kes?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          invoice_id?: string | null
          quantity?: number | null
          sku_raw?: string | null
          total_kes?: number | null
          unit_price_kes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          created_at: string | null
          currency: string | null
          id: string
          item_count: number | null
          pdf_url: string | null
          raw_input: string | null
          ref_number: string
          total_kes: number | null
          user_id: string | null
          was_branded: boolean | null
        }
        Insert: {
          created_at?: string | null
          currency?: string | null
          id?: string
          item_count?: number | null
          pdf_url?: string | null
          raw_input?: string | null
          ref_number: string
          total_kes?: number | null
          user_id?: string | null
          was_branded?: boolean | null
        }
        Update: {
          created_at?: string | null
          currency?: string | null
          id?: string
          item_count?: number | null
          pdf_url?: string | null
          raw_input?: string | null
          ref_number?: string
          total_kes?: number | null
          user_id?: string | null
          was_branded?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          chat_summary: string | null
          cost_per_sqm: number | null
          created_at: string | null
          estimate_count: number | null
          estimated_total_kes: number | null
          finish_level: string | null
          funnel_stage: string | null
          house_type: string | null
          id: string
          last_contacted_at: string | null
          location_name: string | null
          nurture_day_reached: number | null
          pdf_url: string | null
          session_id: string | null
          size_sqm: number | null
          timeline_intent: string | null
          updated_at: string | null
          user_email: string | null
          user_name: string | null
          user_phone: string | null
        }
        Insert: {
          chat_summary?: string | null
          cost_per_sqm?: number | null
          created_at?: string | null
          estimate_count?: number | null
          estimated_total_kes?: number | null
          finish_level?: string | null
          funnel_stage?: string | null
          house_type?: string | null
          id?: string
          last_contacted_at?: string | null
          location_name?: string | null
          nurture_day_reached?: number | null
          pdf_url?: string | null
          session_id?: string | null
          size_sqm?: number | null
          timeline_intent?: string | null
          updated_at?: string | null
          user_email?: string | null
          user_name?: string | null
          user_phone?: string | null
        }
        Update: {
          chat_summary?: string | null
          cost_per_sqm?: number | null
          created_at?: string | null
          estimate_count?: number | null
          estimated_total_kes?: number | null
          finish_level?: string | null
          funnel_stage?: string | null
          house_type?: string | null
          id?: string
          last_contacted_at?: string | null
          location_name?: string | null
          nurture_day_reached?: number | null
          pdf_url?: string | null
          session_id?: string | null
          size_sqm?: number | null
          timeline_intent?: string | null
          updated_at?: string | null
          user_email?: string | null
          user_name?: string | null
          user_phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: true
            referencedRelation: "sessions"
            referencedColumns: ["session_id"]
          },
        ]
      }
      nurture_drafts: {
        Row: {
          approval_token: string
          body_html: string | null
          body_plain: string | null
          channel: string
          created_at: string | null
          day: number
          expires_at: string | null
          feedback_history: Json | null
          id: string
          lead_id: string | null
          parent_draft_id: string | null
          rejection_feedback: string | null
          status: string | null
          subject: string | null
          version: number | null
          whatsapp_body: string | null
        }
        Insert: {
          approval_token: string
          body_html?: string | null
          body_plain?: string | null
          channel?: string
          created_at?: string | null
          day: number
          expires_at?: string | null
          feedback_history?: Json | null
          id?: string
          lead_id?: string | null
          parent_draft_id?: string | null
          rejection_feedback?: string | null
          status?: string | null
          subject?: string | null
          version?: number | null
          whatsapp_body?: string | null
        }
        Update: {
          approval_token?: string
          body_html?: string | null
          body_plain?: string | null
          channel?: string
          created_at?: string | null
          day?: number
          expires_at?: string | null
          feedback_history?: Json | null
          id?: string
          lead_id?: string | null
          parent_draft_id?: string | null
          rejection_feedback?: string | null
          status?: string | null
          subject?: string | null
          version?: number | null
          whatsapp_body?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nurture_drafts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      sessions: {
        Row: {
          app_name: string
          created_at: string | null
          history: Json | null
          session_id: string
          updated_at: string | null
          user_email: string | null
          user_id: string
          user_name: string | null
          user_phone: string | null
        }
        Insert: {
          app_name: string
          created_at?: string | null
          history?: Json | null
          session_id: string
          updated_at?: string | null
          user_email?: string | null
          user_id: string
          user_name?: string | null
          user_phone?: string | null
        }
        Update: {
          app_name?: string
          created_at?: string | null
          history?: Json | null
          session_id?: string
          updated_at?: string | null
          user_email?: string | null
          user_id?: string
          user_name?: string | null
          user_phone?: string | null
        }
        Relationships: []
      }
      users: {
        Row: {
          active_template: string | null
          county: string | null
          id: string
          invoice_count: number | null
          paybill_account: string | null
          paybill_number: string | null
          phone: string
          referral_count: number | null
          referred_by: string | null
          registered_at: string | null
          shop_name: string | null
          state: string | null
          terms_accepted: boolean | null
          terms_accepted_at: string | null
          till_name: string | null
          till_number: string | null
          updated_at: string | null
          watermark_removed: boolean | null
        }
        Insert: {
          active_template?: string | null
          county?: string | null
          id?: string
          invoice_count?: number | null
          paybill_account?: string | null
          paybill_number?: string | null
          phone: string
          referral_count?: number | null
          referred_by?: string | null
          registered_at?: string | null
          shop_name?: string | null
          state?: string | null
          terms_accepted?: boolean | null
          terms_accepted_at?: string | null
          till_name?: string | null
          till_number?: string | null
          updated_at?: string | null
          watermark_removed?: boolean | null
        }
        Update: {
          active_template?: string | null
          county?: string | null
          id?: string
          invoice_count?: number | null
          paybill_account?: string | null
          paybill_number?: string | null
          phone?: string
          referral_count?: number | null
          referred_by?: string | null
          registered_at?: string | null
          shop_name?: string | null
          state?: string | null
          terms_accepted?: boolean | null
          terms_accepted_at?: string | null
          till_name?: string | null
          till_number?: string | null
          updated_at?: string | null
          watermark_removed?: boolean | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      increment_estimate_count: {
        Args: { lead_email: string }
        Returns: undefined
      }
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
