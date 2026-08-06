import SEO from './SEO';
import { useModal } from '../ModalContext';

const plans = [
  {
    name: 'Free',
    price: '0',
    period: '/month',
    desc: 'Get started with basic AI chart analysis tools.',
    cta: 'Get Started Free',
    popular: false,
    features: [
      '5 chart analyses per day',
      'Basic buy/sell signals',
      'Single timeframe analysis',
      'Email support',
      'Web access',
    ],
  },
  {
    name: 'Pro',
    price: '19.99',
    period: '/month',
    desc: 'Unlock full AI power for serious traders.',
    cta: 'Start Free Trial',
    popular: true,
    features: [
      'Unlimited chart analyses',
      'Advanced buy/sell signals',
      'Multi-timeframe analysis',
      'Pattern recognition',
      'Risk management tools',
      'Priority support',
      'Mobile & web access',
      'Custom alerts',
    ],
  },
  {
    name: 'Annual',
    price: '99.99',
    period: '/year',
    desc: 'Best value for committed traders.',
    cta: 'Start Free Trial',
    popular: false,
    features: [
      'Everything in Pro',
      'Save 58% vs monthly',
      'Early access to new features',
      'Portfolio diversification tools',
      'Advanced risk analytics',
      'Dedicated account manager',
      'API access',
    ],
  },
];

const faqs = [
  { q: 'Can I switch plans anytime?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.' },
  { q: 'Is there a free trial?', a: 'Yes, both Pro and Annual plans come with a 7-day free trial. No credit card required for the Free plan.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.' },
  { q: 'Can I cancel my subscription?', a: 'Absolutely. You can cancel anytime from your account settings with no cancellation fees.' },
];

export default function PricingPage() {
  const { openModal } = useModal();

  return (
    <div className="bg-white">
      <SEO title="Pricing" description="Simple, transparent pricing for Tradvio AI. Choose the plan that fits your trading style. No hidden fees. Cancel anytime." />
      {/* Hero */}
      <section className="bg-brand-primary py-16 md:py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-3xl mx-auto px-5 relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mb-4">
            Simple, Transparent <span className="text-brand-accent">Pricing</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Choose the plan that fits your trading style. No hidden fees. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div key={plan.name} className={`relative bg-white rounded-2xl border p-8 flex flex-col ${plan.popular ? 'border-brand-accent shadow-xl shadow-brand-accent/10' : 'border-gray-200 shadow-sm'}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-accent text-white text-xs font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}

                <h3 className="text-lg font-bold text-brand-dark">{plan.name}</h3>
                <p className="text-sm text-brand-muted mt-1 mb-6">{plan.desc}</p>

                <div className="mb-6">
                  <span className="text-5xl font-extrabold text-brand-dark">${plan.price}</span>
                  <span className="text-brand-muted text-sm">{plan.period}</span>
                </div>

                <button
                  onClick={openModal}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors mb-8 cursor-pointer ${
                    plan.popular
                      ? 'bg-brand-accent text-white hover:bg-brand-primary shadow-lg shadow-brand-accent/20'
                      : 'bg-brand-light text-brand-dark hover:bg-brand-accent/10 border border-brand-accent/10'
                  }`}
                >
                  {plan.cta}
                </button>

                <ul className="space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-brand-muted">
                      <svg className="w-4 h-4 text-green-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-brand-light/30">
        <div className="max-w-3xl mx-auto px-5">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-semibold text-brand-dark text-sm mb-1">{faq.q}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
