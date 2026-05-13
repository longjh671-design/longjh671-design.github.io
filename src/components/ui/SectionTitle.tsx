import { motion } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function SectionTitle({ children, className = '' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${className}`}
    >
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold">
        {children}
      </h2>
      <div className="mt-4 h-[2px] w-16 bg-gold-500" />
    </motion.div>
  );
}
