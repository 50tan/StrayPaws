import React from 'react';
import { Heart, Target, Calendar, Users } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface CampaignProps {
  id: string;
  title: string;
  description: string;
  raised: number;
  goal: number;
  contributors: number;
  daysLeft: number;
  impact: string;
  image: string;
}

const CampaignCard: React.FC<CampaignProps & { onDonate: (campaign: string) => void }> = ({
  id,
  title,
  description,
  raised,
  goal,
  contributors,
  daysLeft,
  impact,
  image,
  onDonate
}) => {
  const progress = (raised / goal) * 100;
  
  return (
    <Card className="overflow-hidden">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="absolute top-4 right-4">
          <Badge variant="info" size="sm">
            {daysLeft} days left
          </Badge>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm mb-4">{description}</p>
        
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-slate-700">
              ₹{raised.toLocaleString()} raised
            </span>
            <span className="text-sm text-slate-500">
              ₹{goal.toLocaleString()} goal
            </span>
          </div>
          <div className="w-full bg-bone-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-golden-yellow-500 to-paw-brown-500 h-3 rounded-full transition-all duration-300 relative"
              style={{ width: `${Math.min(progress, 100)}%` }}
            >
              {/* Bone-shaped progress bar effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-golden-yellow-400 to-paw-brown-400 opacity-50"></div>
              <div className="absolute left-1 top-1/2 w-1 h-1 bg-white rounded-full transform -translate-y-1/2"></div>
              <div className="absolute right-1 top-1/2 w-1 h-1 bg-white rounded-full transform -translate-y-1/2"></div>
            </div>
          </div>
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm text-slate-600">{Math.round(progress)}% funded</span>
            <span className="text-sm text-slate-600">{contributors} contributors</span>
          </div>
        </div>
        
        <div className="bg-teal-50 rounded-2xl p-4 mb-6">
          <div className="flex items-center text-teal-700 mb-2">
            <Target className="w-4 h-4 mr-2" />
            <span className="font-medium text-sm">Impact</span>
          </div>
          <p className="text-teal-600 text-sm">{impact}</p>
        </div>
        
        <Button 
          icon={Heart} 
          variant="secondary" 
          className="w-full"
          onClick={() => onDonate(id)}
        >
          Donate Now
        </Button>
      </div>
    </Card>
  );
};

interface DonationCampaignsProps {
  onDonate: (campaign: string) => void;
}

export const DonationCampaigns: React.FC<DonationCampaignsProps> = ({ onDonate }) => {
  const campaigns: CampaignProps[] = [
    {
      id: 'camp_001',
      title: 'Emergency Vaccination Drive',
      description: 'Protect 200 street dogs from rabies with life-saving vaccines in high-risk areas.',
      raised: 45000,
      goal: 100000,
      contributors: 89,
      daysLeft: 12,
      impact: '₹500 = 1 complete vaccination series for a dog',
      image: 'https://images.pexels.com/photos/4445629/pexels-photo-4445629.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'camp_002',
      title: 'QR Collar Distribution',
      description: 'Provide smart collars with QR tracking to help identify and monitor street dogs.',
      raised: 28000,
      goal: 50000,
      contributors: 156,
      daysLeft: 8,
      impact: '₹2000 = 1 QR collar + lifetime tracking for a dog',
      image: 'https://images.pexels.com/photos/1350560/pexels-photo-1350560.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'camp_003',
      title: 'Sterilization Campaign',
      description: 'Control street dog population humanely while providing medical care and recovery.',
      raised: 82000,
      goal: 150000,
      contributors: 234,
      daysLeft: 25,
      impact: '₹3000 = 1 sterilization surgery + 7-day recovery care',
      image: 'https://images.pexels.com/photos/4443854/pexels-photo-4443854.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <section className="py-16 bg-bone-50 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Every donation saves lives 💙
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
            Support our targeted campaigns to provide medical care, tracking, and safety for street dogs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} {...campaign} onDonate={onDonate} />
          ))}
        </div>

        {/* Impact Summary */}
        <Card className="text-center p-8 bg-gradient-to-r from-golden-yellow-500 to-paw-brown-500 text-white">
          <h3 className="text-2xl font-bold mb-6">Your donations in action this month</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold mb-2">847</div>
              <div className="text-golden-yellow-100">Vaccinations Given</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">156</div>
              <div className="text-golden-yellow-100">Dogs Sterilized</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">89</div>
              <div className="text-golden-yellow-100">Successful Adoptions</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">234</div>
              <div className="text-golden-yellow-100">New QR Collars</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};