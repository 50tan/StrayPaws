import { supabase } from '../supabase';
import { AdoptionApplication } from '../types';

export const adoptionsApi = {
  // Submit adoption application
  async submitApplication(applicationData: Omit<AdoptionApplication, 'id' | 'submitted_at'>) {
    const { data, error } = await supabase
      .from('adoption_applications')
      .insert([applicationData])
      .select(`
        *,
        dogs (
          id,
          name,
          collar_code,
          photo_urls,
          breed,
          approx_age,
          gender
        )
      `)
      .single();

    if (error) throw error;
    return data;
  },

  // Get adoption applications
  async getApplications(filters?: {
    status?: string;
    dogId?: string;
    applicantEmail?: string;
  }) {
    let query = supabase
      .from('adoption_applications')
      .select(`
        *,
        dogs (
          id,
          name,
          collar_code,
          photo_urls,
          breed,
          approx_age,
          gender
        )
      `)
      .order('submitted_at', { ascending: false });

    if (filters?.status) {
      query = query.eq('status', filters.status);
    }

    if (filters?.dogId) {
      query = query.eq('dog_id', filters.dogId);
    }

    if (filters?.applicantEmail) {
      query = query.eq('applicant_email', filters.applicantEmail);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Update application status
  async updateApplicationStatus(
    id: string, 
    status: 'pending' | 'approved' | 'rejected',
    notes?: string
  ) {
    const { data, error } = await supabase
      .from('adoption_applications')
      .update({ status, notes })
      .eq('id', id)
      .select(`
        *,
        dogs (
          id,
          name,
          collar_code,
          photo_urls,
          breed,
          approx_age,
          gender
        )
      `)
      .single();

    if (error) throw error;
    return data;
  }
};