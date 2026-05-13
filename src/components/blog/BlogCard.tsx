import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { BlogPost } from '../../data/blogPosts';

interface Props {
  post: BlogPost;
  index: number;
}

export default function BlogCard({ post, index }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.08 }}
    >
      <Link to={`/blog/${post.slug}`} className="group block">
        <div className="overflow-hidden mb-5 aspect-[16/10]">
          <img
            src={post.cover}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-gold-500 text-xs tracking-wider uppercase">{post.category}</span>
          <span className="text-white/20 text-xs">{post.date}</span>
        </div>
        <h3 className="font-serif text-xl text-white group-hover:text-gold-500 transition-colors duration-300 mb-2">
          {post.title}
        </h3>
        <p className="text-white/40 text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
      </Link>
    </motion.article>
  );
}
