import React, { useState, useEffect } from 'react';
import Map, { Marker, Popup } from 'react-map-gl';
import { MapPin, Clock, Phone, Plus, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { feedingCentresApi } from '../../lib/api/feedingCentres';
import { useGeolocation } from '../../lib/hooks/useGeolocation';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 'pk.demo';

interface FeedingCentre {
  id: string;
  name: string;
  geo: { lat: number; lng: number };
  hours: string;
  contact: string;
  verified: boolean;
  notes?: string;
}

export const FeedingCentresMap: React.FC = () => {
  const [centres, setCentres] = useState<FeedingCentre[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCentre, setSelectedCentre] = useState<FeedingCentre | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [viewState, setViewState] = useState({
    longitude: 78.4867,
    latitude: 17.3850,
    zoom: 12
  });
  const [newCentre, setNewCentre] = useState({
    name: '',
    hours: '7–9 AM, 6–8 PM',
    contact: '',
    notes: '',
    lat: 17.3850,
    lng: 78.4867
  });

  const { location, getCurrentLocation } = useGeolocation();

  useEffect(() => {
    fetchCentres();
  }, []);

  useEffect(() => {
    if (location) {
      setNewCentre(prev => ({
        ...prev,
        lat: location.lat,
        lng: location.lng
      }));
    }
  }, [location]);

  const fetchCentres = async () => {
    setLoading(true);
    try {
      // Mock data for demo
      const mockCentres: FeedingCentre[] = [
        {
          id: '1',
          name: 'MG Road Feeding Centre',
          geo: { lat: 17.3860, lng: 78.4870 },
          hours: '7–9 AM, 6–8 PM',
          contact: '+91-9876543210',
          verified: true,
          notes: 'Regular feeding spot with water bowls'
        },
        {
          id: '2',
          name: 'Jubilee Hills Community Centre',
          geo: { lat: 17.3890, lng: 78.4880 },
          hours: '8–10 AM, 7–9 PM',
          contact: '+91-9876543211',
          verified: true,
          notes: 'Covered area, good for rainy days'
        },
        {
          id: '3',
          name: 'Banjara Hills Feeding Point',
          geo: { lat: 17.3870, lng: 78.4875 },
          hours: '6–8 AM, 5–7 PM',
          contact: '+91-9876543212',
          verified: false,
          notes: 'New location, needs verification'
        }
      ];
      setCentres(mockCentres);
    } catch (error) {
      console.error('Failed to fetch feeding centres:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCentre = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const centreData = {
        name: newCentre.name,
        geo: { lat: newCentre.lat, lng: newCentre.lng },
        hours: newCentre.hours,
        contact: newCentre.contact,
        verified: false,
        notes: newCentre.notes
      };

      // In a real app, this would call the API
      // await feedingCentresApi.createFeedingCentre(centreData);
      
      // For demo, add to local state
      const newId = (centres.length + 1).toString();
      setCentres(prev => [...prev, { ...centreData, id: newId }]);
      
      setShowAddForm(false);
      setNewCentre({
        name: '',
        hours: '7–9 AM, 6–8 PM',
        contact: '',
        notes: '',
        lat: 17.3850,
        lng: 78.4867
      });
      
      alert('Feeding centre request submitted! It will be verified by our team.');
    } catch (error) {
      console.error('Failed to add feeding centre:', error);
      alert('Failed to add feeding centre. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-golden-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-slate-600 dark:text-slate-300">Loading feeding centres...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Feeding Centres</h2>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Community feeding spots for street dogs across the city
          </p>
        </div>
        <Button onClick={() => setShowAddForm(true)} icon={Plus}>
          Add New Centre
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center p-6">
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
            {centres.length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Total Centres</div>
        </Card>
        <Card className="text-center p-6">
          <div className="text-2xl font-bold text-grass-green-600 mb-1">
            {centres.filter(c => c.verified).length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Verified</div>
        </Card>
        <Card className="text-center p-6">
          <div className="text-2xl font-bold text-golden-yellow-600 mb-1">
            {centres.filter(c => !c.verified).length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Pending Verification</div>
        </Card>
      </div>

      {/* Map */}
      <Card className="p-6 overflow-hidden">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Feeding Centres Map</h3>
        {MAPBOX_TOKEN !== 'pk.demo' ? (
          <div className="h-96 rounded-2xl overflow-hidden">
            <Map
              {...viewState}
              onMove={evt => setViewState(evt.viewState)}
              mapboxAccessToken={MAPBOX_TOKEN}
              style={{ width: '100%', height: '100%' }}
              mapStyle="mapbox://styles/mapbox/streets-v12"
            >
              {centres.map((centre) => (
                <Marker
                  key={centre.id}
                  longitude={centre.geo.lng}
                  latitude={centre.geo.lat}
                  anchor="bottom"
                  onClick={(e) => {
                    e.originalEvent.stopPropagation();
                    setSelectedCentre(centre);
                  }}
                >
                  <div className="cursor-pointer transform hover:scale-110 transition-transform">
                    <div className={`text-3xl ${centre.verified ? 'animate-bounce' : 'opacity-70'}`}>
                      🥣
                    </div>
                    {centre.verified && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-grass-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                </Marker>
              ))}

              {selectedCentre && (
                <Popup
                  longitude={selectedCentre.geo.lng}
                  latitude={selectedCentre.geo.lat}
                  anchor="top"
                  onClose={() => setSelectedCentre(null)}
                  className="max-w-xs"
                >
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-slate-900">{selectedCentre.name}</h4>
                      <Badge variant={selectedCentre.verified ? 'success' : 'warning'} size="sm">
                        {selectedCentre.verified ? 'Verified' : 'Pending'}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-slate-600">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {selectedCentre.hours}
                      </div>
                      {selectedCentre.contact && (
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-2" />
                          {selectedCentre.contact}
                        </div>
                      )}
                      {selectedCentre.notes && (
                        <p className="mt-2 text-slate-500">{selectedCentre.notes}</p>
                      )}
                    </div>
                  </div>
                </Popup>
              )}
            </Map>
          </div>
        ) : (
          <div className="bg-bone-100 dark:bg-slate-800 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-2" />
              <p className="text-slate-600 dark:text-slate-300">Mapbox token required</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Add VITE_MAPBOX_ACCESS_TOKEN to .env</p>
            </div>
          </div>
        )}
      </Card>

      {/* Centres List */}
      <Card className="p-6">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">All Feeding Centres</h3>
        <div className="space-y-4">
          {centres.map((centre) => (
            <div
              key={centre.id}
              className="flex items-center justify-between p-4 bg-bone-50 dark:bg-slate-800 rounded-2xl hover:bg-bone-100 dark:hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="text-2xl">🥣</div>
                <div>
                  <h4 className="font-medium text-slate-900 dark:text-white">{centre.name}</h4>
                  <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-300">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {centre.hours}
                    </div>
                    {centre.contact && (
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-1" />
                        {centre.contact}
                      </div>
                    )}
                  </div>
                  {centre.notes && (
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{centre.notes}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant={centre.verified ? 'success' : 'warning'} size="sm">
                  {centre.verified ? 'Verified' : 'Pending'}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setViewState({
                      longitude: centre.geo.lng,
                      latitude: centre.geo.lat,
                      zoom: 15
                    });
                    setSelectedCentre(centre);
                  }}
                >
                  View on Map
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Add Centre Modal */}
      <Modal
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        title="Add New Feeding Centre"
        size="lg"
      >
        <form onSubmit={handleAddCentre} className="space-y-6">
          <Input
            label="Centre Name *"
            placeholder="e.g., Park Street Feeding Point"
            value={newCentre.name}
            onChange={(e) => setNewCentre({ ...newCentre, name: e.target.value })}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Feeding Hours"
              placeholder="e.g., 7–9 AM, 6–8 PM"
              value={newCentre.hours}
              onChange={(e) => setNewCentre({ ...newCentre, hours: e.target.value })}
            />
            <Input
              label="Contact Number"
              placeholder="+91 XXXXX XXXXX"
              value={newCentre.contact}
              onChange={(e) => setNewCentre({ ...newCentre, contact: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Latitude *"
              type="number"
              step="any"
              placeholder="17.3850"
              value={newCentre.lat}
              onChange={(e) => setNewCentre({ ...newCentre, lat: parseFloat(e.target.value) || 0 })}
              required
            />
            <Input
              label="Longitude *"
              type="number"
              step="any"
              placeholder="78.4867"
              value={newCentre.lng}
              onChange={(e) => setNewCentre({ ...newCentre, lng: parseFloat(e.target.value) || 0 })}
              required
            />
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={getCurrentLocation}
            disabled={!navigator.geolocation}
          >
            <MapPin className="w-4 h-4 mr-2" />
            Use Current Location
            {location && (
              <span className="ml-2 text-xs text-grass-green-600 dark:text-grass-green-400">
                ✓ Located
              </span>
            )}
          </Button>

          <Textarea
            label="Additional Notes"
            placeholder="Any special instructions, facilities available, etc."
            value={newCentre.notes}
            onChange={(e) => setNewCentre({ ...newCentre, notes: e.target.value })}
            rows={3}
          />

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4">
            <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Important Information</h4>
            <ul className="text-blue-700 dark:text-blue-300 text-sm space-y-1">
              <li>🐾 All new centres require verification by our team</li>
              <li>🐾 Please ensure the location is safe and accessible</li>
              <li>🐾 Regular feeding schedules help dogs rely on the spot</li>
              <li>🐾 Contact information helps coordinate with volunteers</li>
            </ul>
          </div>

          <div className="flex space-x-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowAddForm(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={!newCentre.name}
            >
              Submit for Verification
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};