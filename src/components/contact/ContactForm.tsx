import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', service: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
      >
        <div className="text-5xl mb-6">&#10003;</div>
        <h3 className="font-serif text-2xl text-white mb-3">感谢你的来信</h3>
        <p className="text-white/50">我已收到你的信息，将在24小时内回复。</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white/60 text-sm mb-2 tracking-wider uppercase">姓名 *</label>
          <input
            required
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-dark-800 border border-white/10 px-4 py-3 text-white text-sm focus:border-gold-500/50 focus:outline-none transition-colors"
            placeholder="你的名字"
          />
        </div>
        <div>
          <label className="block text-white/60 text-sm mb-2 tracking-wider uppercase">邮箱 *</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-dark-800 border border-white/10 px-4 py-3 text-white text-sm focus:border-gold-500/50 focus:outline-none transition-colors"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white/60 text-sm mb-2 tracking-wider uppercase">电话</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-dark-800 border border-white/10 px-4 py-3 text-white text-sm focus:border-gold-500/50 focus:outline-none transition-colors"
            placeholder="+86"
          />
        </div>
        <div>
          <label className="block text-white/60 text-sm mb-2 tracking-wider uppercase">需求类型</label>
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full bg-dark-800 border border-white/10 px-4 py-3 text-white/80 text-sm focus:border-gold-500/50 focus:outline-none transition-colors"
          >
            <option value="">选择服务类型</option>
            <option value="wedding">婚礼跟拍</option>
            <option value="portrait">个人写真</option>
            <option value="commercial">商业摄影</option>
            <option value="architecture">建筑空间</option>
            <option value="video">短片拍摄</option>
            <option value="travel">婚纱旅拍</option>
            <option value="other">其他</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-white/60 text-sm mb-2 tracking-wider uppercase">你的想法 *</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full bg-dark-800 border border-white/10 px-4 py-3 text-white text-sm focus:border-gold-500/50 focus:outline-none transition-colors resize-none"
          placeholder="描述你的拍摄需求、时间、地点..."
        />
      </div>

      <button
        type="submit"
        className="w-full md:w-auto px-12 py-4 bg-gold-500 text-dark-950 text-sm font-medium tracking-wider uppercase hover:bg-gold-400 transition-all duration-300"
      >
        发送消息
      </button>
    </form>
  );
}
