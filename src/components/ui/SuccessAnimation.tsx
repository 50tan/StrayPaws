import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SuccessAnimationProps {
  isVisible: boolean;
  type?: 'adoption' | 'incident' | 'donation' | 'volunteer';
  onComplete?: () => void;
}

export const SuccessAnimation: React.FC<SuccessAnimationProps> = ({
  isVisible,
  type = 'adoption',
  onComplete
}) => {
  const animations = {
    adoption: {
      emoji: '🎉',
      message: 'Application Submitted!',
      confetti: true,
    },
    incident: {
      emoji: '🐾',
      message: 'Reported ✅',
      stamp: true,
    },
    donation: {
      emoji: '❤️',
      message: 'Thank You!',
      hearts: true,
    },
    volunteer: {
      emoji: '🤝',
      message: 'Welcome to the Team!',
      confetti: true,
    },
  };

  const config = animations[type];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-70 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onAnimationComplete={() => {
            setTimeout(() => onComplete?.(), 2000);
          }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
          
          {/* Main Animation */}
          <motion.div
            className="relative z-10 text-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ 
              type: 'spring',
              stiffness: 200,
              damping: 15,
              duration: 0.6 
            }}
          >
            <motion.div
              className="text-8xl mb-4"
              animate={config.stamp ? {
                scale: [0, 1.3, 1],
                rotate: [0, -5, 0],
              } : {
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: config.stamp ? 0.4 : 1,
                repeat: config.stamp ? 0 : Infinity,
                repeatType: 'reverse',
              }}
            >
              {config.emoji}
            </motion.div>
            
            <motion.h2
              className="text-3xl font-bold text-white mb-2"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {config.message}
            </motion.h2>
          </motion.div>

          {/* Confetti Effect */}
          {config.confetti && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-2xl"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  initial={{ 
                    scale: 0,
                    rotate: 0,
                    opacity: 1,
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    rotate: [0, 360, 720],
                    opacity: [1, 1, 0],
                    y: [0, -100, -200],
                  }}
                  transition={{
                    duration: 2,
                    delay: Math.random() * 0.5,
                    ease: 'easeOut',
                  }}
                >
                  {['🎉', '🐾', '❤️', '🎊', '⭐'][Math.floor(Math.random() * 5)]}
                </motion.div>
              ))}
            </div>
          )}

          {/* Hearts Effect */}
          {config.hearts && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-3xl"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  initial={{ 
                    scale: 0,
                    opacity: 1,
                  }}
                  animate={{
                    scale: [0, 1.2, 0],
                    opacity: [1, 0.8, 0],
                    y: [0, -150],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: Math.random() * 0.8,
                    ease: 'easeOut',
                  }}
                >
                  ❤️
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};