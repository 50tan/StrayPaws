import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, User, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Card } from '../ui/Card';
import { volunteersApi } from '../../lib/api/volunteers';
import { isSupabaseConfigured } from '../../lib/supabase';

interface VolunteerSignupFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const VolunteerSignupForm: React.FC<VolunteerSignupFormProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: [] as string[],
    availability: [] as string[],
    experience: ''
  });

  const skillOptions = [
    { value: 'Dog handling', icon: '🐕' },
    { value: 'Veterinary care', icon: '🩺' },
    { value: 'Photography', icon: '📸' },
    { value: 'Social media', icon: '📱' },
    { value: 'Event organization', icon: '🎪' },
    { value: 'Fundraising', icon: '💰' },
    { value: 'Transportation', icon: '🚗' },
    { value: 'Administrative work', icon: '📋' },
    { value: 'Education/Training', icon: '📚' },
    { value: 'Emergency response', icon: '🚨' }
  ];

  const availabilityOptions = [
    { value: 'Weekday mornings', icon: '🌅' },
    { value: 'Weekday evenings', icon: '🌆' },
    { value: 'Weekend mornings', icon: '☀️' },
    { value: 'Weekend evenings', icon: '🌙' },
    { value: 'Emergency calls', icon: '🚨' },
    { value: 'Monthly events', icon: '📅' },
    { value: 'Vaccination drives', icon: '💉' },
    { value: 'Adoption events', icon: '❤️' }
  ];

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleAvailabilityToggle = (availability: string) => {
    setFormData(prev => ({
      ...prev,
      availability: prev.availability.includes(availability)
        ? prev.availability.filter(a => a !== availability)
        : [...prev.availability, availability]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const volunteerData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        skills: formData.skills,
        availability: formData.availability,
        assigned_tasks: []
      };
      
      if (!isSupabaseConfigured()) {
        // Demo mode - simulate successful registration
        console.log('Demo volunteer registered:', volunteerData);
      } else {
        await volunteersApi.registerVolunteer(volunteerData);
      }
      
      setSubmitted(true);
      onSuccess?.();
    } catch (error) {
      console.error('Failed to register volunteer:', error);
      alert('Failed to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      skills: [],
      availability: [],
      experience: ''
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
      <Modal isOpen={isOpen} onClose={handleClose} title="Welcome to the Team!" size="md">
        <motion.div 
          className="text-center py-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="w-16 h-16 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center mx-auto mb-4"
            variants={itemVariants}
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
            }}
          >
            <Users className="w-8 h-8 text-teal-600 dark:text-teal-400" />
          </motion.div>
          
          <motion.h3 
            className="text-xl font-semibold text-slate-900 dark:text-white mb-2"
            variants={itemVariants}
          >
            Thank you for volunteering!
          </motion.h3>
          
          <motion.p 
            className="text-slate-600 dark:text-slate-300 mb-6"
            variants={itemVariants}
          >
            We've received your volunteer application. Our coordinator will contact you within 2-3 days 
            to discuss opportunities that match your skills and availability.
          </motion.p>
          
          <motion.div 
            className="bg-teal-50 dark:bg-teal-900/20 rounded-2xl p-4 mb-6"
            variants={itemVariants}
          >
            <h4 className="font-medium text-golden-yellow-800 dark:text-golden-yellow-200 mb-2">What's next?</h4>
            <ul className="text-golden-yellow-700 dark:text-golden-yellow-300 text-sm space-y-1 text-left">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Volunteer coordinator will call you
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Brief orientation session
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Assignment based on your skills
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Training materials and resources
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Join our volunteer WhatsApp group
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
    <Modal isOpen={isOpen} onClose={onClose} title="Join Our Volunteer Team" size="xl">
      <motion.form 
        onSubmit={handleSubmit} 
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Introduction */}
        <motion.div variants={itemVariants}>
          <Card className="bg-teal-50 dark:bg-teal-900/20 border-teal-200 dark:border-teal-800">
            <div className="flex items-start">
              <motion.div 
                className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center mr-4"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                 type: 'tween',
                }}
              >
                <Users className="w-6 h-6 text-teal-600 dark:text-teal-400" />
              </motion.div>
              <div>
                <h3 className="font-semibold text-teal-800 dark:text-teal-200 mb-2">Make a Difference</h3>
                <p className="text-teal-700 dark:text-teal-300 text-sm">
                  Join our community of volunteers helping street dogs through rescue, medical care, 
                  feeding, and finding forever homes. Every skill matters!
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
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            icon={User}
            required
          />
          <Input
            label="Email Address *"
            type="email"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            icon={Mail}
            required
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <Input
            label="Phone Number *"
            placeholder="+91 XXXXX XXXXX"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            icon={Phone}
            required
            helperText="For coordination and emergency calls"
          />
        </motion.div>

        {/* Skills */}
        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            What skills can you contribute? (Select all that apply)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {skillOptions.map((skill) => (
              <motion.button
                key={skill.value}
                type="button"
                onClick={() => handleSkillToggle(skill.value)}
                className={`p-3 rounded-2xl border-2 transition-all text-sm flex items-center ${
                  formData.skills.includes(skill.value)
                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300'
                    : 'border-bone-200 dark:border-slate-600 hover:border-bone-300 dark:hover:border-slate-500 text-slate-700 dark:text-slate-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.span 
                  className="mr-2 text-lg"
                  animate={formData.skills.includes(skill.value) ? { 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0],
                  } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {skill.icon}
                </motion.span>
                {skill.value}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Availability */}
        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            When are you available? (Select all that apply)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {availabilityOptions.map((availability) => (
              <motion.button
                key={availability.value}
                type="button"
                onClick={() => handleAvailabilityToggle(availability.value)}
                className={`p-3 rounded-2xl border-2 transition-all text-sm flex items-center ${
                  formData.availability.includes(availability.value)
                    ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300'
                    : 'border-bone-200 dark:border-slate-600 hover:border-bone-300 dark:hover:border-slate-500 text-slate-700 dark:text-slate-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.span 
                  className="mr-2 text-lg"
                  animate={formData.availability.includes(availability.value) ? { 
                    scale: [1, 1.2, 1],
                  } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {availability.icon}
                </motion.span>
                {availability.value}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Experience */}
        <motion.div variants={itemVariants}>
          <Textarea
            label="Tell us about your experience (Optional)"
            placeholder="Any previous experience with animals, volunteering, or relevant skills..."
            value={formData.experience}
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            rows={3}
            helperText="This helps us match you with the right opportunities"
          />
        </motion.div>

        {/* Commitment Information */}
        <motion.div variants={itemVariants}>
          <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
            <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-3">Volunteer Commitment</h4>
            <div className="space-y-2 text-yellow-700 dark:text-yellow-300 text-sm">
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Minimum commitment: 4 hours per month
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Training session attendance required
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Follow safety protocols and guidelines
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Maintain confidentiality of sensitive information
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                style={{ listStyleType: 'none' }}
              >
                🐾 Represent StrayPaws values and mission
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
            icon={Users}
            className="flex-1"
            loading={loading}
            disabled={!formData.name || !formData.email || !formData.phone || formData.skills.length === 0 || formData.availability.length === 0}
            withPawRipple
          >
            Join as Volunteer
          </Button>
        </motion.div>
      </motion.form>
    </Modal>
  );
};