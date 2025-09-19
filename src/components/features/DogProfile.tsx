import React, { useState } from 'react';
import { Calendar, MapPin, Shield, Heart, AlertTriangle, Phone, Camera, Gift } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { Dog } from '../../lib/types';
import { IncidentReportForm } from './IncidentReportForm';
import { AdoptionApplicationForm } from './AdoptionApplicationForm';
import { DonationForm } from './DonationForm';

interface DogProfileProps {
  dog: Dog;
  onUpdate?: () => void;
}

export const DogProfile: React.FC<DogProfileProps> = ({ dog, onUpdate }) => {
  const [showIncidentForm, setShowIncidentForm] = useState(false);
  const [showAdoptionForm, setShowAdoptionForm] = useState(false);
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [showFullImage, setShowFullImage] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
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

  const getNextVaccinationDue = () => {
    if (!dog.vaccination_records || dog.vaccination_records.length === 0) {
      return null;
    }

    const nextDue = dog.vaccination_records
      .map(record => new Date(record.next_due))
      .sort((a, b) => a.getTime() - b.getTime())[0];

    return nextDue;
  };

  const nextVaccination = getNextVaccinationDue();
  const isVaccinationOverdue = nextVaccination && nextVaccination < new Date();

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header Card */}
      <Card className="overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Dog Photo */}
          <div className="md:col-span-1">
            <div className="relative">
              <img
                src={dog.photo_urls?.[0] || 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg'}
                alt={dog.name || 'Unnamed dog'}
                className="w-full h-64 md:h-80 object-cover rounded-2xl cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setShowFullImage(true)}
              />
              <div className="absolute top-4 right-4 space-y-2">
                <Badge variant={getStatusColor(dog.status)} size="sm">
                  {dog.status.toUpperCase()}
                </Badge>
                {dog.adoptable && (
                  <Badge variant="info" size="sm">
                    ADOPTABLE
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Dog Info */}
          <div className="md:col-span-2 space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                {dog.name || 'Unnamed Pup'}
              </h1>
              <p className="text-xl text-slate-600">
                {dog.approx_age || 'Unknown age'} • {dog.gender} • {dog.breed || 'Mixed breed'}
              </p>
              <p className="text-lg text-slate-500 font-mono mt-2">
                Collar: {dog.collar_code}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                  dog.vaccinated ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <Shield className={`w-6 h-6 ${dog.vaccinated ? 'text-green-600' : 'text-red-600'}`} />
                </div>
                <p className="text-sm font-medium text-slate-700">
                  {dog.vaccinated ? 'Vaccinated' : 'Not Vaccinated'}
                </p>
              </div>

              <div className="text-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                  dog.sterilised ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <div className={`w-6 h-6 rounded-full ${dog.sterilised ? 'bg-blue-600' : 'bg-gray-400'}`} />
                </div>
                <p className="text-sm font-medium text-slate-700">
                  {dog.sterilised ? 'Sterilised' : 'Not Sterilised'}
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-sm font-medium text-slate-700">
                  Last Checkup
                </p>
                <p className="text-xs text-slate-500">
                  {formatDate(dog.last_checkup)}
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <MapPin className="w-6 h-6 text-teal-600" />
                </div>
                <p className="text-sm font-medium text-slate-700">
                  Location
                </p>
                <p className="text-xs text-slate-500">
                  {dog.geo?.lat ? `${dog.geo.lat.toFixed(4)}, ${dog.geo.lng.toFixed(4)}` : 'Unknown'}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Button
                icon={AlertTriangle}
                variant="secondary"
                onClick={() => setShowIncidentForm(true)}
              >
                Report Incident
              </Button>
              
              {dog.adoptable && (
                <Button
                  icon={Heart}
                  onClick={() => setShowAdoptionForm(true)}
                >
                  Apply to Adopt
                </Button>
              )}

              <Button
                icon={Phone}
                variant="outline"
                onClick={() => window.open('tel:+91-XXXX-XXXXXX')}
              >
                Emergency Call
              </Button>
              
              <Button
                icon={Gift}
                variant="primary"
                onClick={() => setShowDonationForm(true)}
              >
                Sponsor {dog.name || 'This Pup'}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Vaccination Status */}
      {isVaccinationOverdue && (
        <Card className="bg-red-50 border-red-200">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="font-semibold text-red-800">Vaccination Overdue</h3>
              <p className="text-red-700 text-sm">
                Next vaccination was due on {formatDate(nextVaccination!.toISOString())}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Vaccination History */}
      <Card>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Vaccination History</h2>
        
        {/* Vaccination Timeline - Paw Step Progress */}
        {dog.vaccination_records && dog.vaccination_records.length > 0 && (
          <div className="mb-6">
            <h3 className="font-medium text-slate-700 mb-3">Vaccination Timeline</h3>
            <div className="flex items-center space-x-2 overflow-x-auto pb-2">
              {dog.vaccination_records.map((record, index) => (
                <div key={index} className="flex items-center flex-shrink-0">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-grass-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      🐾
                    </div>
                    <div className="text-xs text-center mt-1 max-w-20">
                      <div className="font-medium">{record.vaccine}</div>
                      <div className="text-slate-500">{formatDate(record.date)}</div>
                    </div>
                  </div>
                  {index < dog.vaccination_records.length - 1 && (
                    <div className="w-8 h-0.5 bg-grass-green-300 mx-2"></div>
                  )}
                </div>
              ))}
              {/* Next vaccination reminder */}
              {nextVaccination && (
                <>
                  <div className="w-8 h-0.5 bg-yellow-300 mx-2"></div>
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white text-sm font-bold animate-pulse">
                      ⏰
                    </div>
                    <div className="text-xs text-center mt-1 max-w-20">
                      <div className="font-medium">Next Due</div>
                      <div className="text-slate-500">{formatDate(nextVaccination.toISOString())}</div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
        
        {dog.vaccination_records && dog.vaccination_records.length > 0 ? (
          <div className="space-y-3">
            {dog.vaccination_records.map((record, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-bone-50 rounded-2xl">
                <div>
                  <h3 className="font-medium text-slate-900">{record.vaccine}</h3>
                  <p className="text-sm text-slate-600">
                    Given on {formatDate(record.date)}
                  </p>
                  {record.notes && (
                    <p className="text-sm text-slate-500 mt-1">{record.notes}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-700">Next Due</p>
                  <p className="text-sm text-slate-600">{formatDate(record.next_due)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-600">No vaccination records available</p>
        )}
      </Card>

      {/* Medical Notes */}
      {dog.medical_notes && dog.medical_notes.length > 0 && (
        <Card>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Medical Notes</h2>
          <div className="space-y-2">
            {dog.medical_notes.map((note, index) => (
              <div key={index} className="p-3 bg-bone-50 rounded-xl">
                <p className="text-slate-700 text-sm">{note}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Safety Information */}
      <Card className="bg-yellow-50 border-yellow-200">
        <h2 className="text-xl font-semibold text-yellow-800 mb-4">Safety Information</h2>
        <div className="space-y-3 text-yellow-700">
          <p className="flex items-start">
            <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0" />
            Only approach if the dog appears friendly and calm
          </p>
          <p className="flex items-start">
            <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0" />
            If bitten, wash wound immediately and seek medical attention
          </p>
          <p className="flex items-start">
            <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0" />
            Emergency helpline: <strong>+91-XXXX-XXXXXX</strong>
          </p>
        </div>
      </Card>

      {/* Modals */}
      <IncidentReportForm
        isOpen={showIncidentForm}
        onClose={() => setShowIncidentForm(false)}
        dogId={dog.id}
      />

      {dog.adoptable && (
        <AdoptionApplicationForm
          isOpen={showAdoptionForm}
          onClose={() => setShowAdoptionForm(false)}
          dog={dog}
        />
      )}
      
      {/* Donation Form Modal */}
      <DonationForm
        isOpen={showDonationForm}
        onClose={() => setShowDonationForm(false)}
        dogId={dog.id}
        campaign={`sponsor-${dog.collar_code}`}
        suggestedAmount={500}
      />

      {/* Full Image Modal */}
      <Modal
        isOpen={showFullImage}
        onClose={() => setShowFullImage(false)}
        title={dog.name || 'Dog Photo'}
        size="lg"
      >
        <img
          src={dog.photo_urls?.[0] || 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg'}
          alt={dog.name || 'Dog photo'}
          className="w-full h-auto rounded-2xl"
        />
      </Modal>
    </div>
  );
};