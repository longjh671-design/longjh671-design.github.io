import { motion } from 'framer-motion';

interface Props {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}

export default function GalleryFilter({ categories, active, onChange }: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {categories.map((cat, i) => (
        <motion.button
          key={cat}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => onChange(cat)}
          className={`px-6 py-2 text-sm tracking-wider uppercase transition-all duration-300 border ${
            active === cat
              ? 'border-gold-500 text-gold-500 bg-gold-500/10'
              : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white/80'
          }`}
        >
          {cat}
        </motion.button>
      ))}
    </div>
  );
}
