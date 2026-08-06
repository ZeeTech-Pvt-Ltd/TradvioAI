const highlights = [
  'Customizable dashboard',
  'Speedy real-time alerts',
  'Easy deposits & withdrawals',
  '24/7 reliable user support',
  'Multi-asset diversification',
  'Continuous AI improvement',
];

export default function WhyStandOut() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Video */}
          <video autoPlay muted loop playsInline className="w-full max-w-sm mx-auto lg:max-w-none rounded-2xl min-h-[320px] md:min-h-[400px] object-cover">
            <source src="https://tradvio.com/step-4-plug-in.mp4" type="video/mp4" />
          </video>

          {/* Right: Content */}
          <div>
            <span className="section-badge mb-5">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark mt-4 mb-6 leading-[1.15]">
              Why Tradvio AI <span className="text-brand-accent">Stands Out</span>
            </h2>
            <p className="text-brand-muted leading-relaxed text-lg mb-6">
              Our platform is designed for smooth performance across devices. This allows users to trade anytime with a stable internet connection.
            </p>
            <p className="text-brand-muted leading-relaxed text-lg mb-8">
              It has <strong className="text-brand-dark">no registration fees, hidden charges, or commissions</strong>. Beginners can invest with smaller capital to avoid heavy risks.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-brand-muted group">
                  <div className="w-6 h-6 rounded-lg bg-brand-accent/10 flex items-center justify-center shrink-0 group-hover:bg-brand-accent transition-colors">
                    <svg className="w-3.5 h-3.5 text-brand-accent group-hover:text-white transition-colors" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
