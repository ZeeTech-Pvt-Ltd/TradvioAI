import { useModal } from '../ModalContext';

const highlights = [
  { icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />, label: 'AI Chart Analysis' },
  { icon: <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />, label: 'Instant Signals' },
  { icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />, label: 'Secure Trading' },
];

export default function Hero() {
  const { openModal } = useModal();

  return (
    <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden bg-brand-primary">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-50"
          poster="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=800&fit=crop&auto=format">
          <source src="https://cdn.pixabay.com/video/2026/01/05/326165_large.mp4" type="video/mp4" />
        </video>
        {/* Single clean overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/80 via-brand-primary/75 to-brand-primary/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-5 text-center">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-1.5 rounded-full text-xs font-semibold text-brand-accent uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            AI-Powered Trading Platform
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight max-w-4xl mx-auto">
            AI-Based Market Analysis<br />
            Precision with{' '}
            <span className="text-brand-accent">Tradvio AI</span>
          </h1>

          <p className="text-base md:text-lg text-white/75 leading-relaxed mt-5 max-w-xl mx-auto">
            Upload chart screenshots for instant AI analysis. Get precise buy/sell signals, pattern detection, and market insights across crypto, stocks, and forex.
          </p>

          {/* CTA */}
          <div className="flex justify-center mt-8">
            <button onClick={openModal}
              className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#007AB5] transition-colors shadow-xl shadow-brand-accent/30 cursor-pointer">
              Get started free
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Highlights */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 mt-12">
            {highlights.map((h) => (
              <div key={h.label} className="flex items-center gap-2.5 text-white/80">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-brand-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {h.icon}
                  </svg>
                </div>
                <span className="text-sm font-medium">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
