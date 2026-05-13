import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import AnimatedText from '../components/ui/AnimatedText';
import { FaCamera, FaAward, FaQuoteLeft } from 'react-icons/fa6';

const timeline = [
  { year: '2016', title: '拿起相机', desc: '第一次接触摄影，被光影的魅力深深吸引。' },
  { year: '2018', title: '专业进修', desc: '赴纽约视觉艺术学院进修摄影专业课程。' },
  { year: '2020', title: '成立工作室', desc: '创立 LUMIÈRE 摄影工作室，开始商业摄影之路。' },
  { year: '2022', title: '国际奖项', desc: '作品入选 IPA 国际摄影奖专业组决赛。' },
  { year: '2024', title: '环球拍摄', desc: '受邀前往12个国家进行婚礼和商业拍摄。' },
];

const gear = [
  { name: 'Leica M11', desc: '街拍 & 日常创作' },
  { name: 'Canon EOS R5', desc: '主力工作机身' },
  { name: 'RF 50mm f/1.2L', desc: '人像镜头' },
  { name: 'RF 24-70mm f/2.8L', desc: '全能变焦' },
  { name: 'Profoto A10', desc: '闪光灯系统' },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24">
        {/* Hero */}
        <section className="px-6 max-w-7xl mx-auto mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Photographer"
                className="w-full aspect-[3/4] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-dark-900 border border-gold-500/20 p-8 hidden md:block">
                <FaQuoteLeft className="text-gold-500 text-2xl mb-3" />
                <p className="text-white/70 text-sm italic leading-relaxed max-w-48">
                  摄影是光影的诗，每一次快门都是对时间的深情告白。
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-gold-500 text-sm tracking-[0.2em] uppercase mb-4">About Me</p>
              <AnimatedText
                text="光影背后的故事"
                as="h1"
                className="font-serif text-3xl md:text-5xl font-bold text-white mb-8"
              />
              <div className="space-y-4 text-white/50 leading-relaxed">
                <p>
                  你好，我是 LUMIÈRE 的创始人兼首席摄影师。八年来，我用镜头记录了数百个动人故事——
                  从温馨的婚礼到激动人心的商业活动，从静谧的个人写真到壮阔的环球旅拍。
                </p>
                <p>
                  我的摄影哲学很简单：每一张照片都应该是一幅独立的艺术作品。我追求自然光下的真实情感，
                  追求构图中的几何美学，更追求与每一位客户之间建立真挚的连接。
                </p>
                <p>
                  我相信，最好的照片诞生于技术与情感的完美交汇点。让我用镜头，为你的故事留下永恒的注脚。
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 px-6 max-w-4xl mx-auto border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">摄影旅程</h2>
            <p className="text-white/40">从爱好者到专业摄影师的成长之路</p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold-500/20 -translate-x-1/2" />

            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-start mb-12 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row pl-12 md:pl-0`}
              >
                <div className={`hidden md:block w-1/2 ${i % 2 === 0 ? 'pr-16 text-right' : 'pl-16'}`}>
                  <div className={`${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <span className="font-serif text-3xl font-bold text-gold-500">{item.year}</span>
                    <h3 className="text-white text-lg font-medium mt-1">{item.title}</h3>
                    <p className="text-white/40 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
                <div className="absolute left-[13px] md:left-1/2 w-3 h-3 bg-gold-500 rounded-full -translate-x-1/2 mt-2 border-2 border-dark-950" />
                <div className="md:hidden pl-6">
                  <span className="font-serif text-2xl font-bold text-gold-500">{item.year}</span>
                  <h3 className="text-white text-lg font-medium mt-1">{item.title}</h3>
                  <p className="text-white/40 text-sm mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gear */}
        <section className="py-24 px-6 max-w-4xl mx-auto border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <FaCamera className="text-gold-500 text-3xl mx-auto mb-4" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">摄影装备</h2>
            <p className="text-white/40">工欲善其事，必先利其器</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gear.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="border border-white/5 p-6 hover:border-gold-500/20 transition-colors duration-300"
              >
                <h3 className="text-white font-medium mb-1">{item.name}</h3>
                <p className="text-white/40 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section className="py-24 px-6 max-w-4xl mx-auto border-t border-white/5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaAward className="text-gold-500 text-3xl mx-auto mb-4" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">荣誉 & 奖项</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                { award: 'IPA 国际摄影奖', year: '2022', cat: '专业组·人像' },
                { award: 'WPPI 婚礼摄影', year: '2023', cat: '金奖' },
                { award: 'PX3 巴黎摄影奖', year: '2024', cat: '商业摄影·银奖' },
              ].map((a, i) => (
                <div key={i}>
                  <p className="font-serif text-4xl font-bold text-gold-500 mb-2">{a.year}</p>
                  <p className="text-white font-medium">{a.award}</p>
                  <p className="text-white/40 text-sm mt-1">{a.cat}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      </div>
    </PageTransition>
  );
}
