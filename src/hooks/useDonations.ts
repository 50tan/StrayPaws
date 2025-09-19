import { useState, useEffect } from 'react';
import { donationsApi } from '../lib/api/donations';
import { Donation } from '../lib/types';
import { isSupabaseConfigured } from '../lib/supabase';

export const useDonations = (filters?: {
  campaign?: string;
  email?: string;
  dateRange?: { start: string; end: string };
}) => {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({ total: 0, count: 0, thisMonth: 0 });

  const fetchDonations = async () => {
    if (!isSupabaseConfigured()) {
      // Return mock data for demo mode
      const mockDonations: Donation[] = [
        {
          id: 'demo-donation-001',
          donor_name: 'Anonymous Donor',
          email: 'donor@example.com',
          amount: 2000,
          currency: 'INR',
          method: 'stripe',
          campaign: 'vaccination',
          created_at: new Date().toISOString()
        },
        {
          id: 'demo-donation-002',
          donor_name: 'John Smith',
          email: 'john@example.com',
          amount: 5000,
          currency: 'INR',
          method: 'upi',
          campaign: 'sterilization',
          created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      
      setDonations(mockDonations);
      setStats({
        total: mockDonations.reduce((sum, d) => sum + d.amount, 0),
        count: mockDonations.length,
        thisMonth: mockDonations.length
      });
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const [donationsData, statsData] = await Promise.all([
        donationsApi.getDonations(filters),
        donationsApi.getDonationStats(filters?.campaign)
      ]);
      setDonations(donationsData);
      setStats(statsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch donations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, [filters?.campaign, filters?.email]);

  const createDonation = async (donationData: Omit<Donation, 'id' | 'created_at'>) => {
    if (!isSupabaseConfigured()) {
      // Simulate successful creation in demo mode
      const newDonation = {
        id: 'demo-donation-' + Date.now(),
        ...donationData,
        created_at: new Date().toISOString()
      };
      setDonations(prev => [newDonation, ...prev]);
      setStats(prev => ({
        total: prev.total + donationData.amount,
        count: prev.count + 1,
        thisMonth: prev.thisMonth + 1
      }));
      return newDonation;
    }

    try {
      const newDonation = await donationsApi.createDonation(donationData);
      await fetchDonations(); // Refresh the list
      return newDonation;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to create donation');
    }
  };

  return {
    donations,
    stats,
    loading,
    error,
    refetch: fetchDonations,
    createDonation
  };
};