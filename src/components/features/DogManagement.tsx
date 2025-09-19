import React, { useState } from 'react';
import { Plus, QrCode, Edit, Trash2, Download, Printer as Print, Search, Filter } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { useDogs } from '../../hooks/useDogs';
import { DogForm } from './DogForm';
import { QRCodeGenerator } from './QRCodeGenerator';

interface DogManagementProps {
  onGenerateQR?: (dogId: string) => void;
}

export const DogManagement: React.FC<DogManagementProps> = ({ onGenerateQR }) => {
  const { dogs, loading, refetch } = useDogs();
  const [showDogForm, setShowDogForm] = useState(false);
  const [showQRGenerator, setShowQRGenerator] = useState(false);
  const [selectedDog, setSelectedDog] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDogs, setSelectedDogs] = useState<string[]>([]);

  const filteredDogs = dogs.filter(dog => {
    const matchesSearch = dog.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dog.collar_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dog.breed?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || dog.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleEditDog = (dog: any) => {
    setSelectedDog(dog);
    setShowDogForm(true);
  };

  const handleGenerateQR = (dog: any) => {
    setSelectedDog(dog);
    setShowQRGenerator(true);
  };

  const handleBulkQRGeneration = () => {
    if (selectedDogs.length > 0) {
      setShowQRGenerator(true);
    }
  };

  const toggleDogSelection = (dogId: string) => {
    setSelectedDogs(prev => 
      prev.includes(dogId) 
        ? prev.filter(id => id !== dogId)
        : [...prev, dogId]
    );
  };

  const selectAllDogs = () => {
    if (selectedDogs.length === filteredDogs.length) {
      setSelectedDogs([]);
    } else {
      setSelectedDogs(filteredDogs.map(dog => dog.id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'missing': return 'warning';
      case 'adopted': return 'info';
      case 'deceased': return 'error';
      default: return 'neutral';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dog Management</h1>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            Manage dog records and generate QR codes for tracking
          </p>
        </div>
        <Button onClick={() => setShowDogForm(true)} icon={Plus}>
          Add New Dog
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center p-6">
          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
            {dogs.length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Total Dogs</div>
        </Card>
        <Card className="text-center p-6">
          <div className="text-2xl font-bold text-green-600 mb-1">
            {dogs.filter(d => d.status === 'active').length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Active</div>
        </Card>
        <Card className="text-center p-6">
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {dogs.filter(d => d.adoptable).length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Adoptable</div>
        </Card>
        <Card className="text-center p-6">
          <div className="text-2xl font-bold text-purple-600 mb-1">
            {dogs.filter(d => d.vaccinated).length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Vaccinated</div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex-1 min-w-64">
            <Input
              placeholder="Search by name, collar code, or breed..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={Search}
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="missing">Missing</option>
            <option value="adopted">Adopted</option>
            <option value="deceased">Deceased</option>
          </select>
        </div>

        {/* Bulk Actions */}
        {selectedDogs.length > 0 && (
          <div className="flex items-center justify-between p-4 bg-teal-50 dark:bg-teal-900/20 rounded-2xl">
            <span className="text-teal-700 dark:text-teal-300 font-medium">
              {selectedDogs.length} dog{selectedDogs.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleBulkQRGeneration}
                icon={QrCode}
              >
                Generate QR Codes
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedDogs([])}
              >
                Clear Selection
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Dogs Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bone-50 dark:bg-slate-800">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedDogs.length === filteredDogs.length && filteredDogs.length > 0}
                    onChange={selectAllDogs}
                    className="rounded border-bone-300 text-teal-600 focus:ring-teal-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Dog Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Collar Code
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Health
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-900 divide-y divide-bone-200 dark:divide-slate-700">
              {filteredDogs.map((dog) => (
                <tr key={dog.id} className="hover:bg-bone-50 dark:hover:bg-slate-800">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedDogs.includes(dog.id)}
                      onChange={() => toggleDogSelection(dog.id)}
                      className="rounded border-bone-300 text-teal-600 focus:ring-teal-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={dog.photo_urls?.[0] || 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg'}
                        alt={dog.name || 'Dog'}
                        className="w-10 h-10 rounded-full object-cover mr-4"
                      />
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-white">
                          {dog.name || 'Unnamed'}
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">
                          {dog.approx_age} • {dog.gender} • {dog.breed || 'Mixed'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-mono text-slate-900 dark:text-white">
                      {dog.collar_code}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={getStatusColor(dog.status)} size="sm">
                      {dog.status.toUpperCase()}
                    </Badge>
                    {dog.adoptable && (
                      <Badge variant="info" size="sm" className="ml-2">
                        ADOPTABLE
                      </Badge>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      {dog.vaccinated && (
                        <Badge variant="success" size="sm">Vaccinated</Badge>
                      )}
                      {dog.sterilised && (
                        <Badge variant="info" size="sm">Sterilised</Badge>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleGenerateQR(dog)}
                        icon={QrCode}
                      >
                        QR Code
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditDog(dog)}
                        icon={Edit}
                      >
                        Edit
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredDogs.length === 0 && (
          <div className="text-center py-12">
            <div className="text-slate-400 dark:text-slate-500 mb-4">
              <Search className="w-12 h-12 mx-auto mb-4" />
              <p>No dogs found matching your criteria</p>
            </div>
          </div>
        )}
      </Card>

      {/* Dog Form Modal */}
      <DogForm
        isOpen={showDogForm}
        onClose={() => {
          setShowDogForm(false);
          setSelectedDog(null);
        }}
        dog={selectedDog}
        onSuccess={() => {
          refetch();
          setShowDogForm(false);
          setSelectedDog(null);
        }}
      />

      {/* QR Code Generator Modal */}
      <QRCodeGenerator
        isOpen={showQRGenerator}
        onClose={() => {
          setShowQRGenerator(false);
          setSelectedDog(null);
        }}
        dog={selectedDog}
        selectedDogs={selectedDogs.length > 0 ? dogs.filter(d => selectedDogs.includes(d.id)) : undefined}
      />
    </div>
  );
};