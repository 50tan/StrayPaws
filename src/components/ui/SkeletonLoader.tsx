import React from 'react';
import { motion } from 'framer-motion';

interface SkeletonLoaderProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'card';
  lines?: number;
  width?: string;
  height?: string;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  className = '',
  variant = 'rectangular',
  lines = 1,
  width = '100%',
  height = '1rem'
}) => {
  const baseClasses = 'bg-gradient-to-r from-bone-200 via-bone-300 to-bone-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700';

  const shimmer = {
    initial: { backgroundPosition: '-200% 0' },
    animate: { backgroundPosition: '200% 0' },
  };

  if (variant === 'card') {
    return (
      <div className={`bg-white dark:bg-slate-800 rounded-3xl p-6 border border-bone-200 dark:border-slate-700 ${className}`}>
        <div className="space-y-4">
          <motion.div
            className={`${baseClasses} rounded-2xl h-48 bg-size-200`}
            style={{ backgroundSize: '200% 100%' }}
            variants={shimmer}
            initial="initial"
            animate="animate"
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
          <div className="space-y-2">
            <motion.div
              className={`${baseClasses} rounded-lg h-6 bg-size-200`}
              style={{ backgroundSize: '200% 100%', width: '75%' }}
              variants={shimmer}
              initial="initial"
              animate="animate"
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay: 0.1 }}
            />
            <motion.div
              className={`${baseClasses} rounded-lg h-4 bg-size-200`}
              style={{ backgroundSize: '200% 100%', width: '50%' }}
              variants={shimmer}
              initial="initial"
              animate="animate"
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear', delay: 0.2 }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'circular') {
    return (
      <motion.div
        className={`${baseClasses} rounded-full bg-size-200 ${className}`}
        style={{ 
          backgroundSize: '200% 100%',
          width: width,
          height: height || width 
        }}
        variants={shimmer}
        initial="initial"
        animate="animate"
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
    );
  }

  if (variant === 'text') {
    return (
      <div className={`space-y-2 ${className}`}>
        {Array.from({ length: lines }).map((_, index) => (
          <motion.div
            key={index}
            className={`${baseClasses} rounded-lg bg-size-200`}
            style={{ 
              backgroundSize: '200% 100%',
              height,
              width: index === lines - 1 ? '75%' : width 
            }}
            variants={shimmer}
            initial="initial"
            animate="animate"
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: 'linear',
              delay: index * 0.1 
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className={`${baseClasses} rounded-2xl bg-size-200 ${className}`}
      style={{ 
        backgroundSize: '200% 100%',
        width,
        height 
      }}
      variants={shimmer}
      initial="initial"
      animate="animate"
      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
    />
  );
};