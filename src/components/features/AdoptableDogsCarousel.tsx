import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MapPin, Calendar, Shield, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { LazyImage } from '../ui/LazyImage';
import { AdoptionApplicationForm } from './AdoptionApplicationForm';
import { SuccessAnimation } from '../ui/SuccessAnimation';

interface DogCardProps {
  id: string;
  name: string;
  image: string;
  age: string;
  gender: 'male' | 'female';
  vaccinated: boolean;
  sterilised: boolean;
  location: string;
  description: string;
  delay?: number;
}

const DogCard: React.FC<DogCardProps & { onAdopt: () => void }> = ({ 
  name, 
  image, 
  age, 
  gender, 
  vaccinated, 
  sterilised, 
  location, 
  description,
  onAdopt,
  delay = 0
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ 
      type: 'spring',
      stiffness: 300,
      damping: 30,
      delay 
    }}
  >
    <Card className="overflow-hidden group" hover withGlow>
      <div className="relative">
        <LazyImage 
          src={image}
          alt={name}
          className="w-full h-48 rounded-t-3xl"
          objectFit="cover"
        />
        
        <motion.div 
          className="absolute top-4 right-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 0.3, type: 'spring', stiffness: 400 }}
        >
          <Badge variant="info" size="sm">
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Adoptable
            </motion.span>
          </Badge>
        </motion.div>
        
        <div className="absolute bottom-4 left-4">
          <div className="flex space-x-2">
            {vaccinated && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: delay + 0.4, type: 'spring', stiffness: 300 }}
              >
                <Badge variant="success" size="sm">
                  <Shield className="w-3 h-3 mr-1" />
                  Vaccinated
                </Badge>
              </motion.div>
            )}
            {sterilised && (
              <motion.div
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: delay + 0.5, type: 'spring', stiffness: 300 }}
              >
                <Badge variant="info" size="sm">Sterilised</Badge>
              </motion.div>
            )}
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <motion.h3 
            className="text-xl font-semibold text-slate-900 dark:text-white"
            whileHover={{ scale: 1.05 }}
          >
            {name}
          </motion.h3>
          <span className="text-sm text-slate-500 dark:text-slate-400 capitalize">{gender}</span>
        </div>
        
        <motion.div 
          className="flex items-center text-slate-600 dark:text-slate-300 mb-2"
          whileHover={{ x: 5 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <Calendar className="w-4 h-4 mr-2" />
          <span className="text-sm">{age}</span>
        </motion.div>
        
        <motion.div 
          className="flex items-center text-slate-600 dark:text-slate-300 mb-4"
          whileHover={{ x: 5 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <MapPin className="w-4 h-4 mr-2" />
          <span className="text-sm">{location}</span>
        </motion.div>
        
        <p className="text-slate-600 dark:text-slate-300 text-sm mb-6">{description}</p>
        
        <Button 
          icon={Heart} 
          variant="secondary" 
          className="w-full group-hover:scale-105 transition-transform" 
          onClick={onAdopt}
          withPawRipple
        >
          <motion.span
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Apply to Adopt
          </motion.span>
        </Button>
      </div>
    </Card>
  </motion.div>
);

export const AdoptableDogsCarousel: React.FC = () => {
  const [selectedDog, setSelectedDog] = useState<DogCardProps | null>(null);
  const [showAdoptionForm, setShowAdoptionForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filters, setFilters] = useState({
    age: 'all',
    gender: 'all',
    vaccinated: 'all',
    sterilised: 'all',
    location: 'all'
  });

  const handleAdoptClick = (dog: DogCardProps) => {
    setSelectedDog(dog);
    setShowAdoptionForm(true);
  };

  const handleAdoptionSuccess = () => {
    setShowAdoptionForm(false);
    setShowSuccess(true);
  };

  const adoptableDogs: DogCardProps[] = [
    {
      id: 'dog_001',
      name: 'Buddy',
      image: 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=400',
      age: '~2 years',
      gender: 'male',
      vaccinated: true,
      sterilised: true,
      location: 'Banjara Hills, Hyderabad',
      description: 'Friendly and playful. Great with kids and loves belly rubs!'
    },
    {
      id: 'dog_002',
      name: 'Luna',
      image: 'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg?auto=compress&cs=tinysrgb&w=400',
      age: '~1 year',
      gender: 'female',
      vaccinated: true,
      sterilised: true,
      location: 'Jubilee Hills, Hyderabad',
      description: 'Sweet and gentle. Perfect lap dog who loves afternoon naps.'
    },
    {
      id: 'dog_003',
      name: 'Max',
      image: 'https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg?auto=compress&cs=tinysrgb&w=400',
      age: '~3 years',
      gender: 'male',
      vaccinated: true,
      sterilised: false,
      location: 'Madhapur, Hyderabad',
      description: 'Energetic and loyal. Loves long walks and playing fetch.'
    },
    {
      id: 'dog_004',
      name: 'Bella',
      image: 'https://images.pexels.com/photos/2364296/pexels-photo-2364296.jpeg?auto=compress&cs=tinysrgb&w=400',
      age: '~4 years',
      gender: 'female',
      vaccinated: true,
      sterilised: true,
      location: 'Gachibowli, Hyderabad',
      description: 'Calm and protective. Great guard dog with a gentle heart.'
    },
    {
      id: 'dog_005',
      name: 'Charlie',
      image: 'https://images.pexels.com/photos/2023384/pexels-photo-2023384.jpeg?auto=compress&cs=tinysrgb&w=400',
      age: '~1.5 years',
      gender: 'male',
      vaccinated: true,
      sterilised: true,
      location: 'Kondapur, Hyderabad',
      description: 'Playful puppy energy with a loving heart. Needs an active family.'
    },
    {
      id: 'dog_006',
      name: 'Daisy',
      image: 'https://images.pexels.com/photos/1458925/pexels-photo-1458925.jpeg?auto=compress&cs=tinysrgb&w=400',
      age: '~2.5 years',
      gender: 'female',
      vaccinated: true,
      sterilised: true,
      location: 'Hitech City, Hyderabad',
      description: 'Gentle soul who loves cuddles and quiet moments.'
    }
  ];

  // Filter dogs based on selected filters
  const filteredDogs = adoptableDogs.filter(dog => {
    if (filters.age !== 'all') {
      const dogAge = parseInt(dog.age.replace(/[^\d]/g, ''));
      if (filters.age === 'young' && dogAge > 2) return false;
      if (filters.age === 'adult' && (dogAge <= 2 || dogAge > 5)) return false;
      if (filters.age === 'senior' && dogAge <= 5) return false;
    }
    if (filters.gender !== 'all' && dog.gender !== filters.gender) return false;
    if (filters.vaccinated !== 'all') {
      if (filters.vaccinated === 'yes' && !dog.vaccinated) return false;
      if (filters.vaccinated === 'no' && dog.vaccinated) return false;
    }
    if (filters.sterilised !== 'all') {
      if (filters.sterilised === 'yes' && !dog.sterilised) return false;
      if (filters.sterilised === 'no' && dog.sterilised) return false;
    }
    if (filters.location !== 'all' && !dog.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    
    return true;
  });
  
  const visibleDogs = filteredDogs.slice(currentIndex, currentIndex + 4);
  const canGoNext = currentIndex + 4 < adoptableDogs.length;
  const canGoPrev = currentIndex > 0;

  const nextSlide = () => {
    if (canGoNext) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (canGoPrev) {
      setCurrentIndex(prev => prev - 1);
    }
  };
  
  const resetFilters = () => {
    setFilters({
      age: 'all',
      gender: 'all',
      vaccinated: 'all',
      sterilised: 'all',
      location: 'all'
    });
    setCurrentIndex(0);
  };

  return (
    <section id="adopt-section" className="py-16 bg-bone-50 dark:bg-slate-800 relative z-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold font-display text-slate-900 dark:text-white mb-4"
            whileHover={{ scale: 1.02 }}
          >
            Bring home a wagging tail{' '}
            <motion.span
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            >
              🐕
            </motion.span>
          </motion.h2>
          <motion.p 
            className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            These amazing dogs are ready for their forever families
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 300 }}
          >
            <Button variant="outline" size="lg" withPawRipple>
              View All Available Dogs
            </Button>
          </motion.div>
        </motion.div>
        
        {/* Filters */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <h3 className="font-semibold text-slate-900 dark:text-white">Find Your Perfect Match</h3>
              <div className="flex-1"></div>
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                Clear Filters
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Age</label>
                <select
                  value={filters.age}
                  onChange={(e) => setFilters({ ...filters, age: e.target.value })}
                  className="w-full rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                >
                  <option value="all">All Ages</option>
                  <option value="young">Young (0-2 years)</option>
                  <option value="adult">Adult (3-5 years)</option>
                  <option value="senior">Senior (5+ years)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Gender</label>
                <select
                  value={filters.gender}
                  onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
                  className="w-full rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                >
                  <option value="all">All</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Vaccinated</label>
                <select
                  value={filters.vaccinated}
                  onChange={(e) => setFilters({ ...filters, vaccinated: e.target.value })}
                  className="w-full rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                >
                  <option value="all">All</option>
                  <option value="yes">Vaccinated</option>
                  <option value="no">Not Vaccinated</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Sterilised</label>
                <select
                  value={filters.sterilised}
                  onChange={(e) => setFilters({ ...filters, sterilised: e.target.value })}
                  className="w-full rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                >
                  <option value="all">All</option>
                  <option value="yes">Sterilised</option>
                  <option value="no">Not Sterilised</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Location</label>
                <select
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="w-full rounded-xl border-bone-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                >
                  <option value="all">All Locations</option>
                  <option value="banjara">Banjara Hills</option>
                  <option value="jubilee">Jubilee Hills</option>
                  <option value="madhapur">Madhapur</option>
                  <option value="gachibowli">Gachibowli</option>
                  <option value="kondapur">Kondapur</option>
                  <option value="hitech">Hitech City</option>
                </select>
              </div>
            </div>
            
            {filteredDogs.length !== adoptableDogs.length && (
              <div className="mt-4 text-center">
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  Showing {filteredDogs.length} of {adoptableDogs.length} dogs
                </p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Carousel Controls */}
        <div className="flex justify-between items-center mb-8">
          <motion.button
            onClick={prevSlide}
            disabled={!canGoPrev}
            className={`p-3 rounded-full transition-all ${
              canGoPrev 
                ? 'bg-golden-yellow-100 dark:bg-golden-yellow-900 text-golden-yellow-600 dark:text-golden-yellow-400 hover:bg-golden-yellow-200 dark:hover:bg-golden-yellow-800' 
                : 'bg-bone-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
            }`}
            whileHover={canGoPrev ? { scale: 1.1 } : {}}
            whileTap={canGoPrev ? { scale: 0.9 } : {}}
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>

          <div className="flex space-x-2">
            {Array.from({ length: Math.ceil(filteredDogs.length / 4) }).map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index * 4)}
                className={`w-3 h-3 rounded-full transition-all ${
                  Math.floor(currentIndex / 4) === index
                    ? 'bg-golden-yellow-500 dark:bg-golden-yellow-400'
                    : 'bg-bone-300 dark:bg-slate-600'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
              />
            ))}
          </div>

          <motion.button
            onClick={nextSlide}
            disabled={!canGoNext}
            className={`p-3 rounded-full transition-all ${
              canGoNext 
                ? 'bg-golden-yellow-100 dark:bg-golden-yellow-900 text-golden-yellow-600 dark:text-golden-yellow-400 hover:bg-golden-yellow-200 dark:hover:bg-golden-yellow-800' 
                : 'bg-bone-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
            }`}
            whileHover={canGoNext ? { scale: 1.1 } : {}}
            whileTap={canGoNext ? { scale: 0.9 } : {}}
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Dogs Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentIndex}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {visibleDogs.map((dog, index) => (
              <DogCard 
                key={dog.id} 
                {...dog} 
                delay={index * 0.1}
                onAdopt={() => handleAdoptClick(dog)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
        
        {filteredDogs.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="text-6xl mb-4">🐕</div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">No dogs match your filters</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-4">Try adjusting your search criteria to see more adorable pups!</p>
            <Button onClick={resetFilters} withPawRipple>
              Clear All Filters
            </Button>
          </motion.div>
        )}
      </div>

      {/* Adoption Form Modal */}
      {selectedDog && (
        <AdoptionApplicationForm
          isOpen={showAdoptionForm}
          onClose={() => {
            setShowAdoptionForm(false);
            setSelectedDog(null);
          }}
          onSuccess={handleAdoptionSuccess}
          dog={{
            id: selectedDog.id,
            name: selectedDog.name,
            collar_code: `STRAY-${selectedDog.id.split('_')[1]}`,
            photo_urls: [selectedDog.image],
            approx_age: selectedDog.age,
            gender: selectedDog.gender,
            breed: 'Mixed Breed',
            vaccinated: selectedDog.vaccinated,
            vaccination_records: [],
            sterilised: selectedDog.sterilised,
            sterilisation_date: null,
            medical_notes: [],
            adoptable: true,
            status: 'active',
            last_checkup: new Date().toISOString(),
            ngo_center_id: 'main',
            created_at: new Date().toISOString(),
            geo: { lat: 17.3850, lng: 78.4867 }
          }}
        />
      )}

      {/* Success Animation */}
      <SuccessAnimation
        isVisible={showSuccess}
        type="adoption"
        onComplete={() => setShowSuccess(false)}
      />
    </section>
  );
};