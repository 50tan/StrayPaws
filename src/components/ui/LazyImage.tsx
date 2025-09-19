import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SkeletonLoader } from './SkeletonLoader';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  placeholder?: string;
  onLoad?: () => void;
  onError?: () => void;
}

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className = '',
  width,
  height,
  objectFit = 'cover',
  placeholder,
  onLoad,
  onError
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  // Generate WebP source if original is not WebP
  const webpSrc = src.includes('.webp') ? src : src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  const fallbackSrc = src.includes('.webp') ? src.replace('.webp', '.jpg') : src;

  return (
    <div 
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      {!inView ? (
        <SkeletonLoader 
          variant="rectangular" 
          width="100%" 
          height="100%" 
          className="absolute inset-0"
        />
      ) : (
        <>
          {!isLoaded && !hasError && (
            <SkeletonLoader 
              variant="rectangular" 
              width="100%" 
              height="100%" 
              className="absolute inset-0"
            />
          )}
          
          {hasError ? (
            <div className="absolute inset-0 flex items-center justify-center bg-bone-100 dark:bg-slate-700">
              <div className="text-center text-slate-500 dark:text-slate-400">
                <div className="text-4xl mb-2">🐕</div>
                <p className="text-sm">Image not available</p>
              </div>
            </div>
          ) : (
            <picture>
              <source srcSet={webpSrc} type="image/webp" />
              <motion.img
                src={fallbackSrc}
                alt={alt}
                className={`w-full h-full object-${objectFit} ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={handleLoad}
                onError={handleError}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ 
                  opacity: isLoaded ? 1 : 0,
                  scale: isLoaded ? 1 : 1.1 
                }}
                transition={{ 
                  duration: 0.3,
                  ease: 'easeOut'
                }}
                loading="lazy"
                decoding="async"
              />
            </picture>
          )}
        </>
      )}
    </div>
  );
};