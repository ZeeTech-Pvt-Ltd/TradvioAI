import SEO from './SEO';
const sections = [
  {
    title: 'No Financial Advice',
    content: 'All website content — articles, videos, analysis, market data, charts, indicators, signals, tools, and educational materials — does not constitute financial, investment, legal, tax, or professional advice. Nothing published on this website should be interpreted as a recommendation, solicitation, offer, or endorsement to buy, sell, hold, or trade any financial instrument.',
  },
  {
    title: 'Risk Acknowledgment',
    content: 'Trading and investing in financial markets — including FX, CFDs, cryptocurrencies, stocks, indices, and other derivatives — involves substantial risk and may not be suitable for all individuals. Market conditions can change rapidly and losses may exceed initial investments. Past performance is not indicative of future results.',
  },
  {
    title: 'No Liability',
    content: 'We make no representations, warranties, or guarantees regarding the accuracy, completeness, reliability, timeliness, or suitability of any information on this website. By using this site, you agree that Tradvio AI and its owners, employees, contractors, officers, and partners are not liable for any direct or indirect loss, damage, cost, or expense arising from your use of the site or reliance on its content.',
  },
  {
    title: 'Independent Verification',
    content: 'You are solely responsible for verifying any information before acting on it. Where appropriate, you should seek advice from a licensed financial advisor, tax professional, or legal expert before making any financial decisions.',
  },
  {
    title: 'No Guarantees',
    content: 'We do not guarantee profits, accuracy of data, completeness of information, or uninterrupted access to this website. Technical issues, errors, omissions, delays, or outdated information may occur at any time without notice.',
  },
  {
    title: 'External Links',
    content: 'This website may include links to third-party websites, tools, or services for convenience only. Tradvio AI does not control, endorse, or assume responsibility for the content, accuracy, security, or practices of any external sites.',
  },
  {
    title: 'Your Responsibility',
    content: 'By accessing or using this website, you acknowledge that all investment and trading decisions are made entirely at your own risk and expressly release Tradvio AI from any and all liability for direct or indirect losses or damages resulting from your use of the site.',
  },
];

export default function DisclaimerPage() {
  return (
    <div className="bg-white">
      <SEO title="Disclaimer" description="Read the full disclaimer for Tradvio AI. Understand the risks, limitations, and responsibilities involved in AI-powered trading." />
      {/* Hero */}
      <section className="bg-brand-primary py-16 md:py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-5xl mx-auto px-5 relative z-10">
          <span className="inline-block text-sm font-semibold text-brand-accent uppercase tracking-wider mb-3">
            Legal
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mb-4">
            Disclaimer
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Please read this disclaimer carefully before using our platform.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <p className="text-brand-muted leading-relaxed mb-12">
            The information provided by Tradvio AI, its affiliates, contributors, authors, and partners is for{' '}
            <strong className="text-brand-dark">general informational and educational purposes only</strong>.
          </p>

          {sections.map((s) => (
            <div key={s.title} className="mb-10">
              <h2 className="text-lg font-bold text-brand-dark mb-2">{s.title}</h2>
              <p className="text-brand-muted leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
