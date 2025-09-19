import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, QrCode, Heart, Users, MapPin, LogOut, User } from 'lucide-react';
import { Button } from '../ui/Button';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useAuth } from '../../hooks/useAuth';

interface HeaderProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle, isMenuOpen }) => {
  const { user, signOut } = useAuth();

  const logoVariants = {
    hover: {
      scale: 1.05,
      rotate: [0, -2, 2, 0],
      transition: {
        duration: 0.3,
        ease: 'easeInOut',
      },
    },
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        ease: 'easeInOut',
      },
    },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: 0.3,
        ease: 'easeInOut',
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <motion.header 
      className="bg-bone-100/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-bone-200 dark:border-slate-700 sticky top-0 z-50 transition-colors"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            variants={logoVariants}
            whileHover="hover"
          >
            <div className="flex-shrink-0 flex items-center">
              <motion.div 
                className="w-10 h-10 bg-gradient-to-r from-teal-500 to-coral-500 rounded-2xl flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Heart className="w-6 h-6 text-white" />
              </motion.div>
              <div className="ml-3">
                <motion.h1 
                  className="text-xl font-bold font-display text-slate-700 dark:text-white"
                  whileHover={{ scale: 1.05 }}
                >
                  StrayPaws
                </motion.h1>
                <p className="text-xs text-slate-600 dark:text-slate-300 hidden sm:block">NGO Community Platform</p>
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <motion.button 
              onClick={() => window.dispatchEvent(new CustomEvent('openQRScanner'))}
              className="flex items-center text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                whileHover={{ rotate: 10 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <QrCode className="w-4 h-4 mr-1" />
              </motion.div>
              Scan QR
            </motion.button>
            
            <motion.button 
              onClick={() => window.dispatchEvent(new CustomEvent('openHeatmap'))}
              className="flex items-center text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <MapPin className="w-4 h-4 mr-1" />
              </motion.div>
              Heatmap
            </motion.button>
            
            <motion.button 
              onClick={() => {
                const adoptSection = document.querySelector('#adopt-section');
                adoptSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 mr-1" />
              </motion.div>
              Adopt
            </motion.button>
            
            <motion.button 
              onClick={() => window.dispatchEvent(new CustomEvent('openVolunteerForm'))}
              className="flex items-center text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Users className="w-4 h-4 mr-1" />
              Volunteer
            </motion.button>
            
            <motion.a 
              href="/admin"
              className="flex items-center text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Users className="w-4 h-4 mr-1" />
              Admin
            </motion.a>
          </nav>

          {/* Theme Toggle & CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            
            {/* User Menu */}
            <motion.div 
              className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-300"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <User className="w-4 h-4" />
              <span className="max-w-32 truncate">{user?.user_metadata?.full_name || user?.email}</span>
            </motion.div>
            
            <Button 
              variant="secondary" 
              size="sm"
              onClick={() => window.dispatchEvent(new CustomEvent('openDonationForm'))}
              withPawRipple
            >
              <motion.span
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Donate Now
              </motion.span>
            </Button>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={signOut}
              icon={LogOut}
            >
              Sign Out
            </Button>
          </div>

          {/* Mobile menu button */}
          <motion.button
            onClick={onMenuToggle}
            className="md:hidden p-2 rounded-2xl text-slate-400 dark:text-slate-500 hover:text-slate-500 dark:hover:text-slate-400 hover:bg-bone-100 dark:hover:bg-slate-800 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden bg-white dark:bg-slate-900 border-t border-bone-200 dark:border-slate-700"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              <motion.button 
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('openQRScanner'));
                  onMenuToggle();
                }}
                className="w-full flex items-center px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-bone-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                variants={menuItemVariants}
                whileHover={{ x: 5 }}
              >
                <QrCode className="w-5 h-5 mr-3" />
                Scan QR Code
              </motion.button>
              
              <motion.button 
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('openHeatmap'));
                  onMenuToggle();
                }}
                className="w-full flex items-center px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-bone-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                variants={menuItemVariants}
                whileHover={{ x: 5 }}
              >
                <MapPin className="w-5 h-5 mr-3" />
                View Heatmap
              </motion.button>
              
              <motion.button 
                onClick={() => {
                  const adoptSection = document.querySelector('#adopt-section');
                  adoptSection?.scrollIntoView({ behavior: 'smooth' });
                  onMenuToggle();
                }}
                className="w-full flex items-center px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-bone-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                variants={menuItemVariants}
                whileHover={{ x: 5 }}
              >
                <Heart className="w-5 h-5 mr-3" />
                Adopt a Dog
              </motion.button>
              
              <motion.button 
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('openVolunteerForm'));
                  onMenuToggle();
                }}
                className="w-full flex items-center px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-bone-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                variants={menuItemVariants}
                whileHover={{ x: 5 }}
              >
                <Users className="w-5 h-5 mr-3" />
                Volunteer
              </motion.button>
              
              <motion.a 
                href="/admin"
                onClick={onMenuToggle}
                className="w-full flex items-center px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-bone-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                variants={menuItemVariants}
                whileHover={{ x: 5 }}
              >
                <Users className="w-5 h-5 mr-3" />
                Admin Dashboard
              </motion.a>
              
              <motion.div 
                className="pt-4 space-y-3"
                variants={menuItemVariants}
              >
                <div className="flex items-center justify-between px-3">
                  <ThemeToggle />
                  <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-300">
                    <User className="w-4 h-4" />
                    <span className="max-w-32 truncate">{user?.user_metadata?.full_name || user?.email}</span>
                  </div>
                </div>
                
                <Button 
                  variant="secondary" 
                  className="w-full"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('openDonationForm'));
                    onMenuToggle();
                  }}
                  withPawRipple
                >
                  Donate Now
                </Button>
                
                <div className="pt-4 border-t border-bone-200 dark:border-slate-700">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      signOut();
                      onMenuToggle();
                    }}
                    icon={LogOut}
                  >
                    Sign Out
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};