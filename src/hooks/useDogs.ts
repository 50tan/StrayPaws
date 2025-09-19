import { useState, useEffect } from 'react';
import { dogsApi } from '../lib/api/dogs';
import { Dog } from '../lib/types';
import { isSupabaseConfigured } from '../lib/supabase';

export const useDogs = (filters?: {
  status?: string;
  adoptable?: boolean;
}) => {
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDogs = async () => {
    if (!isSupabaseConfigured()) {
      // Return mock data for demo mode
      setDogs([
        {
          id: 'demo-001',
          collar_code: 'STRAY-0001',
          name: 'Golu',
          photo_urls: ['https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg'],
          approx_age: '~3 years',
          gender: 'male',
          breed: 'Mixed Breed',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-08-01T00:00:00Z',
            next_due: '2026-08-01T00:00:00Z',
            notes: 'Annual vaccination completed'
          }],
          sterilised: true,
          sterilisation_date: '2024-12-05T00:00:00Z',
          medical_notes: ['Healthy dog, regular checkups'],
          adoptable: false,
          status: 'active',
          last_checkup: '2025-08-01T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-01-01T00:00:00Z',
          geo: { lat: 17.3850, lng: 78.4867 }
        },
        {
          id: 'demo-002',
          collar_code: 'STRAY-0002',
          name: 'Luna',
          photo_urls: ['https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg'],
          approx_age: '~1 year',
          gender: 'female',
          breed: 'Indie',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-07-15T00:00:00Z',
            next_due: '2026-07-15T00:00:00Z',
            notes: 'Recent vaccination'
          }],
          sterilised: true,
          sterilisation_date: '2024-11-20T00:00:00Z',
          medical_notes: ['Young and healthy'],
          adoptable: true,
          status: 'active',
          last_checkup: '2025-07-15T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-02-01T00:00:00Z',
          geo: { lat: 17.3860, lng: 78.4870 }
        },
        {
          id: 'demo-003',
          collar_code: 'STRAY-0003',
          name: 'Buddy',
          photo_urls: ['https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg'],
          approx_age: '~2 years',
          gender: 'male',
          breed: 'Mixed Breed',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-06-20T00:00:00Z',
            next_due: '2026-06-20T00:00:00Z',
            notes: 'Vaccination up to date'
          }],
          sterilised: true,
          sterilisation_date: '2024-10-15T00:00:00Z',
          medical_notes: ['Energetic and healthy'],
          adoptable: true,
          status: 'active',
          last_checkup: '2025-06-20T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-03-01T00:00:00Z',
          geo: { lat: 17.3845, lng: 78.4860 }
        },
        {
          id: 'demo-004',
          collar_code: 'STRAY-0004',
          name: 'Bella',
          photo_urls: ['https://images.pexels.com/photos/1563355/pexels-photo-1563355.jpeg'],
          approx_age: '~4 years',
          gender: 'female',
          breed: 'Indie',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-05-10T00:00:00Z',
            next_due: '2026-05-10T00:00:00Z',
            notes: 'Mature dog, well vaccinated'
          }],
          sterilised: true,
          sterilisation_date: '2024-09-10T00:00:00Z',
          medical_notes: ['Calm temperament, good health'],
          adoptable: true,
          status: 'active',
          last_checkup: '2025-05-10T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-04-01T00:00:00Z',
          geo: { lat: 17.3840, lng: 78.4865 }
        }
      ]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await dogsApi.getDogs(filters);
      setDogs(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch dogs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDogs();
  }, [filters?.status, filters?.adoptable]);

  return {
    dogs,
    loading,
    error,
    refetch: fetchDogs
  };
};

export const useDog = (id: string | null) => {
  const [dog, setDog] = useState<Dog | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDog = async (dogId: string) => {
    if (!isSupabaseConfigured()) {
      // Return mock data for demo mode
      const mockDogs = [
        {
          id: 'demo-001',
          collar_code: 'STRAY-0001',
          name: 'Golu',
          photo_urls: ['https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg'],
          approx_age: '~3 years',
          gender: 'male',
          breed: 'Mixed Breed',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-08-01T00:00:00Z',
            next_due: '2026-08-01T00:00:00Z',
            notes: 'Annual vaccination completed'
          }],
          sterilised: true,
          sterilisation_date: '2024-12-05T00:00:00Z',
          medical_notes: ['Healthy dog, regular checkups'],
          adoptable: false,
          status: 'active',
          last_checkup: '2025-08-01T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-01-01T00:00:00Z',
          geo: { lat: 17.3850, lng: 78.4867 }
        },
        {
          id: 'demo-002',
          collar_code: 'STRAY-0002',
          name: 'Luna',
          photo_urls: ['https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg'],
          approx_age: '~1 year',
          gender: 'female',
          breed: 'Indie',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-07-15T00:00:00Z',
            next_due: '2026-07-15T00:00:00Z',
            notes: 'Recent vaccination'
          }],
          sterilised: true,
          sterilisation_date: '2024-11-20T00:00:00Z',
          medical_notes: ['Young and healthy'],
          adoptable: true,
          status: 'active',
          last_checkup: '2025-07-15T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-02-01T00:00:00Z',
          geo: { lat: 17.3860, lng: 78.4870 }
        },
        {
          id: 'demo-003',
          collar_code: 'STRAY-0003',
          name: 'Buddy',
          photo_urls: ['https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg'],
          approx_age: '~2 years',
          gender: 'male',
          breed: 'Mixed Breed',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-06-20T00:00:00Z',
            next_due: '2026-06-20T00:00:00Z',
            notes: 'Vaccination up to date'
          }],
          sterilised: true,
          sterilisation_date: '2024-10-15T00:00:00Z',
          medical_notes: ['Energetic and healthy'],
          adoptable: true,
          status: 'active',
          last_checkup: '2025-06-20T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-03-01T00:00:00Z',
          geo: { lat: 17.3845, lng: 78.4860 }
        },
        {
          id: 'demo-004',
          collar_code: 'STRAY-0004',
          name: 'Bella',
          photo_urls: ['https://images.pexels.com/photos/1563355/pexels-photo-1563355.jpeg'],
          approx_age: '~4 years',
          gender: 'female',
          breed: 'Indie',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-05-10T00:00:00Z',
            next_due: '2026-05-10T00:00:00Z',
            notes: 'Mature dog, well vaccinated'
          }],
          sterilised: true,
          sterilisation_date: '2024-09-10T00:00:00Z',
          medical_notes: ['Calm temperament, good health'],
          adoptable: true,
          status: 'active',
          last_checkup: '2025-05-10T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-04-01T00:00:00Z',
          geo: { lat: 17.3840, lng: 78.4865 }
        }
      ];
      
      const foundDog = mockDogs.find(d => d.id === dogId || d.collar_code === dogId);
      if (foundDog) {
        setDog(foundDog);
      } else {
        setError('Dog not found');
      }
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await dogsApi.getDogById(dogId);
      setDog(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch dog');
    } finally {
      setLoading(false);
    }
  };

  const fetchDogByCollarCode = async (collarCode: string) => {
    if (!isSupabaseConfigured()) {
      // Return mock data for demo mode
      const mockDogs = [
        {
          id: 'demo-001',
          collar_code: 'STRAY-0001',
          name: 'Golu',
          photo_urls: ['https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg'],
          approx_age: '~3 years',
          gender: 'male',
          breed: 'Mixed Breed',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-08-01T00:00:00Z',
            next_due: '2026-08-01T00:00:00Z',
            notes: 'Annual vaccination completed'
          }],
          sterilised: true,
          sterilisation_date: '2024-12-05T00:00:00Z',
          medical_notes: ['Healthy dog, regular checkups'],
          adoptable: false,
          status: 'active',
          last_checkup: '2025-08-01T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-01-01T00:00:00Z',
          geo: { lat: 17.3850, lng: 78.4867 }
        },
        {
          id: 'demo-002',
          collar_code: 'STRAY-0002',
          name: 'Luna',
          photo_urls: ['https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg'],
          approx_age: '~1 year',
          gender: 'female',
          breed: 'Indie',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-07-15T00:00:00Z',
            next_due: '2026-07-15T00:00:00Z',
            notes: 'Recent vaccination'
          }],
          sterilised: true,
          sterilisation_date: '2024-11-20T00:00:00Z',
          medical_notes: ['Young and healthy'],
          adoptable: true,
          status: 'active',
          last_checkup: '2025-07-15T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-02-01T00:00:00Z',
          geo: { lat: 17.3860, lng: 78.4870 }
        },
        {
          id: 'demo-003',
          collar_code: 'STRAY-0003',
          name: 'Buddy',
          photo_urls: ['https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg'],
          approx_age: '~2 years',
          gender: 'male',
          breed: 'Mixed Breed',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-06-20T00:00:00Z',
            next_due: '2026-06-20T00:00:00Z',
            notes: 'Vaccination up to date'
          }],
          sterilised: true,
          sterilisation_date: '2024-10-15T00:00:00Z',
          medical_notes: ['Energetic and healthy'],
          adoptable: true,
          status: 'active',
          last_checkup: '2025-06-20T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-03-01T00:00:00Z',
          geo: { lat: 17.3845, lng: 78.4860 }
        },
        {
          id: 'demo-004',
          collar_code: 'STRAY-0004',
          name: 'Bella',
          photo_urls: ['https://images.pexels.com/photos/1563355/pexels-photo-1563355.jpeg'],
          approx_age: '~4 years',
          gender: 'female',
          breed: 'Indie',
          vaccinated: true,
          vaccination_records: [{
            vaccine: 'Rabies',
            date: '2025-05-10T00:00:00Z',
            next_due: '2026-05-10T00:00:00Z',
            notes: 'Mature dog, well vaccinated'
          }],
          sterilised: true,
          sterilisation_date: '2024-09-10T00:00:00Z',
          medical_notes: ['Calm temperament, good health'],
          adoptable: true,
          status: 'active',
          last_checkup: '2025-05-10T00:00:00Z',
          ngo_center_id: 'main',
          created_at: '2024-04-01T00:00:00Z',
          geo: { lat: 17.3840, lng: 78.4865 }
        }
      ];
      
      const foundDog = mockDogs.find(d => d.collar_code === collarCode);
      if (foundDog) {
        setDog(foundDog);
      } else {
        setError('Dog not found');
      }
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await dogsApi.getDogByCollarCode(collarCode);
      setDog(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Dog not found');
    } finally {
      setLoading(false);
    }
  };

  const isValidUUID = (str: string): boolean => {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(str);
  };

  useEffect(() => {
    if (id) {
      if (id.startsWith('demo-') || !isValidUUID(id)) {
        fetchDogByCollarCode(id);
      } else {
        fetchDog(id);
      }
    }
  }, [id]);

  return {
    dog,
    loading,
    error,
    fetchDog,
    fetchDogByCollarCode
  };
};