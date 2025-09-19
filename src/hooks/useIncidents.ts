import { useState, useEffect } from 'react';
import { incidentsApi } from '../lib/api/incidents';
import { Incident } from '../lib/types';
import { isSupabaseConfigured } from '../lib/supabase';

export const useIncidents = (filters?: {
  dogId?: string;
  type?: string;
  severity?: string;
  status?: string;
}) => {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIncidents = async () => {
    if (!isSupabaseConfigured()) {
      // Return mock data for demo mode
      setIncidents([
        {
          id: 'demo-incident-001',
          dog_id: 'demo-001',
          type: 'sick',
          severity: 'medium',
          description: 'Dog appears to have a minor limp and looks unwell',
          images: [],
          reporter_name: null,
          reporter_contact: null,
          geo: { lat: 17.3850, lng: 78.4867 },
          datetime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          status: 'new',
          created_at: new Date().toISOString(),
          dogs: {
            id: 'demo-001',
            name: 'Golu',
            collar_code: 'STRAY-0001',
            photo_urls: ['https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg']
          }
        }
      ]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await incidentsApi.getIncidents(filters);
      setIncidents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch incidents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, [filters?.dogId, filters?.type, filters?.severity, filters?.status]);

  const createIncident = async (incidentData: Omit<Incident, 'id' | 'created_at'>) => {
    if (!isSupabaseConfigured()) {
      // Simulate successful creation in demo mode
      alert('Demo Mode: Incident report submitted successfully! In production, this would be sent to the rescue team.');
      return {
        id: 'demo-incident-' + Date.now(),
        ...incidentData,
        created_at: new Date().toISOString()
      };
    }

    try {
      const newIncident = await incidentsApi.createIncident(incidentData);
      await fetchIncidents(); // Refresh the list
      return newIncident;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to create incident');
    }
  };

  return {
    incidents,
    loading,
    error,
    refetch: fetchIncidents,
    createIncident
  };
};