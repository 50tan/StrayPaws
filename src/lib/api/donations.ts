import { supabase } from '../supabase';
import { Donation } from '../types';

export const donationsApi = {
  // Create donation record
  async createDonation(donationData: Omit<Donation, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('donations')
      .insert([donationData])
      .select()
      .single();

    if (error) throw error;
    return data as Donation;
  },

  // Get donations with filters
  async getDonations(filters?: {
    campaign?: string;
    email?: string;
    dateRange?: { start: string; end: string };
  }) {
    let query = supabase
      .from('donations')
      .select('*')
      .order('created_at', { ascending: false });

    if (filters?.campaign) {
      query = query.eq('campaign', filters.campaign);
    }

    if (filters?.email) {
      query = query.eq('email', filters.email);
    }

    if (filters?.dateRange) {
      query = query
        .gte('created_at', filters.dateRange.start)
        .lte('created_at', filters.dateRange.end);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data as Donation[];
  },

  // Get donation statistics
  async getDonationStats(campaign?: string) {
    let query = supabase
      .from('donations')
      .select('amount, currency, created_at');

    if (campaign) {
      query = query.eq('campaign', campaign);
    }

    const { data, error } = await query;
    if (error) throw error;

    const total = data.reduce((sum, donation) => sum + Number(donation.amount), 0);
    const count = data.length;
    const thisMonth = data.filter(d => {
      const donationDate = new Date(d.created_at);
      const now = new Date();
      return donationDate.getMonth() === now.getMonth() && 
             donationDate.getFullYear() === now.getFullYear();
    }).length;

    return { total, count, thisMonth };
  }
};