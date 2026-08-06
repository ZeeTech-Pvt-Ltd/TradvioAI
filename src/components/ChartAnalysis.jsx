import { useModal } from '../ModalContext';

export default function ChartAnalysis() {
  const { openModal } = useModal();
  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-full bg-gradient-to-l from-brand-accent/5 to-transparent blur-2xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-[300px] h-full bg-gradient-to-r from-brand-accent/3 to-transparent blur-2xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-[1.12] mb-6">
              Complete Chart Analysis with{' '}<span className="text-brand-accent">Tradvio AI</span>
            </h2>
            <div className="space-y-4 text-brand-muted leading-relaxed text-base">
              <p>AI analysis turns your uploaded chart screenshots into clear, actionable insights. Advanced models find patterns, interpret price action, and spot trends in seconds.</p>
              <p>Identify support, resistance, entry, exit, SL, and TP levels with <strong className="text-brand-dark font-semibold">greater speed and consistency</strong> than manual analysis.</p>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              {['Pattern Detection', 'Trend Analysis', 'S/R Levels', 'Entry/Exit Points'].map((f) => (
                <div key={f} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-light text-sm font-medium text-brand-dark border border-brand-accent/10">
                  <svg className="w-4 h-4 text-brand-accent" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {f}
                </div>
              ))}
            </div>
            <button onClick={openModal}
              className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white font-semibold px-6 sm:px-8 py-4 rounded-xl hover:bg-[#007AB5] transition-colors shadow-lg shadow-brand-accent/20 mt-8 cursor-pointer w-full sm:w-auto">
              Start Trading with Tradvio AI
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>
          <img src="https://i.pinimg.com/1200x/ad/20/b4/ad20b455c9b8e3ee5ba290588b3f4aab.jpg"
            alt="Chart Analysis Dashboard" className="w-full rounded-2xl" />
        </div>
      </div>
    </section>
  );
}
