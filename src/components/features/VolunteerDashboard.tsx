import React from 'react';
import { Users, Clock, CheckCircle, AlertCircle, MapPin, Calendar } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useVolunteers } from '../../hooks/useVolunteers';
import { LoadingSpinner } from '../ui/LoadingSpinner';

interface VolunteerCardProps {
  volunteer: {
    id: string;
    name: string;
    email: string;
    phone: string;
    skills: string[];
    availability: string[];
    assigned_tasks: string[];
    created_at: string;
  };
}

const VolunteerCard: React.FC<VolunteerCardProps> = ({ volunteer }) => {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-slate-900 mb-1">{volunteer.name}</h3>
          <p className="text-sm text-slate-600">{volunteer.email}</p>
          <p className="text-sm text-slate-600">{volunteer.phone}</p>
        </div>
        <Badge variant="success" size="sm">Active</Badge>
      </div>

      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-2">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {volunteer.skills.map((skill, index) => (
              <Badge key={index} variant="info" size="sm">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-2">Availability</h4>
          <div className="flex flex-wrap gap-2">
            {volunteer.availability.map((time, index) => (
              <Badge key={index} variant="neutral" size="sm">
                {time}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-2">Current Tasks</h4>
          {volunteer.assigned_tasks.length > 0 ? (
            <div className="space-y-1">
              {volunteer.assigned_tasks.map((task, index) => (
                <div key={index} className="flex items-center text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                  {task}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No current assignments</p>
          )}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-bone-200">
        <div className="flex justify-between items-center text-sm text-slate-500">
          <span>Joined {new Date(volunteer.created_at).toLocaleDateString()}</span>
          <Button variant="outline" size="sm">
            Assign Task
          </Button>
        </div>
      </div>
    </Card>
  );
};

export const VolunteerDashboard: React.FC = () => {
  const { volunteers, loading } = useVolunteers();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const activeVolunteers = volunteers.length;
  const totalTasks = volunteers.reduce((sum, v) => sum + v.assigned_tasks.length, 0);
  const availableVolunteers = volunteers.filter(v => v.assigned_tasks.length === 0).length;

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-6 h-6 text-teal-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">{activeVolunteers}</div>
          <div className="text-sm text-slate-600">Active Volunteers</div>
        </Card>

        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-coral-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-6 h-6 text-coral-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">{totalTasks}</div>
          <div className="text-sm text-slate-600">Active Tasks</div>
        </Card>

        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">{availableVolunteers}</div>
          <div className="text-sm text-slate-600">Available Now</div>
        </Card>

        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">12</div>
          <div className="text-sm text-slate-600">Urgent Tasks</div>
        </Card>
      </div>

      {/* Upcoming Events */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Upcoming Events</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-bone-50 rounded-2xl">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="font-medium text-slate-900">Vaccination Drive - Banjara Hills</h3>
                <p className="text-sm text-slate-600">Tomorrow, 9:00 AM - 2:00 PM</p>
                <div className="flex items-center mt-1">
                  <MapPin className="w-4 h-4 mr-1 text-slate-500" />
                  <span className="text-sm text-slate-500">Community Center, Banjara Hills</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="warning" size="sm">5 volunteers needed</Badge>
              <Button variant="outline" size="sm" className="mt-2">
                Join Event
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-bone-50 rounded-2xl">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-coral-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-coral-600" />
              </div>
              <div>
                <h3 className="font-medium text-slate-900">Adoption Fair - Jubilee Hills</h3>
                <p className="text-sm text-slate-600">This Weekend, 10:00 AM - 4:00 PM</p>
                <div className="flex items-center mt-1">
                  <MapPin className="w-4 h-4 mr-1 text-slate-500" />
                  <span className="text-sm text-slate-500">Jubilee Hills Park</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="success" size="sm">8 volunteers signed up</Badge>
              <Button variant="outline" size="sm" className="mt-2">
                View Details
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Volunteer List */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Volunteer Directory</h2>
          <Button variant="outline" size="sm">
            Add New Volunteer
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {volunteers.map((volunteer) => (
            <VolunteerCard key={volunteer.id} volunteer={volunteer} />
          ))}
        </div>
      </div>

      {/* Skills Distribution */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Skills Distribution</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { skill: 'Dog handling', count: 15 },
            { skill: 'Veterinary care', count: 8 },
            { skill: 'Photography', count: 12 },
            { skill: 'Social media', count: 10 },
            { skill: 'Transportation', count: 6 },
            { skill: 'Emergency response', count: 9 },
            { skill: 'Event organization', count: 7 },
            { skill: 'Fundraising', count: 5 }
          ].map((item, index) => (
            <div key={index} className="text-center p-4 bg-bone-50 rounded-2xl">
              <div className="text-2xl font-bold text-slate-900 mb-1">{item.count}</div>
              <div className="text-sm text-slate-600">{item.skill}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};