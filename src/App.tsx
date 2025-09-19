<<<<<<< HEAD
import React, { useState } from 'react';
import { Routes, Route, useParams, useNavigate, BrowserRouter } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from './hooks/useAuth';
import { AuthForm } from './components/auth/AuthForm';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { SupabaseStatus } from './components/common/SupabaseStatus';
import { CursorTrail } from './components/ui/CursorTrail';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/features/HeroSection';
import { QuickActions } from './components/features/QuickActions';
import { AdoptableDogsCarousel } from './components/features/AdoptableDogsCarousel';
import { HeatmapPreview } from './components/features/HeatmapPreview';
import { DonationCampaigns } from './components/features/DonationCampaigns';
import { QRScanner } from './components/features/QRScanner';
import { IncidentReportForm } from './components/features/IncidentReportForm';
import { DogProfile } from './components/features/DogProfile';
import { DonationForm } from './components/features/DonationForm';
import { VolunteerSignupForm } from './components/features/VolunteerSignupForm';
import { InteractiveHeatmap } from './components/features/InteractiveHeatmap';
import { AdminDashboard } from './components/features/AdminDashboard';
import { SuccessAnimation } from './components/ui/SuccessAnimation';
import { useDog } from './hooks/useDogs';

const DogProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { dog, loading, error } = useDog(id || null);

  if (loading) {
    return (
      <motion.div 
        className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <LoadingSpinner size="lg" type="pawWalk" />
      </motion.div>
    );
  }

  if (error || !dog) {
    return (
      <motion.div 
        className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="text-center">
          <motion.div
            className="text-6xl mb-4"
            animate={{ 
              rotate: [0, -10, 10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          >
            🐕
          </motion.div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Dog Not Found</h1>
          <p className="text-slate-600 dark:text-slate-300">The dog you're looking for doesn't exist or has been removed.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-white dark:bg-slate-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Header onMenuToggle={() => {}} isMenuOpen={false} />
      <DogProfile dog={dog} />
      <Footer />
    </motion.div>
  );
};

const HomePage: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isQRScannerOpen, setIsQRScannerOpen] = useState(false);
  const [isIncidentFormOpen, setIsIncidentFormOpen] = useState(false);
  const [isDonationFormOpen, setIsDonationFormOpen] = useState(false);
  const [isVolunteerFormOpen, setIsVolunteerFormOpen] = useState(false);
  const [isHeatmapOpen, setIsHeatmapOpen] = useState(false);
  const [donationCampaign, setDonationCampaign] = useState('general');
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const [successType, setSuccessType] = useState<'adoption' | 'incident' | 'donation' | 'volunteer'>('adoption');

  // Event listeners for header navigation
  React.useEffect(() => {
    const handleOpenQRScanner = () => setIsQRScannerOpen(true);
    const handleOpenHeatmap = () => setIsHeatmapOpen(true);
    const handleOpenVolunteerForm = () => setIsVolunteerFormOpen(true);
    const handleOpenDonationForm = (event: any) => {
      const amount = event.detail?.amount;
      if (amount) {
        setDonationCampaign('general');
      }
      setIsDonationFormOpen(true);
    };

    window.addEventListener('openQRScanner', handleOpenQRScanner);
    window.addEventListener('openHeatmap', handleOpenHeatmap);
    window.addEventListener('openVolunteerForm', handleOpenVolunteerForm);
    window.addEventListener('openDonationForm', handleOpenDonationForm as EventListener);

    return () => {
      window.removeEventListener('openQRScanner', handleOpenQRScanner);
      window.removeEventListener('openHeatmap', handleOpenHeatmap);
      window.removeEventListener('openVolunteerForm', handleOpenVolunteerForm);
      window.removeEventListener('openDonationForm', handleOpenDonationForm as EventListener);
    };
  }, []);

  const handleQRScan = (code: string) => {
    console.log('QR Code scanned:', code);
    
    // Parse QR code and navigate to dog profile
    let dogId = null;
    
    if (code.includes('/dog/')) {
      dogId = code.split('/dog/')[1];
    } else if (code.startsWith('STRAY-')) {
      // Map collar codes to demo dog IDs
      const collarToDogMap: { [key: string]: string } = {
        'STRAY-0001': 'demo-001',
        'STRAY-0002': 'demo-002',
        'STRAY-0003': 'demo-003',
        'STRAY-0004': 'demo-004'
      };
      dogId = collarToDogMap[code] || 'demo-001';
    } else {
      // Default to first demo dog
      dogId = 'demo-001';
    }
    
    if (dogId) {
      window.location.href = `/dog/${dogId}`;
    }
  };

  const handleDonateClick = (campaign: string = 'general') => {
    setDonationCampaign(campaign);
    setIsDonationFormOpen(true);
  };

  const handleIncidentSuccess = () => {
    setIsIncidentFormOpen(false);
    setSuccessType('incident');
    setShowSuccessAnimation(true);
  };

  const handleDonationSuccess = () => {
    setIsDonationFormOpen(false);
    setSuccessType('donation');
    setShowSuccessAnimation(true);
  };

  const handleVolunteerSuccess = () => {
    setIsVolunteerFormOpen(false);
    setSuccessType('volunteer');
    setShowSuccessAnimation(true);
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.1,
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-bone-100 dark:bg-slate-900 transition-colors"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SupabaseStatus />
      <CursorTrail />
      
      <Header 
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} 
        isMenuOpen={isMenuOpen}
      />
      
      <main>
        <HeroSection 
          onScanQR={() => setIsQRScannerOpen(true)}
          onReportIncident={() => setIsIncidentFormOpen(true)}
        />
        <QuickActions 
          onScanQR={() => setIsQRScannerOpen(true)}
          onReportIncident={() => setIsIncidentFormOpen(true)}
          onViewHeatmap={() => setIsHeatmapOpen(true)}
          onVolunteer={() => setIsVolunteerFormOpen(true)}
          onDonate={() => handleDonateClick()}
        />
        <AdoptableDogsCarousel />
        <HeatmapPreview onViewHeatmap={() => setIsHeatmapOpen(true)} />
        <DonationCampaigns onDonate={handleDonateClick} />
      </main>

      <Footer />

      {/* Modals */}
      <AnimatePresence>
        {isQRScannerOpen && (
          <QRScanner
            isOpen={isQRScannerOpen}
            onClose={() => setIsQRScannerOpen(false)}
            onScan={handleQRScan}
          />
        )}

        {isIncidentFormOpen && (
          <IncidentReportForm
            isOpen={isIncidentFormOpen}
            onClose={() => setIsIncidentFormOpen(false)}
            onSuccess={handleIncidentSuccess}
          />
        )}

        {isDonationFormOpen && (
          <DonationForm
            isOpen={isDonationFormOpen}
            onClose={() => setIsDonationFormOpen(false)}
            onSuccess={handleDonationSuccess}
            campaign={donationCampaign}
            suggestedAmount={donationCampaign === 'vaccination' ? 500 : undefined}
          />
        )}

        {isVolunteerFormOpen && (
          <VolunteerSignupForm
            isOpen={isVolunteerFormOpen}
            onClose={() => setIsVolunteerFormOpen(false)}
            onSuccess={handleVolunteerSuccess}
          />
        )}

        {isHeatmapOpen && (
          <InteractiveHeatmap
            isOpen={isHeatmapOpen}
            onClose={() => setIsHeatmapOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Success Animation */}
      <SuccessAnimation
        isVisible={showSuccessAnimation}
        type={successType}
        onComplete={() => setShowSuccessAnimation(false)}
      />
    </motion.div>
  );
};

function App() {
  const { user, loading, isAuthenticated } = useAuth();
  const [authCompleted, setAuthCompleted] = useState(false);

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <motion.div 
        className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <LoadingSpinner size="lg" type="pawWalk" />
      </motion.div>
    );
  }

  // Show auth form if not authenticated
  if (!isAuthenticated && !authCompleted) {
    return <AuthForm onAuthSuccess={() => setAuthCompleted(true)} />;
  }

  return (
    <BrowserRouter>
      <div className="transition-colors duration-300">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dog/:id" element={<DogProfilePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </AnimatePresence>
      </div>
    </BrowserRouter>
=======
import React from 'react';

function App() {
  return (
    <div className="App">
      <h1>StrayPaws - NGO QR Dog Tracking & Community Platform</h1>
      <p>Welcome to StrayPaws! The application is now running.</p>
    </div>
>>>>>>> 414d155e7f3741d14140fad6f923eb584892a422
  );
}

export default App;