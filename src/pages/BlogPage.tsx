import PageTransition from '../components/ui/PageTransition';
import AnimatedText from '../components/ui/AnimatedText';
import BlogCard from '../components/blog/BlogCard';
import { blogPosts } from '../data/blogPosts';

export default function BlogPage() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-gold-500 text-sm tracking-[0.2em] uppercase mb-4">Blog</p>
          <AnimatedText
            text="摄影博客"
            as="h1"
            className="font-serif text-4xl md:text-6xl font-bold text-white"
          />
          <p className="text-white/40 mt-6 max-w-xl mx-auto leading-relaxed">
            分享摄影技巧、拍摄故事与灵感，与你一同探索光影的艺术世界。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
