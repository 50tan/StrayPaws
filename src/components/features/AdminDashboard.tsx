import React, { useState } from 'react';
import { Users, BarChart3, MapPin, Heart, Settings, Bell } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { VolunteerManagement } from './VolunteerManagement';
import { FundraisingDashboard } from './FundraisingDashboard';
import { InteractiveHeatmap } from './InteractiveHeatmap';
import { DogManagement } from './DogManagement';
import { FeedingCentresMap } from './FeedingCentresMap';

type DashboardTab = 'overview' | 'dogs' | 'volunteers' | 'fundraising' | 'heatmap' | 'feeding' | 'settings';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('dogs');
  const [showHeatmap, setShowHeatmap] = useState(false);

  const tabs = [
    { id: 'overview' as DashboardTab, label: 'Overview', icon: BarChart3 },
    { id: 'dogs' as DashboardTab, label: 'Dogs', icon: Heart },
    { id: 'volunteers' as DashboardTab, label: 'Volunteers', icon: Users },
    { id: 'fundraising' as DashboardTab, label: 'Fundraising', icon: Heart },
    { id: 'heatmap' as DashboardTab, label: 'Heatmap', icon: MapPin },
    { id: 'feeding' as DashboardTab, label: 'Feeding Centres', icon: MapPin },
    { id: 'settings' as DashboardTab, label: 'Settings', icon: Settings },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dogs':
        return <DogManagement />;
      case 'volunteers':
        return <VolunteerManagement />;
      case 'fundraising':
        return <FundraisingDashboard />;
      case 'heatmap':
        return (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Incident Heatmap</h2>
              <p className="text-slate-600 dark:text-slate-300">
                View real-time incident reports and hotspots across the city
              </p>
            </div>
            <Button onClick={() => setShowHeatmap(true)} size="lg">
              Open Interactive Heatmap
            </Button>
            <InteractiveHeatmap
              isOpen={showHeatmap}
              onClose={() => setShowHeatmap(false)}
            />
          </div>
        );
      case 'feeding':
        return <FeedingCentresMap />;
      case 'settings':
        return (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Settings</h2>
            <Card className="p-6">
              <p className="text-slate-600 dark:text-slate-300">
                Settings panel coming soon...
              </p>
            </Card>
          </div>
        );
      default:
        return (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="text-center p-6">
                <div className="w-12 h-12 bg-golden-yellow-100 dark:bg-golden-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-golden-yellow-600 dark:text-golden-yellow-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">156</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Active Volunteers</div>
              </Card>
              <Card className="text-center p-6">
                <div className="w-12 h-12 bg-paw-brown-100 dark:bg-paw-brown-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-paw-brown-600 dark:text-paw-brown-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">₹2.4L</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Funds Raised</div>
              </Card>
              <Card className="text-center p-6">
                <div className="w-12 h-12 bg-grass-green-100 dark:bg-grass-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-grass-green-600 dark:text-grass-green-400" />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">47</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Incidents This Week</div>
              </Card>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">NGO Admin Dashboard</h1>
            <p className="text-slate-600 dark:text-slate-300 mt-2">
              Manage volunteers, track fundraising, and monitor incidents
            </p>
          </div>
          <Button variant="outline" icon={Bell}>
            Notifications
          </Button>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-bone-200 dark:border-slate-700 mb-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-golden-yellow-500 text-golden-yellow-600 dark:text-golden-yellow-400'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div>{renderTabContent()}</div>
      </div>
    </div>
  );
};