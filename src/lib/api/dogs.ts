import { supabase } from '../supabase';
import { Dog } from '../types';

export const dogsApi = {
  // Get all dogs with optional filters
  async getDogs(filters?: {
    status?: string;
    adoptable?: boolean;
    bbox?: { north: number; south: number; east: number; west: number };
  }) {
    let query = supabase
      .from('dogs')
      .select('*')
      .order('created_at', { ascending: false });

    if (filters?.status) {
      query = query.eq('status', filters.status);
    }

    if (filters?.adoptable !== undefined) {
      query = query.eq('adoptable', filters.adoptable);
    }

    // TODO: Add bbox filtering for geolocation
    if (filters?.bbox) {
      // Implement geospatial filtering when needed
    }

    const { data, error } = await query;
    if (error) throw error;
    return data as Dog[];
  },

  // Get dog by ID
  async getDogById(id: string) {
    const { data, error } = await supabase
      .from('dogs')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data as Dog;
  },

  // Get dog by collar code
  async getDogByCollarCode(collarCode: string) {
    const { data, error } = await supabase
      .from('dogs')
      .select('*')
      .eq('collar_code', collarCode)
      .single();

    if (error) throw error;
    return data as Dog;
  },

  // Create new dog record
  async createDog(dogData: Omit<Dog, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('dogs')
      .insert([dogData])
      .select()
      .single();

    if (error) throw error;
    return data as Dog;
  },

  // Update dog record
  async updateDog(id: string, updates: Partial<Dog>) {
    const { data, error } = await supabase
      .from('dogs')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as Dog;
  },

  // Add vaccination record
  async addVaccinationRecord(dogId: string, vaccinationRecord: {
    vaccine: string;
    date: string;
    next_due: string;
    notes?: string;
  }) {
    // First get current vaccination records
    const { data: dog, error: fetchError } = await supabase
      .from('dogs')
      .select('vaccination_records')
      .eq('id', dogId)
      .single();

    if (fetchError) throw fetchError;

    const currentRecords = dog.vaccination_records || [];
    const updatedRecords = [...currentRecords, vaccinationRecord];

    const { data, error } = await supabase
      .from('dogs')
      .update({ 
        vaccination_records: updatedRecords,
        vaccinated: true,
        last_checkup: new Date().toISOString()
      })
      .eq('id', dogId)
      .select()
      .single();

    if (error) throw error;
    return data as Dog;
  },

  // Update sterilization status
  async updateSterilizationStatus(dogId: string, sterilised: boolean, date?: string) {
    const updates: Partial<Dog> = {
      sterilised,
      sterilisation_date: sterilised && date ? date : null,
      last_checkup: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('dogs')
      .update(updates)
      .eq('id', dogId)
      .select()
      .single();

    if (error) throw error;
    return data as Dog;
  },

  // Add medical note
  async addMedicalNote(dogId: string, note: string) {
    // First get current medical notes
    const { data: dog, error: fetchError } = await supabase
      .from('dogs')
      .select('medical_notes')
      .eq('id', dogId)
      .single();

    if (fetchError) throw fetchError;

    const currentNotes = dog.medical_notes || [];
    const updatedNotes = [...currentNotes, `${new Date().toISOString()}: ${note}`];

    const { data, error } = await supabase
      .from('dogs')
      .update({ 
        medical_notes: updatedNotes,
        last_checkup: new Date().toISOString()
      })
      .eq('id', dogId)
      .select()
      .single();

    if (error) throw error;
    return data as Dog;
  }
};