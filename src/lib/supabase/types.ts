export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Enums: {
      movement_type: "in" | "out" | "adjustment";
      member_role: "owner" | "manager" | "staff";
    };
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          full_name: string | null;
          locale: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          locale?: string;
          created_at?: string;
          updated_at?: string;
        };
        update: {
          id?: string;
          email?: string | null;
          full_name?: string | null;
          locale?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      organizations: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
          updated_at?: string;
        };
        update: {
          id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      organization_members: {
        Row: {
          id: string;
          organization_id: string;
          user_id: string;
          role: Database["public"]["Enums"]["member_role"];
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          user_id: string;
          role?: Database["public"]["Enums"]["member_role"];
          is_active?: boolean;
          created_at?: string;
        };
        update: {
          id?: string;
          organization_id?: string;
          user_id?: string;
          role?: Database["public"]["Enums"]["member_role"];
          is_active?: boolean;
          created_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          organization_id: string;
          name: string;
          sku: string | null;
          category: string | null;
          unit_label: string;
          photo_path: string | null;
          current_stock: number;
          min_stock: number;
          is_low_stock: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          name: string;
          sku?: string | null;
          category?: string | null;
          unit_label: string;
          photo_path?: string | null;
          current_stock?: number;
          min_stock?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        update: {
          id?: string;
          organization_id?: string;
          name?: string;
          sku?: string | null;
          category?: string | null;
          unit_label?: string;
          photo_path?: string | null;
          current_stock?: number;
          min_stock?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      stock_movements: {
        Row: {
          id: string;
          organization_id: string;
          product_id: string;
          type: Database["public"]["Enums"]["movement_type"];
          quantity: number;
          note: string | null;
          occurred_at: string;
          created_by: string;
          resulting_stock: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          product_id: string;
          type: Database["public"]["Enums"]["movement_type"];
          quantity: number;
          note?: string | null;
          occurred_at?: string;
          created_by: string;
          resulting_stock: number;
          created_at?: string;
        };
        update: {
          id?: string;
          organization_id?: string;
          product_id?: string;
          type?: Database["public"]["Enums"]["movement_type"];
          quantity?: number;
          note?: string | null;
          occurred_at?: string;
          created_by?: string;
          resulting_stock?: number;
          created_at?: string;
        };
      };
      activation_events: {
        Row: {
          id: string;
          user_id: string;
          organization_id: string | null;
          event_name: string;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          organization_id?: string | null;
          event_name: string;
          metadata?: Json;
          created_at?: string;
        };
        update: {
          id?: string;
          user_id?: string;
          organization_id?: string | null;
          event_name?: string;
          metadata?: Json;
          created_at?: string;
        };
      };
      waitlist_entries: {
        Row: {
          id: string;
          full_name: string;
          business_name: string;
          email: string;
          whatsapp: string | null;
          niche: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          business_name: string;
          email: string;
          whatsapp?: string | null;
          niche?: string | null;
          created_at?: string;
        };
        update: {
          id?: string;
          full_name?: string;
          business_name?: string;
          email?: string;
          whatsapp?: string | null;
          niche?: string | null;
          created_at?: string;
        };
      };
    };
    Functions: {
      bootstrap_organization: {
        Args: {
          business_name: string;
          owner_name: string | null;
        };
        Returns: string;
      };
      create_stock_movement: {
        Args: {
          p_product_id: string;
          p_type: Database["public"]["Enums"]["movement_type"];
          p_quantity: number;
          p_note: string | null;
          p_occurred_at: string | null;
        };
        Returns: string;
      };
    };
  };
};

export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type MovementRow =
  Database["public"]["Tables"]["stock_movements"]["Row"];
export type OrganizationRow =
  Database["public"]["Tables"]["organizations"]["Row"];
export type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
