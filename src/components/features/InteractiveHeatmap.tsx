import React, { useState } from 'react';
import { MapPin, Filter, Calendar } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { useIncidents } from '../../hooks/useIncidents';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import ReactMap, { Marker, Popup } from 'react-map-gl';

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

interface Incident {
  id: string;
  geo: { lat: number; lng: number };
  severity: 'low' | 'medium' | 'high';
  type: string;
  description: string;
  datetime: string;
  status?: string;
}

interface FeedingCentre {
  id: string;
  name: string;
  geo: { lat: number; lng: number };
  hours: string;
  contact?: string;
}

interface HeatmapProps {
  isOpen: boolean;
  onClose: () => void;
}

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 'pk.demo';

export const InteractiveHeatmap: React.FC<HeatmapProps> = ({ isOpen, onClose }) => {
  const { incidents, loading } = useIncidents();
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [selectedFeeding, setSelectedFeeding] = useState<FeedingCentre | null>(null);
  const [viewState, setViewState] = useState({
    latitude: 37.7749,
    longitude: -122.4194,
    zoom: 10,
  });
  const [filters, setFilters] = useState({
    period: '7d' as '24h' | '7d' | '30d',
    severity: 'all',
    type: 'all',
    showFeedingCentres: false,
  });

  // Dummy feeding centres (replace with API or hook later)
  const [feedingCentres] = useState<any[]>([
    { id: 1, name: 'Centre A', geo: { lat: 37.78, lng: -122.41 }, hours: '9am-5pm', contact: '123-456' },
    { id: 2, name: 'Centre B', geo: { lat: 37.77, lng: -122.42 }, hours: '24/7', contact: null },
  ]);

  const getIncidentsByArea = () => {
    const areaMap = new Map();
    incidents.forEach((incident: any) => {
      const lat = Math.round(incident.geo.lat * 100) / 100;
      const lng = Math.round(incident.geo.lng * 100) / 100;
      const key = `${lat},${lng}`;
      if (!areaMap.has(key)) {
        areaMap.set(key, {
          lat,
          lng,
          incidents: [],
          highSeverity: 0,
          mediumSeverity: 0,
          lowSeverity: 0,
        });
      }
      const area = areaMap.get(key);
      area.incidents.push(incident);
      if (incident.severity === 'high') area.highSeverity++;
      else if (incident.severity === 'medium') area.mediumSeverity++;
      else area.lowSeverity++;
    });
    return Array.from(areaMap.values()).sort((a, b) => b.incidents.length - a.incidents.length);
  };

  const getHotspotColor = (area: any) => {
    if (area.highSeverity > 0) return 'bg-red-500';
    if (area.mediumSeverity > 2) return 'bg-orange-500';
    if (area.incidents.length > 5) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const getIncidentColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#ef4444';
      case 'medium': return '#f97316';
      case 'low': return '#22c55e';
      default: return '#3b82f6';
    }
  };

  const generateChartData = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    const counts = last7Days.map(date =>
      incidents.filter((i: any) => i.datetime.startsWith(date)).length
    );

    return {
      labels: last7Days.map(d =>
        new Date(d).toLocaleDateString('en-US', { weekday: 'short' })
      ),
      datasets: [
        {
          label: 'Incidents',
          data: counts,
          borderColor: '#FFD166',
          backgroundColor: 'rgba(255, 209, 102, 0.1)',
          fill: true,
          tension: 0.4,
        },
      ],
    };
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'neutral';
    }
  };

  const areas = getIncidentsByArea();
  const chartData = generateChartData();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Incident Heatmap" size="xl">
      <div className="space-y-6">
        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Period */}
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-slate-500" />
              <select
                value={filters.period}
                onChange={e => setFilters({ ...filters, period: e.target.value as any })}
                className="rounded-xl border bg-white dark:bg-slate-800 text-sm"
              >
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
              </select>
            </div>
            {/* Severity */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-slate-500" />
              <select
                value={filters.severity}
                onChange={e => setFilters({ ...filters, severity: e.target.value })}
                className="rounded-xl border bg-white dark:bg-slate-800 text-sm"
              >
                <option value="all">All Severities</option>
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>
            </div>
            {/* Type */}
            <select
              value={filters.type}
              onChange={e => setFilters({ ...filters, type: e.target.value })}
              className="rounded-xl border bg-white dark:bg-slate-800 text-sm"
            >
              <option value="all">All Types</option>
              <option value="aggressive">Aggressive</option>
              <option value="sick">Sick</option>
              <option value="injured">Injured</option>
              <option value="trapped">Trapped</option>
              <option value="missing">Missing</option>
              <option value="other">Other</option>
            </select>
            {/* Feeding centres */}
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={filters.showFeedingCentres}
                onChange={e =>
                  setFilters({ ...filters, showFeedingCentres: e.target.checked })
                }
              />
              <span>Show Feeding Centres</span>
            </label>
          </div>
        </Card>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-2 border-golden-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-600">Loading heatmap data...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Map */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Interactive Incident Map</h3>
              {MAPBOX_TOKEN !== 'pk.demo' ? (
                <div className="h-96 rounded-2xl overflow-hidden">
                  <ReactMap
                    {...viewState}
                    onMove={evt => setViewState(evt.viewState)}
                    mapboxAccessToken={MAPBOX_TOKEN}
                    style={{ width: '100%', height: '100%' }}
                    mapStyle="mapbox://styles/mapbox/streets-v12"
                  >
                    {incidents.map((incident: any) => (
                      <Marker
                        key={incident.id}
                        longitude={incident.geo.lng}
                        latitude={incident.geo.lat}
                        anchor="bottom"
                        onClick={e => {
                          e.originalEvent.stopPropagation();
                          setSelectedIncident(incident);
                        }}
                      >
                        <div
                          className="cursor-pointer hover:scale-110 transition-transform"
                          style={{ color: getIncidentColor(incident.severity) }}
                        >
                          <div className="text-2xl animate-bounce">🐾</div>
                        </div>
                      </Marker>
                    ))}

                    {filters.showFeedingCentres &&
                      feedingCentres.map(c => (
                        <Marker
                          key={c.id}
                          longitude={c.geo.lng}
                          latitude={c.geo.lat}
                          anchor="bottom"
                          onClick={e => {
                            e.originalEvent.stopPropagation();
                            setSelectedFeeding(c);
                          }}
                        >
                          <div className="cursor-pointer hover:scale-110 transition-transform">
                            <div className="text-2xl">🥣</div>
                          </div>
                        </Marker>
                      ))}

                    {selectedIncident && (
                      <Popup
                        longitude={selectedIncident.geo.lng}
                        latitude={selectedIncident.geo.lat}
                        anchor="top"
                        onClose={() => setSelectedIncident(null)}
                      >
                        <div className="p-2">
                          <div className="flex justify-between mb-2">
                            <Badge variant={getSeverityColor(selectedIncident.severity)} size="sm">
                              {selectedIncident.severity.toUpperCase()}
                            </Badge>
                            <Badge variant="neutral" size="sm">
                              {selectedIncident.type.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-sm mb-2">{selectedIncident.description}</p>
                          <p className="text-xs text-slate-500">
                            {new Date(selectedIncident.datetime).toLocaleString()}
                          </p>
                        </div>
                      </Popup>
                    )}

                    {selectedFeeding && (
                      <Popup
                        longitude={selectedFeeding.geo.lng}
                        latitude={selectedFeeding.geo.lat}
                        anchor="top"
                        onClose={() => setSelectedFeeding(null)}
                      >
                        <div className="p-2">
                          <h4 className="font-medium mb-1">{selectedFeeding.name}</h4>
                          <p className="text-sm mb-1">Hours: {selectedFeeding.hours}</p>
                          {selectedFeeding.contact && (
                            <p className="text-sm">Contact: {selectedFeeding.contact}</p>
                          )}
                        </div>
                      </Popup>
                    )}
                  </ReactMap>
                </div>
              ) : (
                <div className="bg-bone-100 h-96 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                    <p>Mapbox token required</p>
                    <p className="text-sm">Add VITE_MAPBOX_ACCESS_TOKEN to .env</p>
                  </div>
                </div>
              )}
            </Card>

            {/* Chart + Hotspots */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Incident Trends</h3>
                <div className="h-64">
                  <Line data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Top Hotspots This Week</h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {areas.slice(0, 10).map((area, i) => (
                    <div
                      key={i}
                      className="flex justify-between p-3 rounded-2xl bg-bone-50 hover:bg-bone-100 cursor-pointer"
                      onClick={() => setSelectedIncident(area.incidents[0])}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded-full ${getHotspotColor(area)}`} />
                        <div>
                          <p className="font-medium">Area {i + 1}</p>
                          <p className="text-sm">
                            {area.lat.toFixed(4)}, {area.lng.toFixed(4)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{area.incidents.length} incidents</p>
                        <div className="flex space-x-1">
                          {area.highSeverity > 0 && <Badge variant="error" size="sm">{area.highSeverity}H</Badge>}
                          {area.mediumSeverity > 0 && <Badge variant="warning" size="sm">{area.mediumSeverity}M</Badge>}
                          {area.lowSeverity > 0 && <Badge variant="success" size="sm">{area.lowSeverity}L</Badge>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="text-center p-4">
            <div className="text-2xl font-bold">{incidents.length}</div>
            <div className="text-sm">Total Incidents</div>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-red-600">
              {incidents.filter((i: Incident) => i.severity === 'high').length}
            </div>
            <div className="text-sm">High Priority</div>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-green-600">
              {incidents.filter((i: Incident) => i.status === 'resolved').length}
            </div>
            <div className="text-sm">Resolved</div>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-grass-green-600">
              {feedingCentres.length}
            </div>
            <div className="text-sm">Feeding Centres</div>
          </Card>
        </div>
      </div>
    </Modal>
  );
};
