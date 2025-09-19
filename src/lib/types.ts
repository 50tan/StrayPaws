import { Database } from './supabase';

export type Dog = Database['public']['Tables']['dogs']['Row'];
export type Incident = Database['public']['Tables']['incidents']['Row'];
export type FeedingCentre = Database['public']['Tables']['feeding_centres']['Row'];
export type Donation = Database['public']['Tables']['donations']['Row'];
export type Volunteer = Database['public']['Tables']['volunteers']['Row'];
export type AdoptionApplication = Database['public']['Tables']['adoption_applications']['Row'];

export interface GeoLocation {
  lat: number;
  lng: number;
}

export interface VaccinationRecord {
  vaccine: string;
  date: string;
  next_due: string;
  notes?: string;
}

export interface User {
  id: string;
  email: string;
  role: 'superadmin' | 'field_volunteer' | 'vet' | 'municipal_rep' | 'volunteer_coordinator' | 'content_editor';
  name: string;
}