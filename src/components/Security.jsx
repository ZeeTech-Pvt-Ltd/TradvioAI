const badges = [
  { label: '256-bit Encryption' },
  { label: 'KYC Verified' },
  { label: 'GDPR Compliant' },
  { label: 'Secure Servers' },
];

export default function Security() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-5 text-center">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-accent uppercase tracking-wider mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />Security First
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-[1.12] mb-6">
          Top Security & <span className="text-brand-accent">Financial Regulation</span>
        </h2>
        <p className="text-brand-muted text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
          We use the latest security measures to keep your details and funds safe. Our platform complies with financial laws and regulations.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-light border border-brand-accent/10 text-sm font-medium text-brand-dark">
              <svg className="w-4 h-4 text-brand-accent" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
