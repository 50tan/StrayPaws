import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PawPrint {
  id: number;
  x: number;
  y: number;
}

export const CursorTrail: React.FC = () => {
  const [pawPrints, setPawPrints] = useState<PawPrint[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    if (isMobile) {
      return () => window.removeEventListener('resize', checkMobile);
    }

    let lastTime = 0;
    const throttleDelay = 100; // Only create paw print every 100ms

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime < throttleDelay) return;
      lastTime = now;

      const newPawPrint: PawPrint = {
        id: now,
        x: e.clientX,
        y: e.clientY,
      };

      setPawPrints(prev => {
        const updated = [...prev, newPawPrint];
        // Keep only last 5 paw prints for performance
        return updated.slice(-5);
      });

      // Remove paw print after animation
      setTimeout(() => {
        setPawPrints(prev => prev.filter(paw => paw.id !== newPawPrint.id));
      }, 1000);
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', checkMobile);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {pawPrints.map((pawPrint) => (
          <motion.div
            key={pawPrint.id}
            className="absolute text-teal-400/60 text-lg select-none"
            style={{
              left: pawPrint.x - 10,
              top: pawPrint.y - 10,
            }}
            initial={{ 
              scale: 0,
              opacity: 0.8,
              rotate: Math.random() * 360,
            }}
            animate={{ 
              scale: [0, 1, 0.8],
              opacity: [0.8, 0.6, 0],
              rotate: Math.random() * 360 + 180,
            }}
            exit={{ 
              scale: 0,
              opacity: 0,
            }}
            transition={{ 
              duration: 1,
              ease: 'easeOut',
            }}
          >
            🐾
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};