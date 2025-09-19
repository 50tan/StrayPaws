import { supabase } from '../supabase';
import { Incident } from '../types';

export const incidentsApi = {
  // Create new incident
  async createIncident(incidentData: Omit<Incident, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('incidents')
      .insert([{
        ...incidentData,
        datetime: incidentData.datetime || new Date().toISOString()
      }])
      .select()
      .single();

    if (error) throw error;
    return data as Incident;
  },

  // Get incidents with filters
  async getIncidents(filters?: {
    dogId?: string;
    type?: string;
    severity?: string;
    status?: string;
    dateRange?: { start: string; end: string };
    bbox?: { north: number; south: number; east: number; west: number };
  }) {
    let query = supabase
      .from('incidents')
      .select(`
        *,
        dogs (
          id,
          name,
          collar_code,
          photo_urls
        )
      `)
      .order('datetime', { ascending: false });

    if (filters?.dogId) {
      query = query.eq('dog_id', filters.dogId);
    }

    if (filters?.type) {
      query = query.eq('type', filters.type);
    }

    if (filters?.severity) {
      query = query.eq('severity', filters.severity);
    }

    if (filters?.status) {
      query = query.eq('status', filters.status);
    }

    if (filters?.dateRange) {
      query = query
        .gte('datetime', filters.dateRange.start)
        .lte('datetime', filters.dateRange.end);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Update incident status
  async updateIncidentStatus(id: string, status: 'new' | 'in-progress' | 'escalated' | 'resolved') {
    const { data, error } = await supabase
      .from('incidents')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as Incident;
  },

  // Get incident hotspots
  async getHotspots(period: '24h' | '7d' | '30d' = '7d') {
    const now = new Date();
    const startDate = new Date();
    
    switch (period) {
      case '24h':
        startDate.setHours(now.getHours() - 24);
        break;
      case '7d':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(now.getDate() - 30);
        break;
    }

    const { data, error } = await supabase
      .from('incidents')
      .select('geo, severity, type')
      .gte('datetime', startDate.toISOString());

    if (error) throw error;
    return data;
  }
};