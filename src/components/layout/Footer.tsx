import { Link } from 'react-router-dom';
import { FaInstagram, FaWeibo } from 'react-icons/fa6';
import { SiXiaohongshu } from 'react-icons/si';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-serif text-2xl font-bold text-gold-500 mb-4">LUMIÈRE</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              用镜头捕捉光影，定格每一个不可复制的瞬间。
              致力于提供高品质的摄影服务，让每一张照片都成为艺术品。
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium tracking-wider uppercase mb-6 text-white/80">导航</h4>
            <div className="flex flex-col gap-3">
              {[
                { to: '/', label: '首页' },
                { to: '/gallery', label: '作品画廊' },
                { to: '/about', label: '关于我' },
                { to: '/services', label: '服务与价格' },
                { to: '/blog', label: '摄影博客' },
                { to: '/contact', label: '联系我' },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="text-white/40 hover:text-gold-500 text-sm transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium tracking-wider uppercase mb-6 text-white/80">社交媒体</h4>
            <div className="flex gap-4 mb-6">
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
            <p className="text-white/30 text-sm">联系邮箱：hello@lumiere.photo</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">&copy; {new Date().getFullYear()} LUMIÈRE Photography. All rights reserved.</p>
          <p className="text-white/20 text-xs">用光影讲述你的故事</p>
        </div>
      </div>
    </footer>
  );
}
