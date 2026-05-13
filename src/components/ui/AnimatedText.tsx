import { motion } from 'framer-motion';

interface Props {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
}

export default function AnimatedText({ text, as: Tag = 'h2', className = '', delay = 0 }: Props) {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 30, rotateX: -40 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
      <Tag className={className}>
        {words.map((word, i) => (
          <motion.span key={i} variants={child} className="inline-block mr-[0.25em]">
            {word}
          </motion.span>
        ))}
      </Tag>
    </motion.div>
  );
}
