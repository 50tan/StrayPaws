import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (theme === 'dark' || (!theme && systemPrefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-12 h-12 rounded-full bg-bone-200 dark:bg-slate-700 flex items-center justify-center transition-colors hover:bg-bone-300 dark:hover:bg-slate-600"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <AnimatePresence mode="wait">
        {isDark ? (
          <motion.div
            key="moon"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Moon className="w-5 h-5 text-slate-300" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3 }}
          >
            {/* Dog bone shape for light mode */}
            <div className="w-7 h-4 relative">
              <div className="absolute inset-0 bg-golden-yellow-500 rounded-full transform scale-x-150" />
              <div className="absolute left-0 top-1/2 w-2.5 h-2.5 bg-golden-yellow-500 rounded-full transform -translate-y-1/2 -translate-x-1" />
              <div className="absolute right-0 top-1/2 w-2.5 h-2.5 bg-golden-yellow-500 rounded-full transform -translate-y-1/2 translate-x-1" />
              <div className="absolute left-0 top-0 w-1.5 h-1.5 bg-golden-yellow-500 rounded-full transform -translate-x-0.5 -translate-y-0.5" />
              <div className="absolute left-0 bottom-0 w-1.5 h-1.5 bg-golden-yellow-500 rounded-full transform -translate-x-0.5 translate-y-0.5" />
              <div className="absolute right-0 top-0 w-1.5 h-1.5 bg-golden-yellow-500 rounded-full transform translate-x-0.5 -translate-y-0.5" />
              <div className="absolute right-0 bottom-0 w-1.5 h-1.5 bg-golden-yellow-500 rounded-full transform translate-x-0.5 translate-y-0.5" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};