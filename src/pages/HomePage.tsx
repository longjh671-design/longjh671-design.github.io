import PageTransition from '../components/ui/PageTransition';
import HeroSection from '../components/home/HeroSection';
import FeaturedWorks from '../components/home/FeaturedWorks';
import CTASection from '../components/home/CTASection';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCamera, FaHeart, FaStar } from 'react-icons/fa6';

const stats = [
  { icon: FaCamera, value: '500+', label: '拍摄场次' },
  { icon: FaHeart, value: '200+', label: '满意客户' },
  { icon: FaStar, value: '8年', label: '从业经验' },
];

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />

      {/* Stats */}
      <section className="py-16 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <stat.icon className="text-gold-500 text-2xl mx-auto mb-3" />
              <div className="font-serif text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <FeaturedWorks />

      {/* Services preview */}
      <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold-500 text-sm tracking-[0.2em] uppercase mb-4">Services</p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              为每一个重要时刻
              <br />
              <span className="text-gradient">量身定制</span>
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              从婚礼到商业拍摄，从个人写真到环球旅拍，
              每一次快门的按下，都是对美学的极致追求。
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-gold-500 text-sm tracking-wider uppercase hover:text-gold-400 transition-colors"
            >
              了解服务详情 <span aria-hidden="true">&rarr;</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
              alt=""
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-dark-900 border border-gold-500/20 p-6 hidden md:block">
              <p className="font-serif text-4xl font-bold text-gold-500">01</p>
              <p className="text-white/60 text-sm tracking-wider uppercase mt-1">Fine Art</p>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
}
