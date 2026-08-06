import { Link } from 'react-router-dom';
import { useModal } from '../ModalContext';
import SEO from './SEO';

const pillars = [
  { title: 'Partnership Approach', desc: 'We work closely with you to foster a collaborative environment, ensuring your success is our priority.' },
  { title: 'Sustainable Growth', desc: 'We promote sustainable growth by focusing on long-term financial health rather than short-term gains.' },
  { title: 'Client Empowerment', desc: 'We help businesses take control of their financial future through tailored, data-driven strategies.' },
  { title: 'Industry Adaptability', desc: 'We remain at the forefront of industry changes, ensuring our clients are always prepared.' },
];

export default function AboutPage() {
  const { openModal } = useModal();

  return (
    <div className="bg-white">
      <SEO title="About Us" description="At Tradvio AI, we are on a mission to make advanced artificial intelligence practical, accessible, and transformative for businesses and traders around the world." />
      {/* Hero */}
      <section className="bg-brand-primary py-16 md:py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-3xl mx-auto px-5 relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mb-5">
            About <span className="text-brand-accent">Tradvio AI</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            We're on a mission to make advanced artificial intelligence practical, accessible, and transformative for traders and businesses worldwide.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-dark leading-[1.12] mb-6">
                Empowering every business with{' '}
                <span className="text-brand-accent">intelligent AI</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-8">
                We envision a future where AI empowers every individual and business to achieve more — with confidence, clarity, and creativity.
              </p>
              <div className="space-y-3">
                {pillars.map((item) => (
                  <div key={item.title} className="flex gap-3 p-4 rounded-xl bg-brand-light/50 border border-transparent hover:border-brand-accent/10 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-brand-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-brand-accent" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-dark text-sm">{item.title}</h3>
                      <p className="text-xs text-brand-muted leading-relaxed mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop&auto=format"
              alt="Team collaboration"
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Join the Journey */}
      <section className="py-16 md:py-20 bg-brand-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-3xl mx-auto px-5 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-[1.12] mb-6">
            AI that amplifies <span className="text-brand-accent">human potential</span>
          </h2>
          <div className="space-y-4 text-white/70 leading-relaxed">
            <p>Founded by technology innovators, data scientists, and strategic thinkers, Tradvio AI was built on one belief: that AI should amplify human potential — not replace it.</p>
            <p>We blend state-of-the-art machine learning with real-world insights to deliver solutions that are powerful, usable, and ethical.</p>
            <p className="text-lg font-semibold text-white pt-4">Let's build the future together — smarter, faster, and better.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark leading-[1.12] mb-4">Ready to get started?</h2>
          <p className="text-brand-muted mb-8">Join thousands of traders using Tradvio AI to make smarter trading decisions.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={openModal}
              className="inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-brand-primary transition-colors shadow-lg shadow-brand-accent/20 cursor-pointer">
              Get started free
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
            <Link to="/" className="inline-flex items-center gap-2 bg-white text-brand-primary font-semibold px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-brand-accent transition-colors">
              Explore Platform
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
