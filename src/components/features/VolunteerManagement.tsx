import React, { useState } from 'react';
import { Users, Clock, CheckCircle, AlertCircle, MapPin, Calendar, Plus, Edit, Trash2, Filter } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Textarea } from '../ui/Textarea';
import { useVolunteers } from '../../hooks/useVolunteers';
import { LoadingSpinner } from '../ui/LoadingSpinner';

interface TaskAssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  volunteer: any;
  onAssignTask: (volunteerId: string, task: string) => void;
}

const TaskAssignmentModal: React.FC<TaskAssignmentModalProps> = ({
  isOpen,
  onClose,
  volunteer,
  onAssignTask
}) => {
  const [taskDescription, setTaskDescription] = useState('');
  const [taskType, setTaskType] = useState('');
  const [priority, setPriority] = useState('medium');
  const [deadline, setDeadline] = useState('');

  const taskTypes = [
    'Vaccination Drive',
    'Feeding Duty',
    'Rescue Operation',
    'Adoption Event',
    'Medical Checkup',
    'Photography',
    'Social Media',
    'Fundraising',
    'Administrative',
    'Training Session'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullTask = `${taskType}: ${taskDescription}${deadline ? ` (Due: ${deadline})` : ''} [${priority.toUpperCase()}]`;
    onAssignTask(volunteer.id, fullTask);
    setTaskDescription('');
    setTaskType('');
    setPriority('medium');
    setDeadline('');
    onClose();
  };

  if (!volunteer) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Assign Task to ${volunteer.name}`} size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="bg-bone-50 dark:bg-slate-800">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{volunteer.name}</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">{volunteer.email}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {volunteer.skills.slice(0, 3).map((skill: string, index: number) => (
                  <Badge key={index} variant="info" size="sm">{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Task Type *
            </label>
            <select
              value={taskType}
              onChange={(e) => setTaskType(e.target.value)}
              className="w-full rounded-2xl border-2 border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-3 focus:border-teal-500 focus:ring-teal-500"
              required
            >
              <option value="">Select task type</option>
              {taskTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-2xl border-2 border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-3 focus:border-teal-500 focus:ring-teal-500"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
        </div>

        <Textarea
          label="Task Description *"
          placeholder="Describe the specific task, location, requirements, etc."
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          rows={4}
          required
        />

        <Input
          label="Deadline (Optional)"
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        <div className="flex space-x-4">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="flex-1"
            disabled={!taskType || !taskDescription}
          >
            Assign Task
          </Button>
        </div>
      </form>
    </Modal>
  );
};

interface VolunteerCardProps {
  volunteer: any;
  onAssignTask: (volunteer: any) => void;
  onRemoveTask: (volunteerId: string, taskIndex: number) => void;
}

const VolunteerCard: React.FC<VolunteerCardProps> = ({ volunteer, onAssignTask, onRemoveTask }) => {
  const getAvailabilityColor = (availability: string[]) => {
    if (availability.includes('Emergency calls')) return 'success';
    if (availability.length >= 3) return 'info';
    return 'neutral';
  };

  const getTaskPriority = (task: string) => {
    if (task.includes('[URGENT]')) return 'error';
    if (task.includes('[HIGH]')) return 'warning';
    if (task.includes('[MEDIUM]')) return 'info';
    return 'neutral';
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{volunteer.name}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">{volunteer.email}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">{volunteer.phone}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Joined {new Date(volunteer.created_at).toLocaleDateString()}
          </p>
        </div>
        <Badge variant={getAvailabilityColor(volunteer.availability)} size="sm">
          {volunteer.assigned_tasks.length === 0 ? 'Available' : `${volunteer.assigned_tasks.length} Tasks`}
        </Badge>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {volunteer.skills.map((skill: string, index: number) => (
              <Badge key={index} variant="info" size="sm">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Availability</h4>
          <div className="flex flex-wrap gap-2">
            {volunteer.availability.map((time: string, index: number) => (
              <Badge key={index} variant="neutral" size="sm">
                {time}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Current Tasks</h4>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAssignTask(volunteer)}
              icon={Plus}
            >
              Assign
            </Button>
          </div>
          {volunteer.assigned_tasks.length > 0 ? (
            <div className="space-y-2">
              {volunteer.assigned_tasks.map((task: string, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-bone-50 dark:bg-slate-800 rounded-xl">
                  <div className="flex-1">
                    <p className="text-sm text-slate-700 dark:text-slate-300">{task.split('[')[0].trim()}</p>
                    {task.includes('Due:') && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {task.match(/Due: ([^)]+)/)?.[1]}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={getTaskPriority(task)} size="sm">
                      {task.match(/\[([^\]]+)\]/)?.[1] || 'MEDIUM'}
                    </Badge>
                    <button
                      onClick={() => onRemoveTask(volunteer.id, index)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400 italic">No current assignments</p>
          )}
        </div>
      </div>
    </Card>
  );
};

export const VolunteerManagement: React.FC = () => {
  const { volunteers, loading, updateVolunteerTasks } = useVolunteers();
  const [selectedVolunteer, setSelectedVolunteer] = useState<any>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('');
  const [showBadges, setShowBadges] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const handleAssignTask = async (volunteerId: string, task: string) => {
    const volunteer = volunteers.find(v => v.id === volunteerId);
    if (volunteer) {
      const updatedTasks = [...volunteer.assigned_tasks, task];
      await updateVolunteerTasks(volunteerId, updatedTasks);
    }
  };

  const handleRemoveTask = async (volunteerId: string, taskIndex: number) => {
    const volunteer = volunteers.find(v => v.id === volunteerId);
    if (volunteer) {
      const updatedTasks = volunteer.assigned_tasks.filter((_: any, index: number) => index !== taskIndex);
      await updateVolunteerTasks(volunteerId, updatedTasks);
    }
  };

  const filteredVolunteers = volunteers.filter(volunteer => {
    const matchesSearch = volunteer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         volunteer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSkill = !skillFilter || volunteer.skills.includes(skillFilter);
    const matchesAvailability = !availabilityFilter || volunteer.availability.includes(availabilityFilter);
    
    return matchesSearch && matchesSkill && matchesAvailability;
  });

  const allSkills = [...new Set(volunteers.flatMap(v => v.skills))];
  const allAvailability = [...new Set(volunteers.flatMap(v => v.availability))];

  const stats = {
    total: volunteers.length,
    available: volunteers.filter(v => v.assigned_tasks.length === 0).length,
    busy: volunteers.filter(v => v.assigned_tasks.length > 0).length,
    totalTasks: volunteers.reduce((sum, v) => sum + v.assigned_tasks.length, 0)
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Volunteer Management</h1>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Manage volunteer assignments and track their availability
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-golden-yellow-100 dark:bg-golden-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-6 h-6 text-golden-yellow-600 dark:text-golden-yellow-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stats.total}</div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Total Volunteers</div>
        </Card>

        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-grass-green-100 dark:bg-grass-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-6 h-6 text-grass-green-600 dark:text-grass-green-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stats.available}</div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Available</div>
        </Card>

        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-paw-brown-100 dark:bg-paw-brown-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-6 h-6 text-paw-brown-600 dark:text-paw-brown-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stats.busy}</div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Assigned Tasks</div>
        </Card>

        <Card className="text-center p-6">
          <div className="w-12 h-12 bg-sky-blue-100 dark:bg-sky-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-sky-blue-600 dark:text-sky-blue-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stats.totalTasks}</div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Active Tasks</div>
        </Card>
      </div>
      
      {/* Gamification Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Paw Badges</h2>
            <Button variant="outline" size="sm" onClick={() => setShowBadges(!showBadges)}>
              {showBadges ? 'Hide' : 'Show'} All Badges
            </Button>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
            {[
              { name: 'First Rescue', icon: '🚑', earned: true, description: 'Completed first rescue mission' },
              { name: 'Feeding Hero', icon: '🥣', earned: true, description: 'Fed 50+ dogs' },
              { name: 'Vaccination Champion', icon: '💉', earned: false, description: 'Assisted in 25 vaccinations' },
              { name: 'Adoption Angel', icon: '👼', earned: true, description: 'Helped 5 successful adoptions' },
              { name: 'Night Guardian', icon: '🌙', earned: false, description: 'Completed 10 night shifts' },
              { name: 'Social Butterfly', icon: '📱', earned: true, description: 'Shared 100+ social posts' },
              { name: 'Paw Photographer', icon: '📸', earned: false, description: 'Captured 200+ dog photos' },
              { name: 'Community Builder', icon: '🏘️', earned: false, description: 'Recruited 10+ volunteers' }
            ].map((badge, index) => (
              <div
                key={index}
                className={`text-center p-3 rounded-2xl transition-all ${
                  badge.earned 
                    ? 'bg-golden-yellow-50 dark:bg-golden-yellow-900/20 border-2 border-golden-yellow-200 dark:border-golden-yellow-800' 
                    : 'bg-bone-100 dark:bg-slate-800 border-2 border-bone-200 dark:border-slate-700 opacity-50'
                }`}
                title={badge.description}
              >
                <div className={`text-2xl mb-1 ${badge.earned ? 'animate-bounce' : 'grayscale'}`}>
                  {badge.icon}
                </div>
                <p className={`text-xs font-medium ${
                  badge.earned 
                    ? 'text-golden-yellow-800 dark:text-golden-yellow-200' 
                    : 'text-slate-500 dark:text-slate-400'
                }`}>
                  {badge.name}
                </p>
              </div>
            ))}
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Leaderboard</h2>
            <Button variant="outline" size="sm" onClick={() => setShowLeaderboard(!showLeaderboard)}>
              {showLeaderboard ? 'Hide' : 'Show'} Full Board
            </Button>
          </div>
          
          <div className="space-y-3">
            {[
              { name: 'Sarah Johnson', points: 2450, rank: 1, badge: '👑' },
              { name: 'Mike Chen', points: 2180, rank: 2, badge: '🥈' },
              { name: 'Priya Sharma', points: 1950, rank: 3, badge: '🥉' },
              { name: 'Raj Patel', points: 1720, rank: 4, badge: '🐾' },
              { name: 'Lisa Wong', points: 1580, rank: 5, badge: '🐾' }
            ].map((volunteer, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-3 rounded-2xl transition-all ${
                  index < 3 
                    ? 'bg-gradient-to-r from-golden-yellow-50 to-paw-brown-50 dark:from-golden-yellow-900/20 dark:to-paw-brown-900/20 border border-golden-yellow-200 dark:border-golden-yellow-800' 
                    : 'bg-bone-50 dark:bg-slate-800'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{volunteer.badge}</div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{volunteer.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{volunteer.points} points</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-golden-yellow-600 dark:text-golden-yellow-400">#{volunteer.rank}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-64">
            <Input
              placeholder="Search volunteers by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={Filter}
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              className="rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
            >
              <option value="">All Skills</option>
              {allSkills.map((skill) => (
                <option key={skill} value={skill}>{skill}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
            >
              <option value="">All Availability</option>
              {allAvailability.map((availability) => (
                <option key={availability} value={availability}>{availability}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Volunteers Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Volunteers ({filteredVolunteers.length})
          </h2>
        </div>
        
        {filteredVolunteers.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredVolunteers.map((volunteer) => (
              <VolunteerCard
                key={volunteer.id}
                volunteer={volunteer}
                onAssignTask={(vol) => {
                  setSelectedVolunteer(vol);
                  setShowTaskModal(true);
                }}
                onRemoveTask={handleRemoveTask}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center p-12">
            <Users className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No volunteers found</h3>
            <p className="text-slate-600 dark:text-slate-300">
              {searchTerm || skillFilter || availabilityFilter
                ? 'Try adjusting your filters to see more volunteers.'
                : 'No volunteers have signed up yet.'}
            </p>
          </Card>
        )}
      </div>

      {/* Task Assignment Modal */}
      <TaskAssignmentModal
        isOpen={showTaskModal}
        onClose={() => {
          setShowTaskModal(false);
          setSelectedVolunteer(null);
        }}
        volunteer={selectedVolunteer}
        onAssignTask={handleAssignTask}
      />
    </div>
  );
};