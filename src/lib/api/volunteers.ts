import { supabase } from '../supabase';
import { isSupabaseConfigured } from '../supabase';
import { Volunteer } from '../types';

export const volunteersApi = {
  // Register new volunteer
  async registerVolunteer(volunteerData: Omit<Volunteer, 'id' | 'created_at'>) {
    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      // Return mock success in demo mode
      return {
        id: 'demo-volunteer-' + Date.now(),
        ...volunteerData,
        created_at: new Date().toISOString()
      } as Volunteer;
    }

    const { data, error } = await supabase
      .from('volunteers')
      .insert([volunteerData])
      .select()
      .single();

    if (error) throw error;
    return data as Volunteer;
  },

  // Get volunteers with filters
  async getVolunteers(filters?: {
    skills?: string[];
    availability?: string[];
  }) {
    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      // Return mock data in demo mode
      return [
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
      ] as Volunteer[];
    }

    let query = supabase
      .from('volunteers')
      .select('*')
      .order('created_at', { ascending: false });

    // TODO: Add array filtering for skills and availability when needed

    const { data, error } = await query;
    if (error) throw error;
    return data as Volunteer[];
  },

  // Update volunteer tasks
  async updateVolunteerTasks(id: string, tasks: string[]) {
    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      // Return mock success in demo mode
      return {
        id,
        assigned_tasks: tasks
      } as any;
    }

    const { data, error } = await supabase
      .from('volunteers')
      .update({ assigned_tasks: tasks })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as Volunteer;
  }
};