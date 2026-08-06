const pros = [
  'AI-powered market analysis to give clear and actionable insights for smarter trading.',
  'Speedy data processing with automation for quick response to changing markets.',
  'Supports both beginners and experienced traders with an easy-to-use interface.',
  'Real-time market updates and trading signals to help users act at the right moment.',
  'Multi-asset support enabling diversification across various financial markets.',
];

const cons = [
  'AI-based trading carries inherent financial risks that traders should carefully consider.',
  'Unexpected and sudden market fluctuations can negatively impact trading strategies.',
  'Incorrect or poorly timed trading plans may result in partial or complete financial losses.',
  'Inaccurate, delayed, or unreliable data sources can affect the quality of analysis.',
];

export default function ProsCons() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-brand-light/40 to-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-accent uppercase tracking-wider mb-4"><span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />The Tradeoff</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark mt-4 leading-[1.15]">
            Pros & Cons of{' '}
            <span className="text-brand-accent">AI-Based Investments</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Pros */}
          <div className="pro-card glass-card rounded-3xl p-8 md:p-10 shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-green-600">Pros</h3>
                <p className="text-xs text-brand-muted">What you gain</p>
              </div>
            </div>
            <ul className="space-y-4">
              {pros.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-brand-muted leading-relaxed group">
                  <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Cons */}
          <div className="con-card glass-card rounded-3xl p-8 md:p-10 shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-500 flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-red-500">Cons</h3>
                <p className="text-xs text-brand-muted">What to consider</p>
              </div>
            </div>
            <ul className="space-y-4">
              {cons.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-brand-muted leading-relaxed group">
                  <svg className="w-5 h-5 text-red-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
