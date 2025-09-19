import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, MapPin, Camera, Phone, Upload, X } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Card } from '../ui/Card';
import { useGeolocation } from '../../lib/hooks/useGeolocation';
import { supabase } from '../../lib/supabase';

interface IncidentReportFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  dogId?: string;
}

export const IncidentReportForm: React.FC<IncidentReportFormProps> = ({
  isOpen,
  onClose,
  onSuccess,
  dogId
}) => {
  const [loading, setLoading] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    dogId: dogId || '',
    reporterName: '',
    reporterContact: '',
    incidentType: '',
    severity: 'medium',
    description: '',
    location: '',
    datetime: '',
    anonymous: false
  });

  const { location, getCurrentLocation } = useGeolocation();
  
  // Auto-fill location when GPS location is obtained
  React.useEffect(() => {
    if (location && !formData.location) {
      setFormData(prev => ({
        ...prev,
        location: `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`
      }));
    }
  }, [location, formData.location]);

  const incidentTypes = [
    { value: 'aggressive', label: 'Aggressive Behavior', icon: '⚠️' },
    { value: 'sick', label: 'Sick/Unwell', icon: '🤒' },
    { value: 'injured', label: 'Injured', icon: '🩹' },
    { value: 'trapped', label: 'Trapped/Stuck', icon: '🆘' },
    { value: 'missing', label: 'Missing Dog', icon: '❓' },
    { value: 'other', label: 'Other', icon: '📝' }
  ];

  const severityLevels = [
    { value: 'low', label: 'Low Priority', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200', description: 'Non-urgent, routine check' },
    { value: 'medium', label: 'Medium Priority', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', description: 'Needs attention within 24 hours' },
    { value: 'high', label: 'High Priority', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200', description: 'Urgent - immediate rescue needed' }
  ];
  
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    setUploadingFiles(true);
    const uploadedUrls: string[] = [];
    
    try {
      for (const file of Array.from(files)) {
        // Create a unique filename
        const fileExt = file.name.split('.').pop();
        const fileName = `incident-${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        
        // Upload to Supabase Storage (placeholder - requires actual Supabase Storage setup)
        // const { data, error } = await supabase.storage
        //   .from('incident-media')
        //   .upload(fileName, file);
        
        // For now, create a placeholder URL
        const placeholderUrl = URL.createObjectURL(file);
        uploadedUrls.push(placeholderUrl);
      }
      
      setUploadedFiles(prev => [...prev, ...uploadedUrls]);
    } catch (error) {
      console.error('File upload error:', error);
      alert('Failed to upload files. Please try again.');
    } finally {
      setUploadingFiles(false);
    }
  };
  
  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Incident report:', { ...formData, uploadedFiles });
      onSuccess?.();
    } catch (error) {
      console.error('Failed to submit incident report:', error);
      alert('Failed to submit report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      dogId: dogId || '',
      reporterName: '',
      reporterContact: '',
      incidentType: '',
      severity: 'medium',
      description: '',
      location: '',
      datetime: '',
      anonymous: false
    });
    setUploadedFiles([]);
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

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Report an Incident" size="xl">
      <motion.form 
        onSubmit={handleSubmit} 
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Dog ID */}
        <motion.div variants={itemVariants}>
          <Input
            label="Dog Collar Code (if available)"
            placeholder="e.g., STRAY-0001"
            value={formData.dogId}
            onChange={(e) => setFormData({ ...formData, dogId: e.target.value.toUpperCase() })}
            helperText="Leave blank if you don't have the collar code"
          />
        </motion.div>

        {/* Incident Type */}
        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            What type of incident are you reporting? *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {incidentTypes.map((type) => (
              <motion.button
                key={type.value}
                type="button"
                onClick={() => setFormData({ ...formData, incidentType: type.value })}
                className={`p-4 rounded-2xl border-2 transition-all text-left ${
                  formData.incidentType === type.value
                    ? 'border-golden-yellow-500 bg-golden-yellow-50 dark:bg-golden-yellow-900/20 text-golden-yellow-700 dark:text-golden-yellow-300'
                    : 'border-bone-200 dark:border-slate-600 hover:border-bone-300 dark:hover:border-slate-500 text-slate-700 dark:text-slate-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div 
                  className="text-2xl mb-2"
                  animate={formData.incidentType === type.value ? { 
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0],
                  } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {type.icon}
                </motion.div>
                <div className="font-medium text-sm">{type.label}</div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Severity */}
        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            How urgent is this situation? *
          </label>
          <div className="space-y-3">
            {severityLevels.map((level) => (
              <motion.button
                key={level.value}
                type="button"
                onClick={() => setFormData({ ...formData, severity: level.value })}
                className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                  formData.severity === level.value
                    ? 'border-golden-yellow-500 bg-golden-yellow-50 dark:bg-golden-yellow-900/20'
                    : 'border-bone-200 dark:border-slate-600 hover:border-bone-300 dark:hover:border-slate-500'
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${level.color}`}>
                      {level.label}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">{level.description}</p>
                  </div>
                  <motion.div 
                    className={`w-4 h-4 rounded-full border-2 ${
                      formData.severity === level.value 
                        ? 'border-golden-yellow-500 bg-golden-yellow-500' 
                        : 'border-bone-300 dark:border-slate-600'
                    }`}
                    animate={formData.severity === level.value ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    {formData.severity === level.value && (
                      <motion.div 
                        className="w-full h-full rounded-full bg-white scale-50"
                        initial={{ scale: 0 }}
                        animate={{ scale: 0.5 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      />
                    )}
                  </motion.div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants}>
          <Textarea
            label="Description *"
            placeholder="Describe what happened — be specific and add photos"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            helperText="Include details like behavior, visible injuries, location specifics, etc."
            required
          />
        </motion.div>

        {/* Location */}
        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Location *
          </label>
          <div className="space-y-3">
            <Input
              placeholder="Enter address or landmark"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              icon={MapPin}
              required
            />
            <Button 
              type="button" 
              variant="outline" 
              size="sm" 
              className="w-full"
              onClick={getCurrentLocation}
              disabled={!navigator.geolocation}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <MapPin className="w-4 h-4 mr-2" />
              </motion.div>
              Use Current Location
              {location && (
                <span className="ml-2 text-xs text-grass-green-600 dark:text-grass-green-400">
                  ✓ Located
                </span>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Date & Time */}
        <motion.div variants={itemVariants}>
          <Input
            label="When did this happen? *"
            type="datetime-local"
            value={formData.datetime}
            onChange={(e) => setFormData({ ...formData, datetime: e.target.value })}
            required
          />
        </motion.div>

        {/* Contact Info */}
        <motion.div variants={itemVariants}>
          <div className="space-y-4">
            <motion.div 
              className="flex items-center"
              whileHover={{ x: 5 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <input
                type="checkbox"
                id="anonymous"
                checked={formData.anonymous}
                onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                className="rounded border-bone-300 dark:border-slate-600 text-golden-yellow-600 focus:ring-golden-yellow-500"
              />
              <label htmlFor="anonymous" className="ml-2 text-sm text-slate-600 dark:text-slate-300">
                Submit anonymously
              </label>
            </motion.div>

            <AnimatePresence>
              {!formData.anonymous && (
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Input
                    label="Your Name (optional)"
                    placeholder="Your name"
                    value={formData.reporterName}
                    onChange={(e) => setFormData({ ...formData, reporterName: e.target.value })}
                  />
                  <Input
                    label="Contact Number (optional)"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.reporterContact}
                    onChange={(e) => setFormData({ ...formData, reporterContact: e.target.value })}
                    icon={Phone}
                    helperText="For updates on the case"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Photo Upload */}
        <motion.div variants={itemVariants}>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
            Photos/Videos (Optional)
          </label>
          
          {/* File Upload Area */}
          <Card className="border-2 border-dashed border-bone-300 dark:border-slate-600 hover:border-golden-yellow-300 dark:hover:border-golden-yellow-500 transition-colors">
            <motion.div 
              className="text-center py-8"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
                disabled={uploadingFiles}
              />
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  type: 'tween',
                }}
              >
                {uploadingFiles ? (
                  <div className="w-12 h-12 border-2 border-golden-yellow-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                ) : (
                  <Camera className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                )}
              </motion.div>
              <h3 className="font-medium text-slate-700 dark:text-slate-300 mb-2">Add Photos (Optional)</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
                Photos help our rescue team understand the situation better
              </p>
              <Button 
                type="button" 
                variant="outline" 
                size="sm" 
                withPawRipple
                onClick={() => document.getElementById('file-upload')?.click()}
                disabled={uploadingFiles}
              >
                <Camera className="w-4 h-4 mr-2" />
                {uploadingFiles ? 'Uploading...' : 'Choose Photos/Videos'}
              </Button>
            </motion.div>
          </Card>
          
          {/* Uploaded Files Preview */}
          {uploadedFiles.length > 0 && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
              {uploadedFiles.map((file, index) => (
                <div key={index} className="relative group">
                  <img
                    src={file}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-24 object-cover rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Emergency Contact */}
        <motion.div variants={itemVariants}>
          <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
            <div className="flex items-start">
              <motion.div 
                className="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center flex-shrink-0 mr-3"
                animate={{ 
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <Phone className="w-5 h-5 text-red-600 dark:text-red-400" />
              </motion.div>
              <div>
                <h4 className="font-medium text-red-800 dark:text-red-200 mb-1">Emergency Situations</h4>
                <p className="text-red-700 dark:text-red-300 text-sm">
                  For immediate emergencies, call our 24/7 helpline: <strong>+91-XXXX-XXXXXX</strong>
                </p>
              </div>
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
            onClick={handleClose}
            className="flex-1"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            icon={AlertTriangle}
            className="flex-1"
            loading={loading}
            disabled={!formData.incidentType || !formData.description || !formData.location || !formData.datetime}
            withPawRipple
          >
            Submit Report
          </Button>
        </motion.div>
      </motion.form>
    </Modal>
  );
};