import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'paw' | 'tail' | 'dots' | 'pawWalk';
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  className = '',
  type = 'paw'
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  if (type === 'pawWalk') {
    return (
      <div className={`relative w-full h-20 overflow-hidden ${className}`}>
        <motion.div
          className="absolute top-1/2 transform -translate-y-1/2"
          animate={{
            x: ['-120px', 'calc(100vw + 120px)'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <div className="flex space-x-6">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="text-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              >
                🐾
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-golden-yellow-500 font-medium text-sm"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Following the paw prints...
        </motion.div>
      </div>
    );
  }

  if (type === 'tail') {
    return (
      <div className={`${sizes[size]} ${className}`}>
        <motion.div
          className="w-full h-1 bg-teal-500 rounded-full origin-left"
          animate={{
            rotate: [-15, 15, -15],
            scaleX: [1, 1.2, 1],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    );
  }

  if (type === 'dots') {
    return (
      <div className={`flex space-x-1 ${className}`}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 bg-teal-500 rounded-full"
            animate={{
              y: [0, -10, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
    );
  }

  // Default paw spinner
  return (
    <div className={`${sizes[size]} ${className}`}>
      <div className="relative">
        <motion.div
          className="w-full h-full rounded-full border-4 border-teal-200 border-t-teal-500"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
          }}
        >
          <div className="text-teal-500 text-xs">🐾</div>
        </motion.div>
      </div>
    </div>
  );
};