import React, { useState, useEffect } from 'react';
import { Dog, Save, Upload, MapPin } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Card } from '../ui/Card';
import { dogsApi } from '../../lib/api/dogs';
import { generateCollarCode } from '../../lib/utils/qr-generator';

interface DogFormProps {
  isOpen: boolean;
  onClose: () => void;
  dog?: any;
  onSuccess: () => void;
}

export const DogForm: React.FC<DogFormProps> = ({
  isOpen,
  onClose,
  dog,
  onSuccess
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    collar_code: '',
    name: '',
    photo_urls: [''],
    approx_age: '',
    gender: 'unknown' as 'male' | 'female' | 'unknown',
    breed: '',
    vaccinated: false,
    sterilised: false,
    sterilisation_date: '',
    medical_notes: [''],
    adoptable: false,
    status: 'active' as 'active' | 'missing' | 'deceased' | 'adopted',
    ngo_center_id: 'main',
    geo: { lat: 17.3850, lng: 78.4867 }
  });

  useEffect(() => {
    if (dog) {
      setFormData({
        collar_code: dog.collar_code || '',
        name: dog.name || '',
        photo_urls: dog.photo_urls || [''],
        approx_age: dog.approx_age || '',
        gender: dog.gender || 'unknown',
        breed: dog.breed || '',
        vaccinated: dog.vaccinated || false,
        sterilised: dog.sterilised || false,
        sterilisation_date: dog.sterilisation_date ? dog.sterilisation_date.split('T')[0] : '',
        medical_notes: dog.medical_notes || [''],
        adoptable: dog.adoptable || false,
        status: dog.status || 'active',
        ngo_center_id: dog.ngo_center_id || 'main',
        geo: dog.geo || { lat: 17.3850, lng: 78.4867 }
      });
    } else {
      // Generate new collar code for new dogs
      setFormData(prev => ({
        ...prev,
        collar_code: generateCollarCode()
      }));
    }
  }, [dog, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const dogData = {
        ...formData,
        photo_urls: formData.photo_urls.filter(url => url.trim() !== ''),
        medical_notes: formData.medical_notes.filter(note => note.trim() !== ''),
        sterilisation_date: formData.sterilised && formData.sterilisation_date 
          ? new Date(formData.sterilisation_date).toISOString()
          : null,
        last_checkup: new Date().toISOString(),
        created_at: dog ? dog.created_at : new Date().toISOString()
      };

      if (dog) {
        await dogsApi.updateDog(dog.id, dogData);
      } else {
        await dogsApi.createDog(dogData);
      }

      onSuccess();
    } catch (error) {
      console.error('Failed to save dog:', error);
      alert('Failed to save dog. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      collar_code: '',
      name: '',
      photo_urls: [''],
      approx_age: '',
      gender: 'unknown',
      breed: '',
      vaccinated: false,
      sterilised: false,
      sterilisation_date: '',
      medical_notes: [''],
      adoptable: false,
      status: 'active',
      ngo_center_id: 'main',
      geo: { lat: 17.3850, lng: 78.4867 }
    });
    onClose();
  };

  const addPhotoUrl = () => {
    setFormData(prev => ({
      ...prev,
      photo_urls: [...prev.photo_urls, '']
    }));
  };

  const updatePhotoUrl = (index: number, url: string) => {
    setFormData(prev => ({
      ...prev,
      photo_urls: prev.photo_urls.map((u, i) => i === index ? url : u)
    }));
  };

  const removePhotoUrl = (index: number) => {
    setFormData(prev => ({
      ...prev,
      photo_urls: prev.photo_urls.filter((_, i) => i !== index)
    }));
  };

  const addMedicalNote = () => {
    setFormData(prev => ({
      ...prev,
      medical_notes: [...prev.medical_notes, '']
    }));
  };

  const updateMedicalNote = (index: number, note: string) => {
    setFormData(prev => ({
      ...prev,
      medical_notes: prev.medical_notes.map((n, i) => i === index ? note : n)
    }));
  };

  const removeMedicalNote = (index: number) => {
    setFormData(prev => ({
      ...prev,
      medical_notes: prev.medical_notes.filter((_, i) => i !== index)
    }));
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={handleClose} 
      title={dog ? `Edit ${dog.name || 'Dog'}` : 'Add New Dog'} 
      size="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Basic Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Collar Code *"
              placeholder="STRAY-XXXX"
              value={formData.collar_code}
              onChange={(e) => setFormData({ ...formData, collar_code: e.target.value.toUpperCase() })}
              required
              helperText="Unique identifier for the dog"
            />
            
            <Input
              label="Name"
              placeholder="Dog's name (if known)"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <Input
              label="Approximate Age"
              placeholder="e.g., ~2 years, 6 months"
              value={formData.approx_age}
              onChange={(e) => setFormData({ ...formData, approx_age: e.target.value })}
            />
            
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Gender
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                className="w-full rounded-2xl border-2 border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-3 focus:border-teal-500 focus:ring-teal-500"
              >
                <option value="unknown">Unknown</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            
            <Input
              label="Breed"
              placeholder="e.g., Mixed Breed, Indie"
              value={formData.breed}
              onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full rounded-2xl border-2 border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-3 focus:border-teal-500 focus:ring-teal-500"
              >
                <option value="active">Active</option>
                <option value="missing">Missing</option>
                <option value="adopted">Adopted</option>
                <option value="deceased">Deceased</option>
              </select>
            </div>
            
            <Input
              label="NGO Center ID"
              placeholder="Center identifier"
              value={formData.ngo_center_id}
              onChange={(e) => setFormData({ ...formData, ngo_center_id: e.target.value })}
            />
          </div>
        </Card>

        {/* Health Information */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Health Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="vaccinated"
                  checked={formData.vaccinated}
                  onChange={(e) => setFormData({ ...formData, vaccinated: e.target.checked })}
                  className="rounded border-bone-300 text-teal-600 focus:ring-teal-500"
                />
                <label htmlFor="vaccinated" className="ml-2 text-sm text-slate-700 dark:text-slate-300">
                  Vaccinated
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="sterilised"
                  checked={formData.sterilised}
                  onChange={(e) => setFormData({ ...formData, sterilised: e.target.checked })}
                  className="rounded border-bone-300 text-teal-600 focus:ring-teal-500"
                />
                <label htmlFor="sterilised" className="ml-2 text-sm text-slate-700 dark:text-slate-300">
                  Sterilised
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="adoptable"
                  checked={formData.adoptable}
                  onChange={(e) => setFormData({ ...formData, adoptable: e.target.checked })}
                  className="rounded border-bone-300 text-teal-600 focus:ring-teal-500"
                />
                <label htmlFor="adoptable" className="ml-2 text-sm text-slate-700 dark:text-slate-300">
                  Available for adoption
                </label>
              </div>
            </div>
            
            {formData.sterilised && (
              <Input
                label="Sterilisation Date"
                type="date"
                value={formData.sterilisation_date}
                onChange={(e) => setFormData({ ...formData, sterilisation_date: e.target.value })}
              />
            )}
          </div>
        </Card>

        {/* Photo URLs */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Photos</h3>
          
          <div className="space-y-3">
            {formData.photo_urls.map((url, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Input
                  placeholder="Photo URL (e.g., https://images.pexels.com/...)"
                  value={url}
                  onChange={(e) => updatePhotoUrl(index, e.target.value)}
                  className="flex-1"
                />
                {formData.photo_urls.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removePhotoUrl(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addPhotoUrl}
              icon={Upload}
            >
              Add Photo URL
            </Button>
          </div>
        </Card>

        {/* Medical Notes */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Medical Notes</h3>
          
          <div className="space-y-3">
            {formData.medical_notes.map((note, index) => (
              <div key={index} className="flex items-start space-x-2">
                <Textarea
                  placeholder="Medical note or observation..."
                  value={note}
                  onChange={(e) => updateMedicalNote(index, e.target.value)}
                  rows={2}
                  className="flex-1"
                />
                {formData.medical_notes.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeMedicalNote(index)}
                    className="mt-2"
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addMedicalNote}
            >
              Add Medical Note
            </Button>
          </div>
        </Card>

        {/* Location */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Location</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Latitude"
              type="number"
              step="any"
              placeholder="17.3850"
              value={formData.geo.lat}
              onChange={(e) => setFormData({ 
                ...formData, 
                geo: { ...formData.geo, lat: parseFloat(e.target.value) || 0 }
              })}
            />
            
            <Input
              label="Longitude"
              type="number"
              step="any"
              placeholder="78.4867"
              value={formData.geo.lng}
              onChange={(e) => setFormData({ 
                ...formData, 
                geo: { ...formData.geo, lng: parseFloat(e.target.value) || 0 }
              })}
            />
          </div>
          
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            icon={MapPin}
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition((position) => {
                  setFormData({
                    ...formData,
                    geo: {
                      lat: position.coords.latitude,
                      lng: position.coords.longitude
                    }
                  });
                });
              }
            }}
          >
            Use Current Location
          </Button>
        </Card>

        {/* Submit Buttons */}
        <div className="flex space-x-4">
          <Button
            type="button"
            variant="ghost"
            onClick={handleClose}
            className="flex-1"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            icon={Save}
            className="flex-1"
            loading={loading}
            disabled={!formData.collar_code}
          >
            {dog ? 'Update Dog' : 'Create Dog'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};