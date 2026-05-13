import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-950/75 backdrop-blur-sm" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6 max-w-2xl mx-auto"
      >
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">
          准备好记录你的
          <span className="text-gradient">故事</span>了吗？
        </h2>
        <p className="text-white/50 mb-10 leading-relaxed">
          无论是人生最重要的时刻，还是日常中那些值得被记住的片段，
          让我用镜头为你书写属于你的光影故事。
        </p>
        <Link
          to="/contact"
          className="inline-block px-12 py-4 bg-gold-500 text-dark-950 text-sm font-medium tracking-wider uppercase hover:bg-gold-400 transition-all duration-300"
        >
          开始对话
        </Link>
      </motion.div>
    </section>
  );
}
