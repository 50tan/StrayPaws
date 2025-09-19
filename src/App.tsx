import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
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

// Dog Profile Page
const DogProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { dog, loading, error } = useDog(id || null);

  if (loading) return <CenteredSpinner />;
  if (error || !dog) return <DogNotFound />;
  return (
    <motion.div className="min-h-screen bg-white dark:bg-slate-900" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header onMenuToggle={() => {}} isMenuOpen={false} />
      <DogProfile dog={dog} />
      <Footer />
    </motion.div>
  );
};

// Home Page
const HomePage: React.FC = () => {
  const [modal, setModal] = useState<'qr' | 'incident' | 'donation' | 'volunteer' | 'heatmap' | null>(null);
  const [donationCampaign, setDonationCampaign] = useState('general');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successType, setSuccessType] = useState<'adoption' | 'incident' | 'donation' | 'volunteer'>('adoption');

  useEffect(() => {
    const openModal = (type: typeof modal) => () => setModal(type);
    window.addEventListener('openQRScanner', openModal('qr'));
    window.addEventListener('openHeatmap', openModal('heatmap'));
    window.addEventListener('openVolunteerForm', openModal('volunteer'));
    window.addEventListener('openDonationForm', () => setModal('donation'));
    return () => {
      window.removeEventListener('openQRScanner', openModal('qr'));
      window.removeEventListener('openHeatmap', openModal('heatmap'));
      window.removeEventListener('openVolunteerForm', openModal('volunteer'));
      window.removeEventListener('openDonationForm', () => setModal('donation'));
    };
  }, []);

  const handleQRScan = (code: string) => {
    let dogId = code.includes('/dog/') ? code.split('/dog/')[1] :
      code.startsWith('STRAY-') ? { 'STRAY-0001': 'demo-001', 'STRAY-0002': 'demo-002', 'STRAY-0003': 'demo-003', 'STRAY-0004': 'demo-004' }[code] || 'demo-001' :
      'demo-001';
    window.location.href = `/dog/${dogId}`;
  };

  const handleSuccess = (type: typeof successType) => {
    setModal(null);
    setSuccessType(type);
    setShowSuccess(true);
  };

  return (
    <motion.div className="min-h-screen bg-bone-100 dark:bg-slate-900 transition-colors">
      <SupabaseStatus />
      <CursorTrail />
      <Header onMenuToggle={() => {}} isMenuOpen={false} />
      <main>
        <HeroSection onScanQR={() => setModal('qr')} onReportIncident={() => setModal('incident')} />
        <QuickActions
          onScanQR={() => setModal('qr')}
          onReportIncident={() => setModal('incident')}
          onViewHeatmap={() => setModal('heatmap')}
          onVolunteer={() => setModal('volunteer')}
          onDonate={() => { setDonationCampaign('general'); setModal('donation'); }}
        />
        <AdoptableDogsCarousel />
        <HeatmapPreview onViewHeatmap={() => setModal('heatmap')} />
        <DonationCampaigns onDonate={(c) => { setDonationCampaign(c); setModal('donation'); }} />
      </main>
      <Footer />
      <AnimatePresence>
        {modal === 'qr' && <QRScanner isOpen onClose={() => setModal(null)} onScan={handleQRScan} />}
        {modal === 'incident' && <IncidentReportForm isOpen onClose={() => setModal(null)} onSuccess={() => handleSuccess('incident')} />}
        {modal === 'donation' && <DonationForm isOpen onClose={() => setModal(null)} onSuccess={() => handleSuccess('donation')} campaign={donationCampaign} suggestedAmount={donationCampaign === 'vaccination' ? 500 : undefined} />}
        {modal === 'volunteer' && <VolunteerSignupForm isOpen onClose={() => setModal(null)} onSuccess={() => handleSuccess('volunteer')} />}
        {modal === 'heatmap' && <InteractiveHeatmap isOpen onClose={() => setModal(null)} />}
      </AnimatePresence>
      <SuccessAnimation isVisible={showSuccess} type={successType} onComplete={() => setShowSuccess(false)} />
    </motion.div>
  );
};

// Utility Components
const CenteredSpinner = () => (
  <motion.div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <LoadingSpinner size="lg" type="pawWalk" />
  </motion.div>
);

const DogNotFound = () => (
  <motion.div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
    <div className="text-center">
      <motion.div className="text-6xl mb-4" animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}>
        🐕
      </motion.div>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Dog Not Found</h1>
      <p className="text-slate-600 dark:text-slate-300">The dog you're looking for doesn't exist or has been removed.</p>
    </div>
  </motion.div>
);

// Main App
function App() {
  const { loading, isAuthenticated } = useAuth();
  const [authCompleted, setAuthCompleted] = useState(false);

  if (loading) return <CenteredSpinner />;
  if (!isAuthenticated && !authCompleted) return <AuthForm onAuthSuccess={() => setAuthCompleted(true)} />;

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dog/:id" element={<DogProfilePage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
}

export default App;