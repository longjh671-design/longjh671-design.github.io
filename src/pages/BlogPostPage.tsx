import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import PageTransition from '../components/ui/PageTransition';
import { blogPosts } from '../data/blogPosts';
import { HiArrowLeft } from 'react-icons/hi';
import post1 from '../data/blog/post-1.md?raw';
import post2 from '../data/blog/post-2.md?raw';
import post3 from '../data/blog/post-3.md?raw';

const postContentMap: Record<string, string> = {
  'post-1.md': post1,
  'post-2.md': post2,
  'post-3.md': post3,
};

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <PageTransition>
        <div className="pt-32 pb-24 px-6 text-center">
          <h1 className="font-serif text-3xl text-white mb-4">文章未找到</h1>
          <Link to="/blog" className="text-gold-500 hover:text-gold-400 transition-colors">&larr; 返回博客</Link>
        </div>
      </PageTransition>
    );
  }

  const content = postContentMap[post.file] || '*文章加载失败*';

  return (
    <PageTransition>
      <article className="pt-32 pb-24 px-6 max-w-3xl mx-auto">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-white/40 hover:text-gold-500 text-sm transition-colors mb-8"
        >
          <HiArrowLeft /> 返回博客
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-gold-500 text-xs tracking-wider uppercase">{post.category}</span>
            <span className="text-white/20 text-xs">{post.date}</span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-white/50 text-lg leading-relaxed">{post.excerpt}</p>
        </div>

        <div className="mb-10">
          <img
            src={post.cover}
            alt={post.title}
            className="w-full aspect-[16/9] object-cover"
          />
        </div>

        <ReactMarkdown
          components={{
            h1: ({ children }) => <h1 className="font-serif text-3xl font-bold text-white mt-12 mb-6">{children}</h1>,
            h2: ({ children }) => <h2 className="font-serif text-2xl font-bold text-white mt-10 mb-4">{children}</h2>,
            h3: ({ children }) => <h3 className="font-serif text-xl font-semibold text-white mt-8 mb-3">{children}</h3>,
            p: ({ children }) => <p className="text-white/60 leading-relaxed mb-5">{children}</p>,
            ul: ({ children }) => <ul className="list-disc pl-6 text-white/60 space-y-2 mb-5">{children}</ul>,
            ol: ({ children }) => <ol className="list-decimal pl-6 text-white/60 space-y-2 mb-5">{children}</ol>,
            li: ({ children }) => <li className="pl-1">{children}</li>,
            strong: ({ children }) => <strong className="text-white/80 font-semibold">{children}</strong>,
            blockquote: ({ children }) => (
              <blockquote className="border-l-2 border-gold-500 pl-6 italic text-white/50 my-8 text-lg">
                {children}
              </blockquote>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </article>
    </PageTransition>
  );
}
