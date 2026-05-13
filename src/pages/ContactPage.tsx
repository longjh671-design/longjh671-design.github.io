import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import AnimatedText from '../components/ui/AnimatedText';
import ContactForm from '../components/contact/ContactForm';
import { FaInstagram, FaWeibo, FaEnvelope, FaPhone, FaLocationDot } from 'react-icons/fa6';
import { SiXiaohongshu } from 'react-icons/si';

const contactInfo = [
  { icon: FaEnvelope, label: '邮箱', value: 'hello@lumiere.photo' },
  { icon: FaPhone, label: '电话', value: '+86 138-0000-0000' },
  { icon: FaLocationDot, label: '所在地', value: '上海 / 北京 / 杭州' },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-gold-500 text-sm tracking-[0.2em] uppercase mb-4">Contact</p>
          <AnimatedText
            text="联系我"
            as="h1"
            className="font-serif text-4xl md:text-6xl font-bold text-white"
          />
          <p className="text-white/40 mt-6 max-w-xl mx-auto leading-relaxed">
            每一段故事都值得被认真对待。告诉我关于你的需求，让我们一起创造值得珍藏的影像。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl text-white mb-8">发送消息</h2>
            <ContactForm />
          </div>

          <div>
            <h2 className="font-serif text-2xl text-white mb-8">联系方式</h2>

            <div className="space-y-6 mb-12">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <item.icon className="text-gold-500 text-lg mt-0.5 shrink-0" />
                  <div>
                    <p className="text-white/40 text-xs tracking-wider uppercase mb-1">{item.label}</p>
                    <p className="text-white/70 text-sm">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <h3 className="text-sm tracking-wider uppercase text-white/60 mb-4">关注我</h3>
            <div className="flex gap-4 mb-8">
              <a href="#" className="text-white/40 hover:text-gold-500 transition-colors text-xl" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="text-white/40 hover:text-gold-500 transition-colors text-xl" aria-label="Weibo">
                <FaWeibo />
              </a>
              <a href="#" className="text-white/40 hover:text-gold-500 transition-colors text-xl" aria-label="Xiaohongshu">
                <SiXiaohongshu />
              </a>
            </div>

            <div className="border border-white/5 p-6 mt-8">
              <h4 className="text-white font-medium mb-2">工作时间</h4>
              <p className="text-white/40 text-sm leading-relaxed">
                周一至周五：9:00 - 18:00
                <br />
                周末：拍摄预约制
                <br />
                回复时间：24小时内
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
