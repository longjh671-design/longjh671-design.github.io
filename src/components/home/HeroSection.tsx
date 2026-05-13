import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowDown } from 'react-icons/hi';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950/60 via-dark-950/40 to-dark-950" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        <motion.p variants={item} className="text-gold-500 text-sm md:text-base tracking-[0.3em] uppercase mb-6">
          Fine Art Photography
        </motion.p>
        <motion.h1 variants={item} className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight">
          光影之间
          <br />
          <span className="text-gradient">发现永恒</span>
        </motion.h1>
        <motion.p variants={item} className="text-white/50 text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed">
          用镜头捕捉稍纵即逝的光影，将每一个值得铭记的瞬间，转化为永恒的艺术作品。
        </motion.p>
        <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/gallery"
            className="px-10 py-4 bg-gold-500 text-dark-950 text-sm font-medium tracking-wider uppercase hover:bg-gold-400 transition-all duration-300"
          >
            浏览作品
          </Link>
          <Link
            to="/contact"
            className="px-10 py-4 border border-white/20 text-white/70 text-sm font-medium tracking-wider uppercase hover:border-gold-500 hover:text-gold-500 transition-all duration-300"
          >
            预约拍摄
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 animate-bounce"
      >
        <HiArrowDown className="text-2xl" />
      </motion.div>
    </section>
  );
}
