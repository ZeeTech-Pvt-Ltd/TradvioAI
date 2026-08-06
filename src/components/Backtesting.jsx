import SEO from './SEO';
import { useState } from 'react';
import { useModal } from '../ModalContext';

export default function Backtesting() {
  const { openModal } = useModal();
  const [form, setForm] = useState({
    strategyName: 'EMA Crossover', market: 'Forex', instrument: 'EUR/USD',
    timeframe: 'Daily', startDate: '2025-01-01', endDate: '2025-12-31',
    startingBalance: '10000', positionSizing: 'Fixed %', positionSize: '2',
    tradingFees: '0.1', spread: '1.0', slippage: '0.5', riskLimit: '5',
  });
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const runBacktest = (e) => {
    e.preventDefault();
    setRunning(true);
    setTimeout(() => {
      setResults({
        netReturn: '+12.40', maxDrawdown: '-7.20', trades: 342, winRate: '54.8',
        avgGain: '+1.15', avgLoss: '-0.89', profitFactor: '1.54', exposure: '32',
        monthly: [['Jan','+1.82'],['Feb','-0.95'],['Mar','+2.10'],['Apr','+1.45'],['May','-0.30'],['Jun','+2.55'],['Jul','+1.10'],['Aug','-1.75'],['Sep','+0.85'],['Oct','+3.20'],['Nov','+1.65'],['Dec','+0.68']],
      });
      setRunning(false);
    }, 2000);
  };

  const input = "w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors";

  const Field = ({ label, children }) => (
    <div>
      <label className="block text-sm font-medium text-brand-dark mb-1.5">{label}</label>
      {children}
    </div>
  );

  return (
    <div className="bg-white">
      <SEO title="Strategy Backtesting" description="Test your trading strategies against historical market data. Review net return, drawdown, win rate, and profit factor before trading." />
      <section className="bg-brand-primary py-14 md:py-20 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-3xl mx-auto px-5 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-xs font-semibold text-brand-accent uppercase tracking-wider mb-4">Strategy Testing</div>
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.12] mb-3">Strategy <span className="text-brand-accent">Backtesting</span></h1>
          <p className="text-white/55 text-base max-w-xl mx-auto">Test your trading rules against historical data before risking real capital.</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Form */}
            <div className="rounded-2xl border border-gray-100 shadow-md p-6 md:p-8" style={{ backgroundColor: '#FBFDFF' }}>
              <form onSubmit={runBacktest} className="space-y-5">
                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Strategy Name">
                    <input type="text" name="strategyName" value={form.strategyName} onChange={handleChange} className={input} />
                  </Field>
                  <Field label="Market">
                    <select name="market" value={form.market} onChange={handleChange} className={input}>
                      <option>Forex</option><option>Indices</option><option>Commodities</option><option>Crypto</option><option>Stocks</option>
                    </select>
                  </Field>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Instrument">
                    <input type="text" name="instrument" value={form.instrument} onChange={handleChange} className={input} />
                  </Field>
                  <Field label="Timeframe">
                    <select name="timeframe" value={form.timeframe} onChange={handleChange} className={input}>
                      <option>1m</option><option>5m</option><option>15m</option><option>1H</option><option>4H</option><option>Daily</option><option>Weekly</option>
                    </select>
                  </Field>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Start Date">
                    <input type="date" name="startDate" value={form.startDate} onChange={handleChange} className={input} />
                  </Field>
                  <Field label="End Date">
                    <input type="date" name="endDate" value={form.endDate} onChange={handleChange} className={input} />
                  </Field>
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Starting Balance (£)">
                    <input type="number" name="startingBalance" value={form.startingBalance} onChange={handleChange} className={input} />
                  </Field>
                  <Field label="Position Sizing">
                    <select name="positionSizing" value={form.positionSizing} onChange={handleChange} className={input}>
                      <option>Fixed %</option><option>Fixed Amount</option><option>Kelly</option>
                    </select>
                  </Field>
                </div>

                {/* Row 5 */}
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Risk Limit (%)">
                    <input type="number" name="riskLimit" value={form.riskLimit} onChange={handleChange} className={input} />
                  </Field>
                  <Field label="Slippage">
                    <input type="number" name="slippage" value={form.slippage} onChange={handleChange} className={input} />
                  </Field>
                </div>

                {/* Row 6 */}
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Trading Fees (%)">
                    <input type="number" name="tradingFees" value={form.tradingFees} onChange={handleChange} className={input} />
                  </Field>
                  <Field label="Spread">
                    <input type="number" name="spread" value={form.spread} onChange={handleChange} className={input} />
                  </Field>
                </div>

                <button type="submit" disabled={running}
                  className="w-full bg-brand-accent text-white font-semibold py-3.5 rounded-xl hover:bg-brand-primary transition-colors disabled:opacity-60 cursor-pointer">
                  {running ? 'Running Simulation...' : 'Run Backtest'}
                </button>
              </form>
            </div>

            {/* Results */}
            <div>
              {!results && !running && (
                <div className="bg-brand-light/30 rounded-2xl border border-brand-accent/10 p-8 flex items-center justify-center h-full min-h-[300px]">
                  <div className="text-center">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-brand-accent/8 flex items-center justify-center">
                      <svg className="w-7 h-7 text-brand-accent/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <p className="text-brand-muted text-sm">Configure and run to see results</p>
                  </div>
                </div>
              )}

              {running && (
                <div className="bg-brand-light/30 rounded-2xl border border-brand-accent/10 p-8 flex items-center justify-center h-full min-h-[300px]">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-4 border-2 border-brand-accent border-t-transparent rounded-full animate-spin" />
                    <p className="text-brand-muted text-sm">Running simulation...</p>
                  </div>
                </div>
              )}

              {results && (
                <div className="space-y-5">
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h2 className="text-lg font-bold text-brand-dark">{form.strategyName}</h2>
                    <p className="text-brand-muted text-xs mt-1">{form.instrument} • {form.timeframe} • {form.startDate} to {form.endDate}</p>
                    <span className="inline-block mt-2 text-[10px] text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded">Illustrative</span>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    {[['Net Return','+12.40%','text-green-600'],['Max DD','-7.20%','text-red-500'],['Win Rate','54.8%','text-brand-dark'],['Profit Factor','1.54','text-brand-dark'],['Trades','342','text-brand-dark'],['Avg Gain','+1.15%','text-green-600'],['Avg Loss','-0.89%','text-red-500'],['Exposure','32%','text-brand-dark']].map(([l,v,c]) => (
                      <div key={l} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
                        <div className={`text-lg font-bold ${c}`}>{v}</div>
                        <div className="text-[11px] text-brand-muted mt-1">{l}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                    <h3 className="text-sm font-semibold text-brand-dark mb-3">Monthly Performance</h3>
                    <div className="flex flex-wrap gap-2">
                      {results.monthly.map(([m, v]) => (
                        <div key={m} className="bg-brand-light/50 rounded-lg px-3 py-2 text-center text-xs min-w-[52px]">
                          <div className="text-brand-muted mb-1">{m}</div>
                          <div className={`font-semibold ${v.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>{v}%</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-brand-light/40 rounded-xl p-4 text-xs text-brand-muted leading-relaxed">
                    <p className="text-brand-dark font-semibold mb-2">Assumptions & Limitations</p>
                    <ul className="space-y-1">
                      <li>• Fills at stated prices. Slippage & spread are static averages.</li>
                      <li>• Trading fees: {form.tradingFees}% per trade. Excludes gaps & news events.</li>
                      <li>• Past performance does not guarantee future results.</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="text-center mt-12">
            <button onClick={openModal} className="inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-brand-primary transition-colors shadow-lg shadow-brand-accent/20 cursor-pointer">
              Get Full Access
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
