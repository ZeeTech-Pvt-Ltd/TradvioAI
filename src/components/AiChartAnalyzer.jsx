import SEO from './SEO';
import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useModal } from '../ModalContext';


export default function AiChartAnalyzer() {
  const { openModal } = useModal();
  const [filters, setFilters] = useState({ market: '', timeframe: '', objective: '' });
  const [uploadedFile, setUploadedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) setUploadedFile(file);
  };


  return (
    <div className="bg-white">
      <SEO title="AI Chart Analyzer" description="Upload a chart screenshot and get AI-powered technical analysis. Detect trends, support, resistance, patterns and more." />
      {/* Hero */}
      <section className="bg-brand-primary py-14 md:py-20 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-3xl mx-auto px-5 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-xs font-semibold text-brand-accent uppercase tracking-wider mb-4">AI Chart Analysis</div>
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.12] mb-3">Upload a Chart. Get a Structured <span className="text-brand-accent">AI Analysis</span>.</h1>
          <p className="text-white/55 text-base max-w-xl mx-auto">Organised output covering trends, price zones, momentum, scenarios, and risk context.</p>
        </div>
      </section>

      {/* Main */}
      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Upload Panel */}
            <div className="rounded-2xl border border-gray-100 shadow-md p-6 md:p-8" style={{ backgroundColor: '#FBFDFF' }}>
              <h2 className="text-lg font-bold text-brand-dark mb-6">Upload Chart Screenshot</h2>

              {/* Upload Area */}
              <input type="file" ref={fileInputRef} accept="image/png,image/jpeg,image/webp" onChange={handleFileSelect} className="hidden" />
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center mb-6 hover:border-brand-accent/30 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-brand-accent/8 flex items-center justify-center">
                  <svg className="w-7 h-7 text-brand-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>
                {uploadedFile ? (
                  <p className="text-sm font-medium text-green-600 mb-1">{uploadedFile.name}</p>
                ) : (
                  <p className="text-sm font-medium text-brand-dark mb-1">Drop a Chart Screenshot Here</p>
                )}
                <p className="text-xs text-brand-muted">PNG, JPG, JPEG or WEBP • Max 10 MB</p>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-1.5">Market</label>
                  <select name="market" value={filters.market} onChange={handleFilter}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent">
                    <option value="">Select...</option>
                    <option>Forex</option><option>Indices</option><option>Commodities</option><option>Crypto</option><option>Stocks</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-1.5">Timeframe</label>
                  <select name="timeframe" value={filters.timeframe} onChange={handleFilter}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent">
                    <option value="">Select...</option>
                    <option>1m</option><option>5m</option><option>15m</option><option>1H</option><option>4H</option><option>Daily</option><option>Weekly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-1.5">Objective</label>
                  <select name="objective" value={filters.objective} onChange={handleFilter}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent">
                    <option value="">Select...</option>
                    <option>Structure</option><option>Trend</option><option>S/R</option><option>Momentum</option><option>All</option>
                  </select>
                </div>
              </div>

              {/* Analysis Button */}
              {uploadedFile && filters.market && filters.timeframe && filters.objective ? (
                <Link to="/contact-us"
                  className="w-full bg-brand-accent text-white font-semibold py-3.5 rounded-xl hover:bg-brand-primary transition-colors text-center block">
                  Submit for Deep Analysis →
                </Link>
              ) : (
                <button disabled
                  className="w-full bg-gray-300 text-gray-500 font-semibold py-3.5 rounded-xl cursor-not-allowed text-center block">
                  Submit for Deep Analysis →
                </button>
              )}
            </div>

            {/* Sample Output */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1.5"><div className="w-2 h-2 rounded-full bg-red-400" /><div className="w-2 h-2 rounded-full bg-yellow-400" /><div className="w-2 h-2 rounded-full bg-green-400" /></div>
                <span className="text-[10px] text-brand-muted font-medium ml-2">Sample Analysis Output</span>
              </div>

              <h3 className="text-base font-bold text-brand-dark mb-4">EUR/USD — 4H</h3>

              <div className="space-y-3">
                {[
                  ['Detected Trend', '▲ Bullish Structure', 'text-green-600'],
                  ['Key Support', '1.0780', 'text-brand-dark'],
                  ['Key Resistance', '1.0920', 'text-brand-dark'],
                  ['Bullish Scenario', 'Break above 1.0920 → 1.1050', 'text-green-600'],
                  ['Bearish Scenario', 'Break below 1.0780 → 1.0700', 'text-red-500'],
                  ['Invalidation', 'Below 1.0740', 'text-red-500'],
                  ['Risk Considerations', 'Economic data may impact', 'text-brand-dark'],
                  ['Analysis Confidence', 'Moderate', 'text-brand-dark'],
                ].map(([l, v, c]) => (
                  <div key={l} className="flex items-center justify-between bg-brand-light/40 rounded-lg px-4 py-2.5">
                    <span className="text-xs text-brand-muted">{l}</span>
                    <span className={`text-xs font-semibold ${c}`}>{v}</span>
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-brand-muted mt-3 italic">Sample output for illustration. AI analysis can be incorrect.</p>
            </div>
          </div>

          {/* What You'll Get */}
          <div className="mt-16 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-brand-dark text-center mb-8">What You'll Get</h2>
            <div className="space-y-3">
              {[
                'Trend direction and market structure analysis',
                'Key support and resistance price zones',
                'Bullish and bearish scenarios with targets',
                'Invalidation levels and risk considerations',
                'Confidence rating with stated limitations',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-brand-accent/8 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-brand-accent" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm text-brand-dark font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <button onClick={openModal} className="inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-brand-primary transition-colors shadow-lg shadow-brand-accent/20 cursor-pointer">
              Try AI Chart Analyzer
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
