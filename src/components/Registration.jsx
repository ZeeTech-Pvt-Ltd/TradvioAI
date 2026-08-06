import { useModal } from '../ModalContext';

const steps = [
  { title: 'Create Account', desc: 'Fill in your details — no fees, no hidden charges.' },
  { title: 'Verify Identity', desc: 'Quick security verification to protect your account.' },
  { title: 'Explore Tools', desc: 'Access AI analysis, signals, and risk management.' },
  { title: 'Start Trading', desc: 'Fund your account and execute trades with confidence.' },
];

export default function Registration() {
  const { openModal } = useModal();
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center mb-14">
          <span className="section-badge mb-4">Get Started</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-[1.12] mb-4">
            Start Trading in <span className="text-brand-accent">4 Easy Steps</span>
          </h2>
        </div>

        {/* Steps with connecting line */}
        <div className="relative">
          {/* Horizontal line */}
          <div className="hidden md:block absolute top-7 left-[12%] right-[12%] h-0.5 bg-brand-accent/20" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-0">
            {steps.map((s, idx) => (
              <div key={idx} className="text-center relative">
                {/* Number circle */}
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-brand-accent text-white flex items-center justify-center text-lg font-bold relative z-10 shadow-lg shadow-brand-accent/20">
                  {idx + 1}
                </div>
                <h3 className="text-base font-bold text-brand-dark mb-2">{s.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed max-w-sm md:max-w-[180px] mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <button onClick={openModal}
            className="inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-brand-primary transition-colors shadow-lg shadow-brand-accent/20 cursor-pointer">
            Create Your Free Account
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
