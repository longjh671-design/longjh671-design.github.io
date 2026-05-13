import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../ui/SectionTitle';

const featured = [
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600', alt: 'Wedding', title: '婚礼纪实', category: '婚礼' },
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600', alt: 'Portrait', title: '情绪肖像', category: '肖像' },
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', alt: 'Landscape', title: '山河远阔', category: '风光' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function FeaturedWorks() {
  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <SectionTitle>精选作品</SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((work, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="group relative overflow-hidden cursor-pointer aspect-[3/4]"
          >
            <img
              src={work.src}
              alt={work.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-gold-500 text-xs tracking-wider uppercase mb-1">{work.category}</p>
              <h3 className="text-white text-xl font-serif">{work.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 text-gold-500 text-sm tracking-wider uppercase hover:text-gold-400 transition-colors"
        >
          查看全部作品 <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
