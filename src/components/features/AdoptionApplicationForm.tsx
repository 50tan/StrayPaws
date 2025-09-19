import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, User, Mail, Phone, MapPin, Home } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Card } from '../ui/Card';
import { Dog } from '../../lib/types';
import { adoptionsApi } from '../../lib/api/adoptions';

interface AdoptionApplicationFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  dog: Dog;
}

export const AdoptionApplicationForm: React.FC<AdoptionApplicationFormProps> = ({
  isOpen,
  onClose,
  onSuccess,
  dog
}) => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    applicant_name: '',
    applicant_email: '',
    applicant_phone: '',
    address: '',
    reason: '',
    home_check_availability: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await adoptionsApi.submitApplication({
        dog_id: dog.id,
        ...formData
      });
      setSubmitted(true);
      onSuccess?.();
    } catch (error) {
      console.error('Failed to submit application:', error);
      alert('Failed to submit application. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({
      applicant_name: '',
      applicant_email: '',
      applicant_phone: '',
      address: '',
      reason: '',
      home_check_availability: ''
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

  if (submitted) {
    return (
      <Modal isOpen={isOpen} onClose={handleClose} title="Application Submitted!" size="md">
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
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            variants={itemVariants}
          >
            Thank you for your application!
          </motion.h3>
          
          <motion.p 
            className="text-slate-600 dark:text-slate-300 mb-6"
            variants={itemVariants}
          >
            We've received your adoption application for <strong>{dog.name || 'this pup'}</strong>. 
            Our team will review it and contact you within 2-3 business days.
          </motion.p>
          
          <motion.div 
            className="bg-teal-50 dark:bg-teal-900/20 rounded-2xl p-4 mb-6"
            variants={itemVariants}
          >
            <h4 className="font-medium text-golden-yellow-800 dark:text-golden-yellow-200 mb-2">What happens next?</h4>
            <ul className="text-golden-yellow-700 dark:text-golden-yellow-300 text-sm space-y-1 text-left">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Application review (1-2 days)
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Phone interview
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Home visit scheduling
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Meet & greet with {dog.name || 'the pup'}
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Final approval & adoption
              </motion.li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Button onClick={handleClose} className="w-full" withPawRipple>
              Close
            </Button>
          </motion.div>
        </motion.div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Adopt ${dog.name || 'This Pup'}`} size="xl">
      <motion.form 
        onSubmit={handleSubmit} 
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Dog Summary */}
        <motion.div variants={itemVariants}>
          <Card className="bg-bone-50 dark:bg-slate-800">
            <div className="flex items-center space-x-4">
              <motion.img
                src={dog.photo_urls?.[0] || 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg'}
                alt={dog.name || 'Dog'}
                className="w-16 h-16 rounded-2xl object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400 }}
              />
              <div>
                <motion.h3 
                  className="font-semibold text-slate-900 dark:text-white"
                  whileHover={{ scale: 1.02 }}
                >
                  {dog.name || 'Unnamed Pup'}
                </motion.h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  {dog.approx_age} • {dog.gender} • {dog.breed || 'Mixed breed'}
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Collar: {dog.collar_code}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Personal Information */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={itemVariants}
        >
          <Input
            label="Full Name *"
            placeholder="Your full name"
            value={formData.applicant_name}
            onChange={(e) => setFormData({ ...formData, applicant_name: e.target.value })}
            icon={User}
            required
          />
          <Input
            label="Email Address *"
            type="email"
            placeholder="your.email@example.com"
            value={formData.applicant_email}
            onChange={(e) => setFormData({ ...formData, applicant_email: e.target.value })}
            icon={Mail}
            required
          />
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={itemVariants}
        >
          <Input
            label="Phone Number *"
            placeholder="+91 XXXXX XXXXX"
            value={formData.applicant_phone}
            onChange={(e) => setFormData({ ...formData, applicant_phone: e.target.value })}
            icon={Phone}
            required
          />
          <Input
            label="Home Check Availability *"
            placeholder="Weekends, evenings, etc."
            value={formData.home_check_availability}
            onChange={(e) => setFormData({ ...formData, home_check_availability: e.target.value })}
            icon={Home}
            required
            helperText="When can we visit for a home check?"
          />
        </motion.div>

        {/* Address */}
        <motion.div variants={itemVariants}>
          <Textarea
            label="Complete Address *"
            placeholder="Your complete address including city and pincode"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            rows={3}
            required
          />
        </motion.div>

        {/* Reason for Adoption */}
        <motion.div variants={itemVariants}>
          <Textarea
            label="Why do you want to adopt this dog? *"
            placeholder="Tell us about your experience with pets, your living situation, and why you want to adopt this specific dog..."
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
            rows={4}
            required
            helperText="Please be detailed - this helps us ensure the best match"
          />
        </motion.div>

        {/* Important Information */}
        <motion.div variants={itemVariants}>
          <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-3">Important Information</h4>
            <div className="space-y-2 text-blue-700 dark:text-blue-300 text-sm">
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Adoption fee may apply to cover medical expenses
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Home visit is mandatory before approval
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 You'll need to provide regular health updates
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Spaying/neutering is required if not already done
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 We reserve the right to check on the dog's welfare
              </motion.p>
            </div>
          </Card>
        </motion.div>

        {/* Submit Buttons */}
        <motion.div 
          className="flex space-x-4"
          variants={itemVariants}
        >
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="flex-1"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            icon={Heart}
            className="flex-1"
            loading={loading}
            disabled={!formData.applicant_name || !formData.applicant_email || !formData.applicant_phone || !formData.address || !formData.reason || !formData.home_check_availability}
            withPawRipple
          >
            Submit Application
          </Button>
        </motion.div>
      </motion.form>
    </Modal>
  );
};