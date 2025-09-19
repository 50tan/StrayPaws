import { supabase } from '../supabase';
import { FeedingCentre } from '../types';

export const feedingCentresApi = {
  // Get all feeding centres
  async getFeedingCentres(verified?: boolean) {
    let query = supabase
      .from('feeding_centres')
      .select('*')
      .order('name');

    if (verified !== undefined) {
      query = query.eq('verified', verified);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data as FeedingCentre[];
  },

  // Create new feeding centre
  async createFeedingCentre(centreData: Omit<FeedingCentre, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('feeding_centres')
      .insert([centreData])
      .select()
      .single();

    if (error) throw error;
    return data as FeedingCentre;
  },

  // Update feeding centre verification status
  async updateVerificationStatus(id: string, verified: boolean) {
    const { data, error } = await supabase
      .from('feeding_centres')
      .update({ verified })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as FeedingCentre;
  }
};