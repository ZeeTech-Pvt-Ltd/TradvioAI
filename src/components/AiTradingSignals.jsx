import SEO from './SEO';
import { useModal } from '../ModalContext';

const activeSignals = [
  { pair: 'EUR/USD', tf: '4H', scenario: 'Bullish continuation above 1.0820', entry: '1.0820–1.0840', target: '1.0920', invalidation: 'Below 1.0780', risk: 'Balanced', confidence: 'Moderate', status: 'Active', change: '+0.34%' },
  { pair: 'S&P 500', tf: 'Daily', scenario: 'Pullback to support at 5,380', entry: '5,380–5,400', target: '5,520', invalidation: 'Below 5,340', risk: 'Balanced', confidence: 'Moderate', status: 'Active', change: '+0.56%' },
  { pair: 'BTC/USD', tf: '1H', scenario: 'Break above 63,200 resistance', entry: '63,200–63,500', target: '65,000', invalidation: 'Below 62,000', risk: 'Active', confidence: 'Low', status: 'Triggered', change: '+2.18%' },
];

const closedSignals = [
  { pair: 'GBP/USD', tf: '4H', outcome: 'Invalidated', note: 'Broke below support at 1.2560', color: 'red' },
  { pair: 'DAX 40', tf: 'Daily', outcome: 'Target Reached', note: 'Hit 18,600 target +2.2%', color: 'green' },
  { pair: 'XAU/USD', tf: 'Daily', outcome: 'Expired', note: 'Time expired without trigger', color: 'yellow' },
];

export default function AiTradingSignals() {
  const { openModal } = useModal();

  return (
    <div className="bg-white">
      <SEO title="AI Trading Signals" description="Get AI-generated trading signals with entry areas, targets, invalidation levels, risk context, and confidence ratings." />
      {/* Hero */}
      <section className="bg-brand-primary py-14 md:py-20 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-3xl mx-auto px-5 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-xs font-semibold text-brand-accent uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />Live Signals
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.12] mb-3">AI Trading <span className="text-brand-accent">Signals</span></h1>
          <p className="text-white/55 text-base max-w-xl mx-auto">Structured market observations with scenario analysis, risk context, and clear invalidation levels.</p>
        </div>
      </section>

      {/* Active Signals */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-brand-dark">Active Signals</h2>
            <span className="text-xs text-brand-muted bg-brand-light px-3 py-1 rounded-full">{activeSignals.length} signals active</span>
          </div>

          <div className="space-y-4">
            {activeSignals.map((s) => (
              <div key={s.pair} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                {/* Top bar */}
                <div className="flex items-center justify-between px-6 py-4 bg-gray-50/50 border-b border-gray-50">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-brand-dark text-lg">{s.pair}</span>
                    <span className="text-xs text-brand-muted bg-white px-2 py-0.5 rounded border border-gray-200">{s.tf}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-700'}`}>{s.status}</span>
                  </div>
                  <span className="text-sm font-semibold text-green-500">{s.change}</span>
                </div>

                {/* Details */}
                <div className="p-6">
                  <p className="text-sm text-brand-dark font-medium mb-4">{s.scenario}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                    {[
                      ['Entry', s.entry],
                      ['Target', s.target],
                      ['Stop', s.invalidation],
                      ['Risk', s.risk],
                      ['Confidence', s.confidence],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <div className="text-[10px] text-brand-muted uppercase tracking-widest mb-1">{k}</div>
                        <div className="text-sm font-semibold text-brand-dark">{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-12 md:py-16 bg-brand-light/30">
        <div className="max-w-4xl mx-auto px-5">
          <h2 className="text-xl font-bold text-brand-dark mb-6">Signal History</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {closedSignals.map((s) => (
              <div key={s.pair} className="bg-white rounded-xl border border-gray-100 p-5 group hover:shadow-sm transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-brand-dark text-sm">{s.pair}</span>
                  <span className="text-xs text-brand-muted">{s.tf}</span>
                </div>
                <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-2 ${
                  s.color === 'green' ? 'bg-green-100 text-green-600' : s.color === 'red' ? 'bg-red-100 text-red-500' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    s.color === 'green' ? 'bg-green-500' : s.color === 'red' ? 'bg-red-500' : 'bg-yellow-500'
                  }`} />
                  {s.outcome}
                </div>
                <p className="text-xs text-brand-muted leading-relaxed">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Read */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-5">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-brand-dark mb-3">Understanding Signal Fields</h2>
            <p className="text-brand-muted text-sm">Every signal includes these fields to help you evaluate the trade setup.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { num: '01', title: 'Scenario', desc: 'The reasoning and context behind the observation — not a guaranteed outcome.', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /> },
              { num: '02', title: 'Entry Area', desc: 'A price range based on support, breakouts, or pullbacks — not a single price point.', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /> },
              { num: '03', title: 'Target', desc: 'A potential objective level based on market structure — not a guarantee of price reaching it.', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /> },
              { num: '04', title: 'Invalidation', desc: 'The price level where the scenario is considered no longer valid — your risk reference.', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /> },
              { num: '05', title: 'Risk Category', desc: 'Conservative (tighter risk), Balanced (moderate), or Active (wider risk, higher volatility).', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.34 16.5c-.77.833.192 2.5 1.732 2.5z" /> },
              { num: '06', title: 'Confidence', desc: 'Low (conflicting factors), Moderate (clearer evidence), or High (strong alignment) — not probability.', icon: <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /> },
            ].map(({ num, title, desc, icon }) => (
              <div key={num} className="group bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-brand-accent/20 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-accent/8 flex items-center justify-center group-hover:bg-brand-accent transition-colors">
                    <svg className="w-5 h-5 text-brand-accent group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{icon}</svg>
                  </div>
                  <span className="text-xs font-bold text-brand-muted">{num}</span>
                </div>
                <h3 className="text-sm font-bold text-brand-dark mb-2">{title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-100">
        <div className="max-w-xl mx-auto px-5 text-center">
          <p className="text-sm text-brand-muted mb-6">Signals are research inputs, not trading recommendations. They cannot predict the future or guarantee outcomes.</p>
          <button onClick={openModal} className="inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-brand-primary transition-colors shadow-lg shadow-brand-accent/20 cursor-pointer">
            Get Full Signal Access
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </button>
        </div>
      </section>
    </div>
  );
}
