import { useModal } from '../ModalContext';

export default function Inflation() {
  const { openModal } = useModal();

  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-[1.12] text-center mb-16 max-w-3xl mx-auto">
          Do you know how much your money is{' '}
          <span className="text-brand-accent">really worth</span> today?
        </h2>

        {/* Money Journey Visualization */}
        <div className="max-w-4xl mx-auto">
          {/* Starting point */}
          <div className="text-center mb-8">
            <div className="inline-block bg-brand-light border border-brand-accent/20 rounded-2xl px-8 py-5">
              <div className="text-xs text-brand-muted uppercase tracking-wider mb-1">You had</div>
              <div className="text-4xl md:text-5xl font-extrabold text-brand-dark">£100,000</div>
              <div className="text-xs text-brand-muted mt-1">10 years ago</div>
            </div>
          </div>

          {/* Split paths */}
          <div className="grid md:grid-cols-2 gap-6 relative">
            {/* Center divider */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200" />

            {/* Left path — Bank */}
            <div className="text-center md:pr-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-xs font-semibold text-red-500 mb-4">
                Money in the Bank
              </div>
              <div className="relative bg-red-50/40 rounded-2xl p-6 md:p-8 border border-red-100">
                {/* Down arrow */}
                <div className="flex justify-center mb-3">
                  <svg className="w-6 h-6 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="text-4xl md:text-5xl font-extrabold text-red-500 mb-1">£80K</div>
                <div className="text-red-500/60 text-sm font-medium">Lost 20% to inflation</div>
                <div className="flex justify-center gap-2 mt-4 text-[11px] text-red-400/60">
                  <span>Bank: &lt;1% interest</span>
                  <span>•</span>
                  <span>Inflation: 2.5–3%</span>
                </div>
              </div>
            </div>

            {/* Right path — Market */}
            <div className="text-center md:pl-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-xs font-semibold text-green-500 mb-4">
                Money in the Market
              </div>
              <div className="relative bg-green-50/40 rounded-2xl p-6 md:p-8 border border-green-100">
                {/* Up arrow */}
                <div className="flex justify-center mb-3">
                  <svg className="w-6 h-6 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="text-4xl md:text-5xl font-extrabold text-green-500 mb-1">£500K</div>
                <div className="text-green-500/60 text-sm font-medium">Grew ~400% in Nasdaq</div>
                <div className="text-green-500/40 text-[11px] mt-1">Nearly 5x your money</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="text-xl md:text-2xl font-semibold text-brand-dark mb-2">
            While your money sleeps, someone else is making it work.
          </p>
          <p className="text-xl md:text-2xl font-semibold text-brand-accent mb-8">
            It's time to take control.
          </p>
          <button onClick={openModal}
            className="inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-brand-primary transition-colors shadow-lg shadow-brand-accent/20 cursor-pointer">
            Start Investing Today
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
