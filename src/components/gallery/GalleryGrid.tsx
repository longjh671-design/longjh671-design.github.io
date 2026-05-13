import { motion } from 'framer-motion';
import type { Photo } from '../../data/photos';
import { useState } from 'react';

interface Props {
  photos: Photo[];
  onPhotoClick: (index: number) => void;
}

export default function GalleryGrid({ photos, onPhotoClick }: Props) {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set(prev).add(index));
  };

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {photos.map((photo, i) => (
        <motion.div
          key={`${photo.src}-${i}`}
          layout
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4 }}
          className="break-inside-avoid group cursor-pointer relative overflow-hidden"
          onClick={() => onPhotoClick(i)}
        >
          <div className={`${loadedImages.has(i) ? '' : 'animate-pulse bg-dark-800'}`}>
            <img
              src={photo.src}
              alt={photo.alt}
              className={`w-full h-auto transition-all duration-700 group-hover:scale-105 ${
                loadedImages.has(i) ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => handleImageLoad(i)}
              loading="lazy"
            />
          </div>
          <div className="absolute inset-0 bg-dark-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
            <div>
              <p className="text-gold-500 text-xs tracking-wider uppercase">{photo.category}</p>
              <p className="text-white text-sm mt-1">{photo.alt}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
