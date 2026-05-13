import { useState } from 'react';
import PageTransition from '../components/ui/PageTransition';
import AnimatedText from '../components/ui/AnimatedText';
import GalleryFilter from '../components/gallery/GalleryFilter';
import GalleryGrid from '../components/gallery/GalleryGrid';
import PhotoLightbox from '../components/gallery/PhotoLightbox';
import { photos, categories } from '../data/photos';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === '全部'
    ? photos
    : photos.filter((p) => p.category === activeCategory);

  const lightboxPhotos = filtered;

  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold-500 text-sm tracking-[0.2em] uppercase mb-4">Gallery</p>
          <AnimatedText
            text="作品画廊"
            as="h1"
            className="font-serif text-4xl md:text-6xl font-bold text-white"
          />
        </div>

        <GalleryFilter
          categories={categories}
          active={activeCategory}
          onChange={setActiveCategory}
        />

        <GalleryGrid
          photos={filtered}
          onPhotoClick={(i) => setLightboxIndex(i)}
        />

        {filtered.length === 0 && (
          <p className="text-center text-white/30 py-20">暂无该类别的作品</p>
        )}
      </div>

      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={lightboxPhotos}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + lightboxPhotos.length) % lightboxPhotos.length)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % lightboxPhotos.length)}
        />
      )}
    </PageTransition>
  );
}
