import SEO from './SEO';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

export default function BlogPage() {
  return (
    <div className="bg-white">
      <SEO title="Blog" description="Expert insights, trading strategies, and the latest updates in AI-powered trading from the Tradvio AI team." />
      {/* Hero */}
      <section className="bg-brand-primary py-16 md:py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-3xl mx-auto px-5 relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mb-4">Blog</h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">Expert insights, trading strategies, and the latest updates in AI-powered trading.</p>
        </div>
      </section>

      {/* Posts */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {blogPosts.map((post, i) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className="text-xs text-brand-muted uppercase tracking-wider">{post.date}</span>
                  <h2 className="text-base font-bold text-brand-dark mt-1.5 mb-2 group-hover:text-brand-accent transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-brand-muted leading-relaxed line-clamp-2">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-accent mt-3 group-hover:gap-2 transition-all">
                    Read More
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
