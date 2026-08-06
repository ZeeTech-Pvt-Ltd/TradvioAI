import { useState, useEffect } from 'react';

const COINGECKO_API = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,ripple,dogecoin&vs_currencies=usd&include_24hr_change=true';

const indices = [
  { symbol: 'S&P 500', price: '5,832.44', change: '+0.56%', up: true },
  { symbol: 'Nasdaq 100', price: '18,947', change: '+0.92%', up: true },
  { symbol: 'DJIA', price: '42,316', change: '-0.18%', up: false },
  { symbol: 'DAX', price: '18,472', change: '+0.34%', up: true },
  { symbol: 'FTSE 100', price: '8,241', change: '-0.12%', up: false },
  { symbol: 'Nikkei 225', price: '38,671', change: '+1.24%', up: true },
];

const forex = [
  { symbol: 'EUR/USD', price: '1.0847', change: '-0.23%' },
  { symbol: 'GBP/USD', price: '1.2638', change: '+0.08%' },
  { symbol: 'USD/JPY', price: '149.42', change: '+0.45%' },
  { symbol: 'AUD/USD', price: '0.6521', change: '-0.31%' },
  { symbol: 'USD/CAD', price: '1.3672', change: '+0.15%' },
];

const movers = [
  { symbol: 'NVDA', price: '142.85', change: '+8.42%', up: true, vol: '234M' },
  { symbol: 'TSLA', price: '248.32', change: '+3.15%', up: true, vol: '189M' },
  { symbol: 'AAPL', price: '198.45', change: '-0.67%', up: false, vol: '156M' },
  { symbol: 'AMZN', price: '187.53', change: '+1.23%', up: true, vol: '142M' },
];

const cryptoMap = {
  bitcoin: { symbol: 'BTC/USD' },
  ethereum: { symbol: 'ETH/USD' },
  solana: { symbol: 'SOL/USD' },
  ripple: { symbol: 'XRP/USD' },
  dogecoin: { symbol: 'DOGE/USD' },
};

function formatPrice(num) {
  if (num >= 1000) return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
  if (num >= 1) return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return num.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
}

export default function TradingStats() {
  const [period, setPeriod] = useState('1D');
  const [cryptoData, setCryptoData] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    const fetchCrypto = async () => {
      try {
        const res = await fetch(COINGECKO_API);
        const data = await res.json();
        setCryptoData(data);
        setLastUpdated(new Date().toLocaleTimeString());
      } catch {
        // Keep trying silently
      }
    };
    fetchCrypto();
    const interval = setInterval(fetchCrypto, 60000); // Refresh every 60s
    return () => clearInterval(interval);
  }, []);

  const crypto = cryptoData
    ? Object.entries(cryptoMap).map(([id, info]) => {
        const coin = cryptoData[id];
        const price = coin?.usd || 0;
        const change = coin?.usd_24h_change?.toFixed(2) || '0.00';
        return {
          symbol: info.symbol,
          price: formatPrice(price),
          change: `${change.startsWith('-') ? '' : '+'}${change}%`,
        };
      })
    : null;

  return (
    <section className="py-16 md:py-20 bg-brand-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">Market Summary</span>
              {cryptoData && (
                <span className="text-[10px] text-green-400/60 ml-2">● Live</span>
              )}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Real-Time Trading <span className="text-brand-accent">Performance</span>
            </h2>
          </div>
          <div className="flex gap-1">
            {['1D', '1W', '1M', '3M', '1Y', '5Y'].map((p) => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                  period === p ? 'bg-brand-accent text-white' : 'text-white/30 hover:text-white/60'
                }`}>{p}</button>
            ))}
          </div>
        </div>

        {/* Indices Row */}
        <div className="mb-6">
          <h3 className="text-[11px] font-semibold text-white/30 uppercase tracking-widest mb-3">Indices</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {indices.map((item) => (
              <div key={item.symbol} className="bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.04] rounded-lg px-4 py-3 transition-colors cursor-pointer">
                <div className="text-xs font-semibold text-white">{item.symbol}</div>
                <div className="text-sm font-bold text-white/80 mt-1">{item.price}</div>
                <div className={`text-xs font-semibold mt-0.5 ${item.up ? 'text-green-400' : 'text-red-400'}`}>
                  {item.change}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Chart Widget */}
          <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.04] rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-white">BTC/USD</span>
                <span className="text-xs text-white/30">1H</span>
                <span className="text-sm font-semibold text-green-400">
                  {cryptoData?.bitcoin?.usd_24h_change ? `${cryptoData.bitcoin.usd_24h_change > 0 ? '+' : ''}${cryptoData.bitcoin.usd_24h_change.toFixed(2)}%` : ''}
                </span>
              </div>
              <span className="text-xs text-white/25">
                O:{cryptoData ? formatPrice(cryptoData.bitcoin.usd * 0.995) : '...'} H:{cryptoData ? formatPrice(cryptoData.bitcoin.usd * 1.01) : '...'} L:{cryptoData ? formatPrice(cryptoData.bitcoin.usd * 0.985) : '...'} C:{cryptoData ? formatPrice(cryptoData.bitcoin.usd) : '...'}
              </span>
            </div>
            <svg viewBox="0 0 600 160" className="w-full h-40" preserveAspectRatio="none">
              {[0, 40, 80, 120].map((y) => (
                <g key={y}>
                  <line x1="0" y1={y} x2="600" y2={y} stroke="white" strokeOpacity="0.04" />
                </g>
              ))}
              {Array.from({length: 50}, (_, i) => {
                const x = 10 + i * 12;
                const trend = i > 20 ? -0.3 : 0.1;
                const base = 80 + Math.sin(i * 0.3) * 25 + trend * i * 2;
                const open = base;
                const close = base + (Math.random() - 0.4) * 18;
                const high = Math.max(open, close) + Math.random() * 8;
                const low = Math.min(open, close) - Math.random() * 8;
                const green = close > open;
                return (
                  <g key={i}>
                    <line x1={x+4} y1={high} x2={x+4} y2={low} stroke={green ? '#26a69a' : '#ef5350'} strokeWidth="0.6" opacity="0.8" />
                    <rect x={x} y={Math.min(open, close)} width="8" height={Math.max(Math.abs(close-open), 2)} fill={green ? '#26a69a' : '#ef5350'} opacity="0.85" rx="1" />
                  </g>
                );
              })}
              <polyline fill="none" stroke="#0097D6" strokeWidth="1" opacity="0.6"
                points="14,90 26,88 38,85 50,82 62,78 74,76 86,72 98,70 110,68 122,65 134,62 146,60 158,58 170,55 182,52 194,48 206,46 218,44 230,42 242,40 254,38 266,36 278,34 290,32 302,30 314,28 326,26 338,24 350,22" />
            </svg>
            <div className="flex items-center gap-4 mt-2 text-[10px] text-white/25">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#26a69a]" />Buy</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#ef5350]" />Sell</span>
              {lastUpdated && <span>Last updated: {lastUpdated}</span>}
            </div>
          </div>

          {/* Market Movers */}
          <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-5">
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">Market Movers</h3>
            <div className="space-y-3">
              {movers.map((m) => (
                <div key={m.symbol} className="flex items-center justify-between py-2 border-b border-white/[0.03] last:border-0">
                  <div>
                    <div className="text-sm font-semibold text-white">{m.symbol}</div>
                    <div className="text-xs text-white/30">Vol {m.vol}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-white/80">{m.price}</div>
                    <div className={`text-xs font-semibold ${m.up ? 'text-green-400' : 'text-red-400'}`}>{m.change}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Crypto + Forex */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {/* Crypto — LIVE */}
          <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider">Crypto</h3>
              {cryptoData && <span className="text-[9px] text-green-400/60 font-semibold uppercase">● Live</span>}
            </div>
            {crypto ? (
              <div className="space-y-2">
                {crypto.map((c) => (
                  <div key={c.symbol} className="flex items-center justify-between py-1.5">
                    <span className="text-sm font-semibold text-white">{c.symbol}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-white/70">{c.price}</span>
                      <span className={`text-xs font-semibold ${c.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{c.change}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="flex items-center justify-between py-1.5">
                    <div className="w-16 h-4 bg-white/5 rounded animate-pulse" />
                    <div className="w-24 h-4 bg-white/5 rounded animate-pulse" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Forex */}
          <div className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-5">
            <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">Forex</h3>
            <div className="space-y-2">
              {forex.map((f) => (
                <div key={f.symbol} className="flex items-center justify-between py-1.5">
                  <span className="text-sm font-semibold text-white">{f.symbol}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-white/70">{f.price}</span>
                    <span className={`text-xs font-semibold ${f.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{f.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
