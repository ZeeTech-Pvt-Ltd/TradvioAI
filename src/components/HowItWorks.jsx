const steps = [
  {
    step: 'STEP 1',
    title: 'Upload Chart Screenshot',
    desc: 'Capture any price chart from TradingView, MetaTrader, or any platform. Upload directly to Tradvio AI.',
    tag: 'SUPPORTED: PNG • JPG • WEBP',
    border: 'border-l-brand-accent',
  },
  {
    step: 'STEP 2',
    title: 'AI Processes & Analyzes',
    desc: 'Advanced algorithms scan patterns, indicators, S/R levels, and multi-timeframe data in under 8 seconds.',
    tag: 'SPEED: ~8 SEC AVG ANALYSIS',
    border: 'border-l-brand-primary',
  },
  {
    step: 'STEP 3',
    title: 'Receive Trade Signals',
    desc: 'Get clear BUY/SELL signals with entry price, stop-loss, and take-profit levels for confident execution.',
    tag: 'ACCURACY: 98.7% PATTERN MATCH',
    border: 'border-l-brand-accent',
  },
];

const capabilities = [
  { label: 'Chart Patterns', items: 'Head & Shoulders • Triangles • Flags • Wedges • Double Tops/Bottoms • Channels' },
  { label: 'Indicators', items: 'RSI • MACD • Moving Averages • Bollinger Bands • Fibonacci • Volume Profile' },
  { label: 'Levels', items: 'Support/Resistance • Pivot Points • Supply/Demand Zones • Order Blocks • Fair Value Gaps' },
  { label: 'Timeframes', items: '1min • 5min • 15min • 1H • 4H • Daily • Weekly • Multi-TF Confluence' },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-badge mb-4">How It Works</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-[1.12] mb-4">
            From Chart to Trade in{' '}
            <span className="text-brand-accent">Less Than 10 Seconds</span>
          </h2>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            No complex setup. No downloads. Just upload your chart and let AI do the heavy lifting.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {steps.map((s, idx) => (
            <div key={idx} className="group relative bg-white rounded-2xl p-7 shadow-[0_2px_8px_rgba(0,0,0,0.06),0_8px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1),0_12px_32px_rgba(0,0,0,0.08)] transition-shadow">
              {/* Step number */}
              <span className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-4 block">{s.step}</span>

              <h3 className="text-lg font-bold text-brand-dark mb-2">{s.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed mb-4">{s.desc}</p>

              <span className="inline-block text-[10px] font-semibold text-brand-accent uppercase tracking-wider bg-brand-accent/6 px-2.5 py-1 rounded">
                {s.tag}
              </span>
            </div>
          ))}
        </div>

        {/* Capabilities */}
        <div className="max-w-4xl mx-auto bg-brand-light/50 rounded-2xl border border-brand-accent/10 overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 bg-white/60 border-b border-brand-accent/10">
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <div className="w-2 h-2 rounded-full bg-yellow-400" />
              <div className="w-2 h-2 rounded-full bg-green-400" />
            </div>
            <span className="text-[10px] text-brand-muted font-medium ml-2">AI Detection Capabilities</span>
          </div>
          <div className="p-5 md:p-6">
            <div className="grid sm:grid-cols-2 gap-5">
              {capabilities.map((c) => (
                <div key={c.label}>
                  <div className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-2">{c.label}</div>
                  <p className="text-xs text-brand-muted leading-relaxed">{c.items}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
