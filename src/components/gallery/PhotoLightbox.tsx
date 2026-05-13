import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import type { Photo } from '../../data/photos';

interface Props {
  photos: Photo[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function PhotoLightbox({ photos, index, onClose, onPrev, onNext }: Props) {
  const photo = photos[index];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-dark-950/95 flex items-center justify-center"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/60 hover:text-white text-3xl z-10 transition-colors"
          aria-label="Close"
        >
          <HiX />
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-4 md:left-8 text-white/60 hover:text-white text-4xl z-10 transition-colors"
          aria-label="Previous"
        >
          <HiChevronLeft />
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-4 md:right-8 text-white/60 hover:text-white text-4xl z-10 transition-colors"
          aria-label="Next"
        >
          <HiChevronRight />
        </button>

        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="max-w-[90vw] max-h-[85vh]"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={photo.src.replace('w=800', 'w=1600')}
            alt={photo.alt}
            className="max-w-full max-h-[85vh] object-contain"
          />
          <div className="mt-4 text-center">
            <p className="text-white/80 text-sm">{photo.alt}</p>
            <p className="text-gold-500 text-xs tracking-wider uppercase mt-1">{photo.category}</p>
            <p className="text-white/30 text-xs mt-2">{index + 1} / {photos.length}</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
