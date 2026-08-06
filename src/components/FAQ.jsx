import { useState } from 'react';

const faqs = [
  {
    q: 'What is Tradvio and how does it work?',
    a: 'Tradvio AI is an AI-powered investment system. It uses advanced algorithms and artificial intelligence to perform analysis and trading actions. Also, it automates processes, provides real-time alerts, and helps users make informed plans. Users can invest in multiple assets for portfolio diversification.',
  },
  {
    q: 'Does Tradvio AI work for beginners?',
    a: 'Yes, it is designed for traders of all experience levels. It has a user-friendly dashboard, automated features, customizable alerts, and guided tools. They make it easy for beginners to start trading while also offering advanced options for experienced traders.',
  },
  {
    q: 'Can I use Tradvio AI on different devices?',
    a: 'Yes, it is a web-based platform that works smoothly across smartphones, tablets, and laptops or PCs. Users can access the platform from any browser with a stable internet connection. Our platform allows flexible trading on the go.',
  },
  {
    q: 'Does Tradvio AI perform complete chart analysis?',
    a: 'Our system allows users to upload their own chart screenshots and uses AI-driven technical analysis. It spots trends, patterns, support and resistance levels, and possible entry/exit points. This helps traders gain clear, data-driven insights quickly and consistently.',
  },
  {
    q: 'Is trading with Tradvio AI risk-free?',
    a: 'Trading always involves financial risks. While Tradvio AI provides risk-management tools, scenario simulations, and market insights, they help reduce uncertainty. However, sudden market movements or poor trading decisions can still lead to losses. Users are encouraged to trade responsibly and understand the risks involved.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-accent uppercase tracking-wider mb-4"><span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />Got Questions?</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark mt-4 leading-[1.15]">
            Frequently Asked{' '}
            <span className="text-brand-accent">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`faq-item rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-brand-accent/30 bg-brand-light/30 shadow-lg shadow-brand-accent/5'
                    : 'border-gray-100 bg-white hover:border-brand-accent/20 hover:shadow-md'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center gap-4 px-6 py-5 text-left group"
                >
                  {/* Question number */}
                  <span className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                    isOpen ? 'bg-brand-accent text-white' : 'bg-brand-light text-brand-accent group-hover:bg-brand-accent/15'
                  }`}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={`flex-1 font-semibold text-base transition-colors ${
                    isOpen ? 'text-brand-dark' : 'text-brand-dark'
                  }`}>
                    {faq.q}
                  </span>
                  <svg
                    className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                      isOpen ? 'text-brand-accent rotate-45' : 'text-brand-muted'
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pl-14 sm:pl-[72px] animate-in">
                    <p className="text-brand-muted leading-relaxed text-sm">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom help */}
        <div className="text-center mt-12 p-6 rounded-2xl bg-brand-light/50 border border-brand-accent/10">
          <p className="text-brand-muted text-sm">
            Still have questions?{' '}
            <a href="#replain-link" className="text-brand-accent font-semibold hover:underline">
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
