import { useScrollProgress } from '../../hooks/useScrollProgress';
import { motion, useTransform } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export default function ParallaxImage({ children, speed = 0.3, className = '' }: Props) {
  const progress = useScrollProgress();

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div style={{ y: useTransform(() => progress * speed * 100) }}>
        {children}
      </motion.div>
    </div>
  );
}
