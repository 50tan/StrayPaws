import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, CreditCard, Smartphone, DollarSign } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { donationsApi } from '../../lib/api/donations';
import { isSupabaseConfigured } from '../../lib/supabase';

interface DonationFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  campaign?: string;
  suggestedAmount?: number;
  dogId?: string;
}

export const DonationForm: React.FC<DonationFormProps> = ({
  isOpen,
  onClose,
  onSuccess,
  campaign = 'general',
  suggestedAmount = 500,
  dogId
}) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'amount' | 'details' | 'payment' | 'success'>('amount');
  const [formData, setFormData] = useState({
    amount: suggestedAmount || 500,
    donor_name: '',
    email: '',
    method: 'razorpay',
    recurring: false
  });

  // Update amount when suggestedAmount changes
  React.useEffect(() => {
    if (suggestedAmount) {
      setFormData(prev => ({ ...prev, amount: suggestedAmount }));
    }
  }, [suggestedAmount]);

  const donationTiers = [
    { amount: 500, impact: '1 complete vaccination series for a dog', icon: '💉' },
    { amount: 1000, impact: '2 weeks of food for a street dog', icon: '🍖' },
    { amount: 2000, impact: '1 QR collar + lifetime tracking for a dog', icon: '🏷️' },
    { amount: 3000, impact: '1 sterilization surgery + 7-day recovery care', icon: '🏥' },
    { amount: 5000, impact: '1 month of feeding for 10 dogs', icon: '🥣' },
    { amount: 10000, impact: 'Emergency medical treatment for 5 dogs', icon: '🚑' }
  ];
  
  // Add dog-specific sponsorship options if dogId is provided
  const sponsorshipTiers = dogId ? [
    { amount: 500, impact: `Next vaccination for this pup`, icon: '💉' },
    { amount: 1000, impact: `1 month of food for this pup`, icon: '🍖' },
    { amount: 2000, impact: `QR collar + lifetime tracking`, icon: '🏷️' },
    { amount: 3000, impact: `Complete health checkup + treatment`, icon: '🏥' },
    { amount: 5000, impact: `Sponsor this pup for 6 months`, icon: '❤️' },
    { amount: 10000, impact: `Full sponsorship until adoption`, icon: '🏠' }
  ] : donationTiers;
  
  const currentTiers = dogId ? sponsorshipTiers : donationTiers;

  const handleAmountSelect = (amount: number) => {
    setFormData({ ...formData, amount });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const donationData = {
        donor_name: formData.donor_name,
        email: formData.email,
        amount: formData.amount,
        currency: 'INR',
        method: formData.method,
        campaign
      };
      
      if (!isSupabaseConfigured()) {
        // Demo mode - simulate successful donation
        console.log('Demo donation created:', donationData);
      } else {
        await donationsApi.createDonation(donationData);
      }
      
      setStep('success');
      onSuccess?.();
    } catch (error) {
      console.error('Donation failed:', error);
      alert('Donation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep('amount');
    setFormData({
      amount: suggestedAmount,
      donor_name: '',
      email: '',
      method: 'stripe',
      recurring: false
    });
    onClose();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const renderAmountStep = () => (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="text-center" variants={itemVariants}>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          {dogId ? 'Sponsor This Pup' : 'Choose Your Impact'}
        </h3>
        <p className="text-slate-600 dark:text-slate-300">
          {dogId ? 'Your sponsorship will directly help this specific dog' : 'Every donation directly helps street dogs in need'}
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        variants={containerVariants}
      >
        {currentTiers.map((tier, index) => (
          <motion.button
            key={tier.amount}
            onClick={() => handleAmountSelect(tier.amount)}
            className={`p-4 rounded-2xl border-2 transition-all text-left ${
              formData.amount === tier.amount
                ? 'border-golden-yellow-500 bg-golden-yellow-50 dark:bg-golden-yellow-900/20'
                : 'border-bone-200 dark:border-slate-600 hover:border-bone-300 dark:hover:border-slate-500'
            }`}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">₹{tier.amount}</span>
              <motion.div
                className="text-2xl"
                animate={formData.amount === tier.amount ? { 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                } : {}}
                transition={{ duration: 0.5 }}
              >
                {tier.icon}
              </motion.div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">{tier.impact}</p>
          </motion.button>
        ))}
      </motion.div>

      <motion.div variants={itemVariants}>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Custom Amount
        </label>
        <Input
          type="number"
          placeholder="Enter custom amount"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
          icon={DollarSign}
        />
      </motion.div>

      <motion.div 
        className="flex items-center"
        variants={itemVariants}
        whileHover={{ x: 5 }}
        transition={{ type: 'spring', stiffness: 400 }}
      >
        <input
          type="checkbox"
          id="recurring"
          checked={formData.recurring}
          onChange={(e) => setFormData({ ...formData, recurring: e.target.checked })}
          className="rounded border-bone-300 dark:border-slate-600 text-teal-600 focus:ring-teal-500"
        />
        <label htmlFor="recurring" className="ml-2 text-sm text-slate-600 dark:text-slate-300">
          Make this a monthly recurring donation
        </label>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Button onClick={() => setStep('details')} className="w-full" size="lg" withPawRipple>
          Continue to Details
        </Button>
      </motion.div>
    </motion.div>
  );

  const renderDetailsStep = () => (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="text-center" variants={itemVariants}>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Your Details</h3>
        <p className="text-slate-600 dark:text-slate-300">We'll send you a receipt and updates on your impact</p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="bg-golden-yellow-50 dark:bg-golden-yellow-900/20 border-golden-yellow-200 dark:border-golden-yellow-800">
          <div className="text-center">
            <h4 className="font-semibold text-golden-yellow-800 dark:text-golden-yellow-200 mb-1">
              {dogId ? 'Your Sponsorship' : 'Your Donation'}
            </h4>
            <motion.p 
              className="text-2xl font-bold text-golden-yellow-900 dark:text-golden-yellow-100"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ₹{formData.amount}
            </motion.p>
            <p className="text-golden-yellow-700 dark:text-golden-yellow-300 text-sm">
              {currentTiers.find(t => t.amount === formData.amount)?.impact || 'Supporting street dog welfare'}
            </p>
          </div>
        </Card>
      </motion.div>

      <motion.div className="space-y-4" variants={itemVariants}>
        <Input
          label="Full Name *"
          placeholder="Your full name"
          value={formData.donor_name}
          onChange={(e) => setFormData({ ...formData, donor_name: e.target.value })}
          required
        />
        <Input
          label="Email Address *"
          type="email"
          placeholder="your.email@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
          helperText="For receipt and impact updates"
        />
      </motion.div>

      <motion.div 
        className="flex space-x-4"
        variants={itemVariants}
      >
        <Button
          variant="ghost"
          onClick={() => setStep('amount')}
          className="flex-1"
        >
          Back
        </Button>
        <Button
          onClick={() => setStep('payment')}
          className="flex-1"
          disabled={!formData.donor_name || !formData.email}
          withPawRipple
        >
          Continue to Payment
        </Button>
      </motion.div>
    </motion.div>
  );

  const renderPaymentStep = () => (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="text-center" variants={itemVariants}>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Payment Method</h3>
        <p className="text-slate-600 dark:text-slate-300">Choose your preferred payment method</p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="bg-bone-50 dark:bg-slate-800">
          <div className="text-center">
            <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-1">Donation Summary</h4>
            <motion.p 
              className="text-2xl font-bold text-slate-900 dark:text-white"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ₹{formData.amount}
            </motion.p>
            <p className="text-slate-600 dark:text-slate-300 text-sm">{formData.recurring ? 'Monthly' : 'One-time'} donation</p>
          </div>
        </Card>
      </motion.div>

      <motion.div className="space-y-3" variants={itemVariants}>
        <motion.button
          onClick={() => setFormData({ ...formData, method: 'razorpay' })}
          className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center ${
            formData.method === 'razorpay'
              ? 'border-golden-yellow-500 bg-golden-yellow-50 dark:bg-golden-yellow-900/20'
              : 'border-bone-200 dark:border-slate-600 hover:border-bone-300 dark:hover:border-slate-500'
          }`}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <Smartphone className="w-6 h-6 mr-3 text-slate-600 dark:text-slate-400" />
          <div className="text-left">
            <p className="font-medium text-slate-900 dark:text-white">Razorpay (Recommended for India)</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">UPI, Cards, Net Banking, Wallets</p>
          </div>
        </motion.button>
        
        <motion.button
          onClick={() => setFormData({ ...formData, method: 'stripe' })}
          className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center ${
            formData.method === 'stripe'
              ? 'border-golden-yellow-500 bg-golden-yellow-50 dark:bg-golden-yellow-900/20'
              : 'border-bone-200 dark:border-slate-600 hover:border-bone-300 dark:hover:border-slate-500'
          }`}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <CreditCard className="w-6 h-6 mr-3 text-slate-600 dark:text-slate-400" />
          <div className="text-left">
            <p className="font-medium text-slate-900 dark:text-white">International Cards</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Secure payment via Stripe</p>
          </div>
        </motion.button>
      </motion.div>

      <motion.div 
        className="flex space-x-4"
        variants={itemVariants}
      >
        <Button
          variant="ghost"
          onClick={() => setStep('details')}
          className="flex-1"
        >
          Back
        </Button>
        <Button
          onClick={handleSubmit}
          className="flex-1"
          loading={loading}
          icon={Heart}
          withPawRipple
        >
          Donate ₹{formData.amount}
        </Button>
      </motion.div>
    </motion.div>
  );

  const renderSuccessStep = () => (
    <motion.div 
      className="text-center py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4"
        variants={itemVariants}
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0],
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          type: 'tween',
        }}
      >
        <Heart className="w-8 h-8 text-green-600 dark:text-green-400" />
      </motion.div>
      
      <motion.h3 
        className="text-2xl font-bold text-slate-900 dark:text-white mb-2"
        variants={itemVariants}
      >
        Thank You!
      </motion.h3>
      
      <motion.p 
        className="text-slate-600 dark:text-slate-300 mb-6"
        variants={itemVariants}
      >
        Your donation of ₹{formData.amount} will make a real difference in the lives of street dogs.
      </motion.p>
      
      <motion.div 
        className="bg-teal-50 dark:bg-teal-900/20 rounded-2xl p-4 mb-6"
        variants={itemVariants}
      >
        <h4 className="font-medium text-golden-yellow-800 dark:text-golden-yellow-200 mb-2">What happens next?</h4>
        <ul className="text-golden-yellow-700 dark:text-golden-yellow-300 text-sm space-y-1">
          <motion.li
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            🐾 Receipt sent to your email
          </motion.li>
          <motion.li
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            🐾 {dogId ? 'Funds allocated to this specific pup' : `Funds allocated to ${campaign} campaign`}
          </motion.li>
          <motion.li
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            🐾 Regular updates on impact
          </motion.li>
          <motion.li
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            🐾 Tax receipt for eligible donations
          </motion.li>
        </ul>
      </motion.div>
      
      <motion.div variants={itemVariants}>
        <Button onClick={handleClose} className="w-full" withPawRipple>
          Close
        </Button>
      </motion.div>
    </motion.div>
  );

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Make a Donation" size="lg">
      <AnimatePresence mode="wait">
        {step === 'amount' && (
          <motion.div
            key="amount"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {renderAmountStep()}
          </motion.div>
        )}
        {step === 'details' && (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {renderDetailsStep()}
          </motion.div>
        )}
        {step === 'payment' && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {renderPaymentStep()}
          </motion.div>
        )}
        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {renderSuccessStep()}
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
};