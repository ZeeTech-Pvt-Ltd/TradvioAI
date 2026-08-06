import SEO from './SEO';
const sections = [
  {
    title: 'Acceptance of Terms',
    content: 'By using tradvioai.com, you confirm that you have read, understood, and agree to be bound by these Terms and Conditions as well as our Privacy Policy. These terms apply to all visitors, users, and anyone accessing our website or services.',
  },
  {
    title: 'Use of the Website',
    content: 'You must be at least 18 years old or the legal age of majority in your jurisdiction to use this website. The website may only be used for lawful purposes and in compliance with all applicable laws. You must not use the site in any way that could damage, disable, or impair its functionality.',
  },
  {
    title: 'Risk Disclaimer',
    content: 'Trading in financial markets involves significant risk. All information on this website is for informational and educational purposes only and does not constitute financial, investment, or trading advice. Tradvio AI does not guarantee profits or specific outcomes. You are solely responsible for any investment or trading decisions made based on the information provided. You should consult a licensed financial advisor before making investment decisions.',
  },
  {
    title: 'Limitation of Liability',
    content: 'To the fullest extent permitted by law, Tradvio AI, its affiliates, partners, and employees shall not be liable for any direct, indirect, incidental, or consequential damages resulting from your use of the website or services. We are not responsible for errors, interruptions, or inaccuracies in the content. Your sole remedy for dissatisfaction is to stop using the website or services.',
  },
  {
    title: 'Third-Party Links',
    content: 'Our website may contain links to third-party sites not operated by Tradvio AI. We do not control or assume responsibility for the content, policies, or practices of those external sites. We encourage you to review the terms and policies of any third-party sites you visit.',
  },
  {
    title: 'Account Responsibility',
    content: 'If you create an account, you are responsible for maintaining the confidentiality of your login information. You accept responsibility for all activities that occur under your account. Tradvio AI reserves the right to terminate accounts or deny access at its discretion.',
  },
  {
    title: 'Termination',
    content: 'Tradvio AI may suspend or terminate access to the website at any time without prior notice if you violate these terms or engage in unlawful or fraudulent activity.',
  },
  {
    title: 'Changes to the Terms',
    content: 'These terms may be revised or updated at any time. Changes take effect immediately upon posting on this page. Your continued use of the website constitutes acceptance of the updated terms.',
  },
  {
    title: 'Governing Law',
    content: 'These terms are governed by the laws of the jurisdiction in which Tradvio AI operates. You submit to the exclusive jurisdiction of the courts in that jurisdiction for any dispute resolution.',
  },
];

export default function TermsPage() {
  return (
    <div className="bg-white">
      <SEO title="Terms &amp; Conditions" description="Read the Terms and Conditions for using Tradvio AI. By using our services, you agree to these terms." />
      {/* Hero */}
      <section className="bg-brand-primary py-16 md:py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-5xl mx-auto px-5 relative z-10">
          <span className="inline-block text-sm font-semibold text-brand-accent uppercase tracking-wider mb-3">
            Legal
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mb-4">
            Terms & Conditions
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            By accessing or using our website and services, you agree to be bound by these Terms and Conditions.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <p className="text-brand-muted leading-relaxed mb-12">
            Welcome to Tradvio AI. By accessing or using our website and services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please stop using the site immediately.
          </p>

          {sections.map((s) => (
            <div key={s.title} className="mb-10">
              <h2 className="text-lg font-bold text-brand-dark mb-2">{s.title}</h2>
              <p className="text-brand-muted leading-relaxed">{s.content}</p>
            </div>
          ))}

          {/* Contact */}
          <div className="mt-14 p-6 bg-brand-light/60 rounded-2xl">
            <h2 className="text-lg font-bold text-brand-dark mb-2">Contact Us</h2>
            <p className="text-brand-muted leading-relaxed">
              If you have questions about these Terms & Conditions, contact us at{' '}
              <a href="mailto:support@tradvioai.com" className="text-brand-accent hover:underline font-semibold">support@tradvioai.com</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
