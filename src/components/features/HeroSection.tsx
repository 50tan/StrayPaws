import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, MapPin, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface HeroSectionProps {
  onScanQR?: () => void;
  onReportIncident?: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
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

const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScanQR,
  onReportIncident,
}) => {
  return (
    <section className="relative bg-gradient-to-br from-bone-50 via-white to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-16 lg:py-24 transition-colors overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl animate-bounce">🐾</div>
        <div className="absolute top-32 right-20 text-4xl animate-pulse">🦴</div>
        <div className="absolute bottom-20 left-20 text-5xl animate-wag">🐕</div>
        <div className="absolute bottom-32 right-10 text-3xl animate-pulse">❤️</div>
        <div className="absolute top-1/2 left-1/4 text-3xl animate-bounce">🏠</div>
        <div className="absolute top-1/4 right-1/3 text-2xl animate-pulse">🥣</div>
        <div className="absolute bottom-1/3 right-1/4 text-4xl animate-wag">🐶</div>
        <div className="absolute top-3/4 left-1/3 text-2xl animate-bounce">💉</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Hero Content */}
          <motion.div variants={itemVariants}>
            <motion.div className="text-center lg:text-left" variants={itemVariants}>
              <motion.h1
                className="text-4xl lg:text-6xl font-bold font-display text-slate-700 dark:text-white mb-6"
                variants={itemVariants}
              >
                <motion.span
                  className="text-teal-500 dark:text-teal-400"
                  whileHover="hover"
                  variants={{
                    hover: { scale: 1.05 },
                  }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  Scan a Badge.
                </motion.span>
                <br />
                <motion.span
                  className="text-paw-brown-500 dark:text-paw-brown-400"
                  whileHover="hover"
                  variants={{
                    hover: { scale: 1.05 },
                  }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  Save a pup.
                </motion.span>
                <br />
                <motion.span
                  className="text-2xl lg:text-3xl font-normal"
                  animate="animate"
                  variants={{
                    animate: {
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                      transition: {
                        duration: 2,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        type: 'tween',
                      },
                    },
                  }}
                >
                  🐾
                </motion.span>
              </motion.h1>

              <motion.p
                className="text-xl text-slate-700 dark:text-slate-300 mb-8 max-w-lg"
                variants={itemVariants}
              >
                Connect with street dogs in your community. Track their health, report incidents,
                and help us build a safer world for our four-legged friends.
              </motion.p>

              {/* Quick Action Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 mb-12"
                variants={itemVariants}
              >
                <Button
                  icon={QrCode}
                  size="lg"
                  className="group"
                  onClick={onScanQR}
                  withPawRipple
                >
                  <motion.span
                    animate="animate"
                    variants={{
                      animate: {
                        scale: [1, 1.05, 1],
                        transition: {
                          duration: 2,
                          repeat: Infinity,
                        },
                      },
                    }}
                  >
                    Scan QR Code
                  </motion.span>
                </Button>

                <Button
                  icon={AlertTriangle}
                  variant="secondary"
                  size="lg"
                  onClick={onReportIncident}
                  withPawRipple
                >
                  Report a problem — fast
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Hero Visual/Stats */}
          <motion.div className="relative" variants={itemVariants}>
            <div className="grid grid-cols-2 gap-6 mb-16">
              <Card className="text-center" hover withGlow delay={0.1}>
                <motion.div
                  className="w-16 h-16 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center mx-auto mb-4"
                  variants={floatingVariants}
                  animate="animate"
                >
                  <QrCode className="w-8 h-8 text-teal-600 dark:text-teal-400" />
                </motion.div>
                <motion.h3
                  className="text-2xl font-bold text-slate-900 dark:text-white mb-2"
                  animate="animate"
                  variants={{
                    animate: {
                      scale: [1, 1.05, 1],
                      transition: { duration: 2, repeat: Infinity },
                    },
                  }}
                >
                  1,247
                </motion.h3>
                <p className="text-slate-600 dark:text-slate-300">Dogs Tracked</p>
              </Card>

              <Card className="text-center" hover withGlow delay={0.2}>
                <motion.div
                  className="w-16 h-16 bg-coral-100 dark:bg-coral-900 rounded-full flex items-center justify-center mx-auto mb-4"
                  variants={floatingVariants}
                  animate="animate"
                >
                  <MapPin className="w-8 h-8 text-coral-600 dark:text-coral-400" />
                </motion.div>
                <motion.h3
                  className="text-2xl font-bold text-slate-900 dark:text-white mb-2"
                  animate="animate"
                  variants={{
                    animate: {
                      scale: [1, 1.05, 1],
                      transition: { duration: 2, repeat: Infinity, delay: 0.3 },
                    },
                  }}
                >
                  89
                </motion.h3>
                <p className="text-slate-600 dark:text-slate-300">Adopted This Month</p>
              </Card>

              <Card className="text-center" hover withGlow delay={0.3}>
                <motion.div
                  className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4"
                  variants={floatingVariants}
                  animate="animate"
                >
                  <motion.div
                    className="text-green-600 dark:text-green-400 font-bold flex items-center justify-center text-2xl"
                    animate="animate"
                    variants={{
                      animate: {
                        rotate: [0, 10, -10, 0],
                        transition: { duration: 1, repeat: Infinity },
                      },
                    }}
                  >
                    💉
                  </motion.div>
                </motion.div>
                <motion.h3
                  className="text-2xl font-bold text-slate-900 dark:text-white mb-2"
                  animate="animate"
                  variants={{
                    animate: {
                      scale: [1, 1.05, 1],
                      transition: { duration: 2, repeat: Infinity, delay: 0.6 },
                    },
                  }}
                >
                  2,891
                </motion.h3>
                <p className="text-slate-600 dark:text-slate-300">Vaccinations Given</p>
              </Card>

              <Card className="text-center" hover withGlow delay={0.4}>
                <motion.div
                  className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4"
                  variants={floatingVariants}
                  animate="animate"
                >
                  <motion.div
                    className="text-purple-600 dark:text-purple-400 font-bold flex items-center justify-center text-2xl"
                    animate="animate"
                    variants={{
                      animate: {
                        scale: [1, 1.2, 1],
                        transition: { duration: 1.5, repeat: Infinity },
                      },
                    }}
                  >
                    🩹
                  </motion.div>
                </motion.div>
                <motion.h3
                  className="text-2xl font-bold text-slate-900 dark:text-white mb-2"
                  animate="animate"
                  variants={{
                    animate: {
                      scale: [1, 1.05, 1],
                      transition: { duration: 2, repeat: Infinity, delay: 0.9 },
                    },
                  }}
                >
                  156
                </motion.h3>
                <p className="text-slate-600 dark:text-slate-300">Rescues This Week</p>
              </Card>
            </div>

            {/* Floating donate CTA */}
            <motion.div
              className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-sm z-10"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, type: 'spring', stiffness: 200 }}
            >
              <Card className="bg-gradient-to-r from-teal-500 to-coral-500 text-white text-center p-4" withGlow>
                <motion.p
                  className="text-sm font-medium mb-2"
                  animate="animate"
                  variants={{
                    animate: {
                      scale: [1, 1.02, 1],
                      transition: { duration: 2, repeat: Infinity },
                    },
                  }}
                >
                  Sponsor a vaccine — ₹500
                </motion.p>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-bone-50 dark:hover:bg-slate-700 border-white"
                  onClick={() => window.dispatchEvent(new CustomEvent('openDonationForm', { detail: { amount: 500 } }))}
                  withPawRipple
                >
                  <motion.span
                    animate="animate"
                    variants={{
                      animate: {
                        scale: [1, 1.05, 1],
                        transition: { duration: 1.5, repeat: Infinity },
                      },
                    }}
                  >
                    Donate Now
                  </motion.span>
                </Button>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};