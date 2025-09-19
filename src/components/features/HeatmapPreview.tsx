import React from 'react';
import { MapPin, TrendingUp, AlertTriangle, Calendar } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface HotspotProps {
  area: string;
  incidents: number;
  trend: 'up' | 'down' | 'stable';
  severity: 'low' | 'medium' | 'high';
}

const HotspotCard: React.FC<HotspotProps> = ({ area, incidents, trend, severity }) => {
  const severityColors = {
    low: 'success',
    medium: 'warning',
    high: 'error'
  } as const;

  const trendIcons = {
    up: <TrendingUp className="w-4 h-4 text-red-500" />,
    down: <TrendingUp className="w-4 h-4 text-green-500 transform rotate-180" />,
    stable: <div className="w-4 h-4 bg-slate-400 rounded-full" />
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-bone-200">
      <div className="flex items-center space-x-3">
        <MapPin className="w-5 h-5 text-slate-500" />
        <div>
          <h4 className="font-medium text-slate-900">{area}</h4>
          <p className="text-sm text-slate-600">{incidents} incidents this week</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {trendIcons[trend]}
        <Badge variant={severityColors[severity]} size="sm">
          {severity.toUpperCase()}
        </Badge>
      </div>
    </div>
  );
};

interface HeatmapPreviewProps {
  onViewHeatmap: () => void;
}

export const HeatmapPreview: React.FC<HeatmapPreviewProps> = ({ onViewHeatmap }) => {
  const hotspots: HotspotProps[] = [
    { area: 'Banjara Hills', incidents: 12, trend: 'up', severity: 'high' },
    { area: 'Jubilee Hills', incidents: 8, trend: 'down', severity: 'medium' },
    { area: 'Madhapur', incidents: 15, trend: 'up', severity: 'high' },
    { area: 'Gachibowli', incidents: 6, trend: 'stable', severity: 'low' },
    { area: 'Kondapur', incidents: 9, trend: 'down', severity: 'medium' }
  ];

  return (
    <section className="py-16 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Track incident hotspots in real-time 📍
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Our community-powered heatmap helps identify areas that need immediate attention 
              and resources for street dog welfare.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">High Priority Areas</h3>
                  <p className="text-slate-600">Immediate rescue team dispatch</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mr-4">
                  <MapPin className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Feeding Centre Optimization</h3>
                  <p className="text-slate-600">Strategic placement of resources</p>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mr-4">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Vaccination Campaigns</h3>
                  <p className="text-slate-600">Targeted health interventions</p>
                </div>
              </div>
            </div>

            <Button size="lg" className="w-full sm:w-auto" onClick={onViewHeatmap}>
              Open Interactive Heatmap
            </Button>
          </div>

          {/* Hotspots List */}
          <div>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900">Top Hotspots This Week</h3>
                <Badge variant="warning">Live Data</Badge>
              </div>

              <div className="space-y-4">
                {hotspots.map((hotspot, index) => (
                  <HotspotCard key={index} {...hotspot} />
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-bone-200">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-slate-900">47</div>
                    <div className="text-sm text-slate-600">This Week</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">-12%</div>
                    <div className="text-sm text-slate-600">vs Last Week</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-teal-600">8</div>
                    <div className="text-sm text-slate-600">Resolved</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};