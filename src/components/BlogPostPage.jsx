import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

export default function BlogPostPage() {
  const { slug } = useParams();
  const currentIndex = blogPosts.findIndex(p => p.slug === slug);
  const post = blogPosts[currentIndex];

  if (!post) {
    return (
      <div className="bg-white min-h-[60vh] flex items-center justify-center">
        <div className="text-center px-5">
          <h1 className="text-2xl font-bold text-brand-dark mb-3">Post Not Found</h1>
          <Link to="/blog" className="text-brand-accent font-semibold hover:underline">Back to Blog</Link>
        </div>
      </div>
    );
  }

  const prevPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const relatedPosts = blogPosts.filter(p => p.slug !== slug).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-5xl mx-auto px-5 py-12 md:py-20 relative z-10">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm transition-colors mb-6">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>
          <span className="block text-sm font-semibold text-brand-accent uppercase tracking-wider mb-3">{post.date}</span>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-[1.2] text-white">{post.title}</h1>
        </div>
      </section>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-5 -mt-8 relative z-10">
        <div className="rounded-2xl overflow-hidden shadow-xl">
          <img src={post.image} alt={post.title} className="w-full object-cover aspect-[16/9] md:aspect-[21/9]" />
        </div>
      </div>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-5">
          {post.sections.map((section, i) => (
            <div key={i} className="mb-10">
              {section.heading && (
                <h2 className="text-xl font-bold text-brand-dark mb-4">{section.heading}</h2>
              )}
              {section.content && (
                <p className="text-brand-muted leading-relaxed mb-4">{section.content}</p>
              )}
              {section.list && (
                <ul className="space-y-2.5 mb-4 bg-brand-light/50 rounded-xl p-5">
                  {section.list.map((item, j) => (
                    <li key={j} className="flex gap-3 text-brand-muted text-sm leading-relaxed">
                      <svg className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Previous / Next Navigation */}
          <div className="mt-14 pt-8 border-t border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevPost ? (
                <Link to={`/blog/${prevPost.slug}`} className="group text-left">
                  <span className="text-xs text-brand-muted uppercase tracking-wider">Previous</span>
                  <p className="text-sm font-semibold text-brand-dark group-hover:text-brand-accent transition-colors mt-1 line-clamp-2">
                    {prevPost.title}
                  </p>
                </Link>
              ) : <div />}
              {nextPost ? (
                <Link to={`/blog/${nextPost.slug}`} className="group text-left sm:text-right">
                  <span className="text-xs text-brand-muted uppercase tracking-wider">Next</span>
                  <p className="text-sm font-semibold text-brand-dark group-hover:text-brand-accent transition-colors mt-1 line-clamp-2">
                    {nextPost.title}
                  </p>
                </Link>
              ) : <div />}
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-12 md:py-16 bg-brand-light/40">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-2xl font-bold text-brand-dark text-center mb-10">Related Posts</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {relatedPosts.map((rp) => (
              <Link
                key={rp.slug}
                to={`/blog/${rp.slug}`}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={rp.image} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <span className="text-xs text-brand-muted uppercase tracking-wider">{rp.date}</span>
                  <h3 className="text-base font-bold text-brand-dark mt-1.5 mb-2 group-hover:text-brand-accent transition-colors leading-snug line-clamp-2">
                    {rp.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-accent group-hover:gap-2 transition-all">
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
