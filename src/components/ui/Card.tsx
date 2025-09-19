import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  withGlow?: boolean;
  delay?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  onClick,
  withGlow = false,
  delay = 0
}) => {
  const baseClasses = 'bg-white dark:bg-slate-800 rounded-3xl shadow-soft border border-bone-200 dark:border-slate-700 p-6 transition-colors';
  const hoverClasses = hover ? 'cursor-pointer' : '';
  const glowClasses = withGlow ? 'hover:shadow-glow-teal' : '';
  
  return (
    <motion.div 
      className={`${baseClasses} ${hoverClasses} ${glowClasses} ${className}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        type: 'spring',
        stiffness: 300,
        damping: 30,
        delay 
      }}
      whileHover={hover ? { 
        y: -5,
        scale: 1.02,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        transition: { type: 'spring', stiffness: 400, damping: 17 }
      } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
    >
      {children}
    </motion.div>
  );
};