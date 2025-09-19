import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate environment variables
if (!supabaseUrl || !supabaseKey || supabaseUrl === 'https://demo.supabase.co' || supabaseKey === 'demo-key') {
  console.error('❌ Supabase configuration missing or using demo values');
  console.error('Please check your .env file and ensure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set');
  console.error('See SUPABASE_SETUP.md for detailed setup instructions');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return supabaseUrl && 
         supabaseKey &&
         supabaseUrl !== 'https://demo.supabase.co' &&
         supabaseKey !== 'demo-key' &&
         supabaseUrl.includes('.supabase.co');
};

export type Database = {
  public: {
    Tables: {
      dogs: {
        Row: {
          id: string;
          collar_code: string;
          name: string | null;
          photo_urls: string[];
          approx_age: string | null;
          gender: 'male' | 'female' | 'unknown';
          breed: string | null;
          vaccinated: boolean;
          vaccination_records: Array<{
            vaccine: string;
            date: string;
            next_due: string;
            notes?: string;
          }>;
          sterilised: boolean;
          sterilisation_date: string | null;
          medical_notes: string[];
          adoptable: boolean;
          status: 'active' | 'missing' | 'deceased' | 'adopted';
          last_checkup: string;
          ngo_center_id: string;
          created_at: string;
          geo: { lat: number; lng: number };
        };
        Insert: Omit<Database['public']['Tables']['dogs']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['dogs']['Insert']>;
      };
      incidents: {
        Row: {
          id: string;
          dog_id: string | null;
          type: 'aggressive' | 'sick' | 'injured' | 'trapped' | 'missing' | 'other';
          severity: 'low' | 'medium' | 'high';
          description: string;
          images: string[];
          reporter_name: string | null;
          reporter_contact: string | null;
          geo: { lat: number; lng: number };
          datetime: string;
          status: 'new' | 'in-progress' | 'escalated' | 'resolved';
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['incidents']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['incidents']['Insert']>;
      };
      feeding_centres: {
        Row: {
          id: string;
          name: string;
          geo: { lat: number; lng: number };
          hours: string;
          contact: string;
          verified: boolean;
          notes: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['feeding_centres']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['feeding_centres']['Insert']>;
      };
      donations: {
        Row: {
          id: string;
          donor_name: string;
          email: string;
          amount: number;
          currency: string;
          method: string;
          campaign: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['donations']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['donations']['Insert']>;
      };
      volunteers: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string;
          skills: string[];
          availability: string[];
          assigned_tasks: string[];
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['volunteers']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['volunteers']['Insert']>;
      };
      adoption_applications: {
        Row: {
          id: string;
          dog_id: string;
          applicant_name: string;
          applicant_email: string;
          applicant_phone: string;
          address: string;
          reason: string;
          home_check_availability: string;
          status: 'pending' | 'approved' | 'rejected';
          submitted_at: string;
          notes: string | null;
        };
        Insert: Omit<Database['public']['Tables']['adoption_applications']['Row'], 'id' | 'submitted_at'>;
        Update: Partial<Database['public']['Tables']['adoption_applications']['Insert']>;
      };
    };
  };
};