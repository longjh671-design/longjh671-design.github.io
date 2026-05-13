import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import AnimatedText from '../components/ui/AnimatedText';
import { services } from '../data/services';
import { FaHeart, FaUser, FaBuilding, FaCamera, FaVideo, FaRing } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: FaHeart,
  user: FaUser,
  building: FaBuilding,
  camera: FaCamera,
  video: FaVideo,
  ring: FaRing,
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-gold-500 text-sm tracking-[0.2em] uppercase mb-4">Services</p>
          <AnimatedText
            text="服务与价格"
            as="h1"
            className="font-serif text-4xl md:text-6xl font-bold text-white"
          />
          <p className="text-white/40 mt-6 max-w-xl mx-auto leading-relaxed">
            无论你需要的是一组精致的个人写真，还是一场盛大婚礼的全程记录，我都将用心为你打造专属的视觉故事。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaCamera;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.06 }}
                className="border border-white/5 p-8 hover:border-gold-500/20 transition-all duration-500 group hover-lift"
              >
                <Icon className="text-gold-500 text-3xl mb-6" />
                <h3 className="text-white text-xl font-serif mb-3">{service.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-6">{service.description}</p>

                <div className="mb-6">
                  <span className="font-serif text-3xl font-bold text-gold-500">{service.price}</span>
                </div>

                <ul className="space-y-2 mb-8">
                  {service.features.map((f, j) => (
                    <li key={j} className="text-white/50 text-sm flex items-start gap-2">
                      <span className="text-gold-500 mt-1 shrink-0">&#8226;</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center p-12 border border-gold-500/10 bg-dark-900/50"
        >
          <h3 className="font-serif text-2xl text-white mb-4">需要定制化的拍摄方案？</h3>
          <p className="text-white/40 mb-8 max-w-lg mx-auto leading-relaxed">
            每一场拍摄都是独一无二的。联系我，让我们一起讨论你的需求，制定最适合的方案。
          </p>
          <Link
            to="/contact"
            className="inline-block px-10 py-3 bg-gold-500 text-dark-950 text-sm font-medium tracking-wider uppercase hover:bg-gold-400 transition-all duration-300"
          >
            咨询定制方案
          </Link>
        </motion.div>
      </div>
    </PageTransition>
  );
}
