import SEO from './SEO';
const sections = [
  {
    title: 'Information We Collect',
    content: 'The personal information requested and the reasons for requesting it will be made clear at the point we ask. If you contact us directly, we may receive your name, email, phone number, and message contents. When you register for an account, we may ask for contact details including your name, company name, address, email, and telephone number.',
  },
  {
    title: 'How We Use Your Information',
    content: 'We use your data to provide and manage our services, improve website performance and user experience, communicate about your account or inquiries, send updates and notifications (you can opt out anytime), and comply with legal obligations and protect our rights.',
  },
  {
    title: 'Cookies and Tracking Technologies',
    content: 'Cookies help enhance functionality and performance, understand visitor behavior and preferences, and remember your settings. You can disable cookies in your browser, but some parts of the website may not function properly without them.',
  },
  {
    title: 'Data Protection and Security',
    content: 'We use industry-standard security measures to safeguard your information from unauthorized access, alteration, disclosure, or destruction. However, no method of online transmission or electronic storage is completely secure.',
  },
  {
    title: 'Data Sharing and Disclosure',
    content: 'We do not sell, trade, or rent your personal information. We may share data with trusted service providers who help operate the website, when required by law or to protect legal rights, and to comply with regulatory or anti-fraud requirements.',
  },
  {
    title: 'Your Rights',
    content: 'You may access, correct, or delete your personal information, withdraw consent where applicable, and request a copy of your held data. To exercise these rights, contact us at support@tradvioai.com.',
  },
  {
    title: 'Third-Party Links',
    content: 'Our website may link to third-party websites. We are not responsible for their privacy practices or content. Please review their policies before sharing any personal data.',
  },
  {
    title: 'Data Retention',
    content: 'We retain personal data only as long as necessary to fulfill the purposes outlined in this Privacy Policy, plus to comply with legal obligations and resolve disputes.',
  },
  {
    title: 'Changes to This Policy',
    content: 'Updates will be posted on this page with a revised effective date. We encourage you to review this policy regularly to stay informed.',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <SEO title="Privacy Policy" description="Learn how Tradvio AI collects, uses, and protects your personal information. Your privacy is important to us." />
      {/* Hero */}
      <section className="bg-brand-primary py-16 md:py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-5xl mx-auto px-5 relative z-10">
          <span className="inline-block text-sm font-semibold text-brand-accent uppercase tracking-wider mb-3">
            Legal
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mb-4">
            Privacy Policy
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <p className="text-brand-muted leading-relaxed mb-12">
            Welcome to Tradvio AI. This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you use our website and services. By using our site, you agree to the terms outlined in this policy.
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
              If you have questions about this Privacy Policy, contact us at{' '}
              <a href="mailto:support@tradvioai.com" className="text-brand-accent hover:underline font-semibold">support@tradvioai.com</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
