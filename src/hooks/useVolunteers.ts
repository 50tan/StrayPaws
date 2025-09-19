import { useState, useEffect } from 'react';
import { volunteersApi } from '../lib/api/volunteers';
import { Volunteer } from '../lib/types';
import { isSupabaseConfigured } from '../lib/supabase';

export const useVolunteers = (filters?: {
  skills?: string[];
  availability?: string[];
}) => {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVolunteers = async () => {
    if (!isSupabaseConfigured()) {
      // Return mock data for demo mode
      const mockVolunteers: Volunteer[] = [
        {
          id: 'demo-volunteer-001',
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          phone: '+91-9876543210',
          skills: ['Dog handling', 'Photography', 'Social media'],
          availability: ['Weekend mornings', 'Emergency calls'],
          assigned_tasks: ['Vaccination drive - Banjara Hills'],
          created_at: new Date().toISOString()
        },
        {
          id: 'demo-volunteer-002',
          name: 'Mike Chen',
          email: 'mike@example.com',
          phone: '+91-9876543211',
          skills: ['Veterinary care', 'Transportation', 'Emergency response'],
          availability: ['Weekday evenings', 'Weekend mornings'],
          assigned_tasks: ['Emergency rescue team', 'Medical checkups'],
          created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      
      setVolunteers(mockVolunteers);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await volunteersApi.getVolunteers(filters);
      setVolunteers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch volunteers');
      // Fallback to demo data on error
      const mockVolunteers: Volunteer[] = [
        {
          id: 'demo-volunteer-001',
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          phone: '+91-9876543210',
          skills: ['Dog handling', 'Photography', 'Social media'],
          availability: ['Weekend mornings', 'Emergency calls'],
          assigned_tasks: ['Vaccination drive - Banjara Hills'],
          created_at: new Date().toISOString()
        }
      ];
      setVolunteers(mockVolunteers);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, [filters?.skills, filters?.availability]);

  const registerVolunteer = async (volunteerData: Omit<Volunteer, 'id' | 'created_at'>) => {
    if (!isSupabaseConfigured()) {
      // Simulate successful registration in demo mode
      const newVolunteer = {
        id: 'demo-volunteer-' + Date.now(),
        ...volunteerData,
        created_at: new Date().toISOString()
      };
      setVolunteers(prev => [newVolunteer, ...prev]);
      return newVolunteer;
    }

    try {
      const newVolunteer = await volunteersApi.registerVolunteer(volunteerData);
      await fetchVolunteers(); // Refresh the list
      return newVolunteer;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to register volunteer');
    }
  };

  const updateVolunteerTasks = async (id: string, tasks: string[]) => {
    if (!isSupabaseConfigured()) {
      // Simulate successful update in demo mode
      setVolunteers(prev => prev.map(v => 
        v.id === id ? { ...v, assigned_tasks: tasks } : v
      ));
      return;
    }

    try {
      await volunteersApi.updateVolunteerTasks(id, tasks);
      await fetchVolunteers(); // Refresh the list
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update volunteer tasks');
    }
  };

  return {
    volunteers,
    loading,
    error,
    refetch: fetchVolunteers,
    registerVolunteer,
    updateVolunteerTasks
  };
};