import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, AlertTriangle, Heart, MapPin, Users, Camera } from 'lucide-react';
import { Card } from '../ui/Card';

interface QuickActionProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action: string;
  onClick: () => void;
  delay?: number;
}

const QuickAction: React.FC<QuickActionProps> = ({ 
  icon, 
  title, 
  description, 
  action, 
  onClick,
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
    <Card 
      hover 
      className="text-center p-6 group cursor-pointer" 
      onClick={onClick}
      withGlow
    >
      <motion.div 
        className="flex justify-center mb-4"
        whileHover={{ 
          scale: 1.1,
          rotate: [0, -5, 5, 0],
        }}
        transition={{ 
          type: 'spring',
          stiffness: 400,
          damping: 10,
         rotate: { type: 'tween' },
        }}
      >
        {icon}
      </motion.div>
      <motion.h3 
        className="text-lg font-semibold text-slate-900 dark:text-white mb-2"
        whileHover={{ scale: 1.05 }}
      >
        {title}
      </motion.h3>
      <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">{description}</p>
      <motion.span 
        className="text-teal-600 dark:text-teal-400 font-medium text-sm group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors"
        whileHover={{ scale: 1.05 }}
      >
        {action}
      </motion.span>
    </Card>
  </motion.div>
);

interface QuickActionsProps {
  onScanQR: () => void;
  onReportIncident: () => void;
  onViewHeatmap: () => void;
  onVolunteer: () => void;
  onDonate: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onScanQR,
  onReportIncident,
  onViewHeatmap,
  onVolunteer,
  onDonate
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const actions = [
    {
      icon: <QrCode className="w-8 h-8 text-golden-yellow-600 dark:text-golden-yellow-400" />,
      title: "Scan QR Collar",
      description: "Check a dog's health records, vaccination status, and report issues",
      action: "Open Scanner",
      onClick: onScanQR,
      delay: 0
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />,
      title: "Report Incident",
      description: "Alert our rescue team about injured, sick, or aggressive dogs",
      action: "Report Now",
      onClick: onReportIncident,
      delay: 0.1
    },
    {
      icon: <Heart className="w-8 h-8 text-paw-brown-500 dark:text-paw-brown-400" />,
      title: "Adopt a Dog",
      description: "Browse adorable dogs ready for their forever homes",
      action: "View Available",
      onClick: () => {
        const adoptSection = document.querySelector('#adopt-section');
        adoptSection?.scrollIntoView({ behavior: 'smooth' });
      },
      delay: 0.2
    },
    {
      icon: <MapPin className="w-8 h-8 text-sky-blue-500 dark:text-sky-blue-400" />,
      title: "View Heatmap",
      description: "See incident hotspots and feeding centres in your area",
      action: "Open Map",
      onClick: onViewHeatmap,
      delay: 0.3
    },
    {
      icon: <Users className="w-8 h-8 text-grass-green-500 dark:text-grass-green-400" />,
      title: "Join as Volunteer",
      description: "Help with feeding, rescues, and medical care in your community",
      action: "Sign Up",
      onClick: onVolunteer,
      delay: 0.4
    },
    {
      icon: <Heart className="w-8 h-8 text-golden-yellow-500 dark:text-golden-yellow-400" />,
      title: "Donate Now",
      description: "Support vaccination drives, rescue operations, and medical care",
      action: "Make Donation",
      onClick: onDonate,
      delay: 0.5
    }
  ];

  return (
    <section className="py-16 bg-grey-100 dark:bg-slate-900 relative z-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold font-display text-slate-700 dark:text-white mb-4"
            whileHover={{ scale: 1.02 }}
          >
            How can we help today?
          </motion.h2>
          <motion.p 
           className="text-xl text-slate-700 dark:text-slate-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Choose from our community tools to help street dogs in your area
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {actions.map((action, index) => (
            <QuickAction key={index} {...action} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};