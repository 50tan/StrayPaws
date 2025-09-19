import React from 'react';
import { TrendingUp, Users, Target, Calendar, DollarSign, Award } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useDonations } from '../../hooks/useDonations';
import { LoadingSpinner } from '../ui/LoadingSpinner';

interface CampaignStatsProps {
  title: string;
  raised: number;
  goal: number;
  contributors: number;
  daysLeft: number;
  trend: number;
}

const CampaignStats: React.FC<CampaignStatsProps> = ({
  title,
  raised,
  goal,
  contributors,
  daysLeft,
  trend
}) => {
  const progress = (raised / goal) * 100;
  
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <Badge variant={trend > 0 ? 'success' : trend < 0 ? 'error' : 'neutral'} size="sm">
          {trend > 0 ? '+' : ''}{trend}%
        </Badge>
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-2xl font-bold text-slate-900">
              ₹{raised.toLocaleString()}
            </span>
            <span className="text-sm text-slate-500">
              of ₹{goal.toLocaleString()}
            </span>
          </div>
          <div className="w-full bg-bone-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-teal-500 to-coral-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-slate-900">{Math.round(progress)}%</div>
            <div className="text-xs text-slate-600">Funded</div>
          </div>
          <div>
            <div className="text-lg font-bold text-slate-900">{contributors}</div>
            <div className="text-xs text-slate-600">Contributors</div>
          </div>
          <div>
            <div className="text-lg font-bold text-slate-900">{daysLeft}</div>
            <div className="text-xs text-slate-600">Days Left</div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export const FundraisingDashboard: React.FC = () => {
  const { donations, stats, loading } = useDonations();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const campaigns = [
    {
      title: 'Emergency Vaccination Drive',
      raised: 45000,
      goal: 100000,
      contributors: 89,
      daysLeft: 12,
      trend: 15
    },
    {
      title: 'QR Collar Distribution',
      raised: 28000,
      goal: 50000,
      contributors: 156,
      daysLeft: 8,
      trend: 8
    },
    {
      title: 'Sterilization Campaign',
      raised: 82000,
      goal: 150000,
      contributors: 234,
      daysLeft: 25,
      trend: -3
    }
  ];

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <DollarSign className="w-6 h-6 text-teal-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">
            ₹{stats.total.toLocaleString()}
          </div>
          <div className="text-sm text-slate-600">Total Raised</div>
        </Card>

        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-coral-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-6 h-6 text-coral-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">{stats.count}</div>
          <div className="text-sm text-slate-600">Total Donors</div>
        </Card>

        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">{stats.thisMonth}</div>
          <div className="text-sm text-slate-600">This Month</div>
        </Card>

        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">3</div>
          <div className="text-sm text-slate-600">Active Campaigns</div>
        </Card>
      </div>

      {/* Campaign Performance */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Campaign Performance</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign, index) => (
            <CampaignStats key={index} {...campaign} />
          ))}
        </div>
      </div>

      {/* Recent Donations */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Recent Donations</h2>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
        
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-bone-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Donor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Campaign
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Method
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-bone-200">
                {donations.slice(0, 10).map((donation) => (
                  <tr key={donation.id} className="hover:bg-bone-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">
                        {donation.donor_name}
                      </div>
                      <div className="text-sm text-slate-500">
                        {donation.email}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-slate-900">
                        ₹{donation.amount.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant="info" size="sm">
                        {donation.campaign}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {new Date(donation.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant="neutral" size="sm">
                        {donation.method.toUpperCase()}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Impact Metrics */}
      <Card className="p-8 bg-gradient-to-r from-teal-500 to-coral-500 text-white">
        <h3 className="text-2xl font-bold mb-6 text-center">Impact This Month</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold mb-2">847</div>
            <div className="text-teal-100">Vaccinations Given</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold mb-2">156</div>
            <div className="text-teal-100">Dogs Sterilized</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold mb-2">89</div>
            <div className="text-teal-100">Successful Adoptions</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold mb-2">234</div>
            <div className="text-teal-100">New QR Collars</div>
          </div>
        </div>
      </Card>
    </div>
  );
};