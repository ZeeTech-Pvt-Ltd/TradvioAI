import { useState, useEffect, useCallback } from 'react';

const reviews = [
  {
    name: 'Michael R.',
    role: 'Day Trader',
    rating: 5,
    text: 'Tradvio AI completely transformed my trading. I used to spend hours analyzing charts manually. Now I upload a screenshot and get clear signals in seconds. My win rate went from 55% to over 80%.',
  },
  {
    name: 'Sarah K.',
    role: 'Swing Trader',
    rating: 5,
    text: 'As someone who was new to trading, I was overwhelmed by all the indicators and patterns. Tradvio made it so simple — upload a chart, get the analysis, and make informed decisions. It built my confidence.',
  },
  {
    name: 'David L.',
    role: 'Crypto Trader',
    rating: 5,
    text: 'I trade across crypto, stocks, and forex. Having one tool that works for all markets is a game-changer. The AI spots patterns I would have missed, and the risk management tools keep me disciplined.',
  },
  {
    name: 'Jennifer P.',
    role: 'Forex Trader',
    rating: 5,
    text: 'The chart screenshot analysis is incredibly fast and accurate. I used to second-guess my entries constantly. Now I have a reliable second opinion that helps me trade with more conviction and better results.',
  },
  {
    name: 'Robert T.',
    role: 'Options Trader',
    rating: 4,
    text: 'Tradvio AI helped me pass my trading evaluation and secure a funded account. The risk management suggestions alone are worth it. Highly recommend for anyone serious about improving their trading.',
  },
  {
    name: 'Amanda S.',
    role: 'Stock Trader',
    rating: 5,
    text: 'I was skeptical about AI trading tools at first, but Tradvio proved me wrong. The pattern recognition is spot-on and the signals are incredibly timely. It feels like having a professional analyst by my side 24/7.',
  },
];


export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const totalSlides = Math.ceil(reviews.length / 3);
  const [slidesPerView, setSlidesPerView] = useState(3);

  useEffect(() => {
    const update = () => setSlidesPerView(window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const total = Math.ceil(reviews.length / slidesPerView);

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const visible = reviews.slice(current * slidesPerView, current * slidesPerView + slidesPerView);

  return (
    <section className="py-16 md:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-badge mb-4">Testimonials</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-[1.12] mb-4">
            Trusted by <span className="text-brand-accent">Traders Worldwide</span>
          </h2>
          <p className="text-brand-muted text-lg">
            See what real traders are saying about their experience with Tradvio AI.
          </p>
        </div>

        {/* Slider */}
        <div className="relative max-w-5xl mx-auto">
          {/* Arrows */}
          <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-brand-dark hover:text-brand-accent transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-100 flex items-center justify-center text-brand-dark hover:text-brand-accent transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
          </button>

          {/* Slides */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 transition-all duration-500">
            {visible.map((r) => (
              <div key={r.name} className="bg-white rounded-2xl border border-gray-100 p-7 shadow-md animate-in">
                <div className="flex gap-1 mb-4">
                  {[...Array(r.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-brand-muted leading-relaxed mb-5">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                  <img
                    src={`https://randomuser.me/api/portraits/${r.name.includes('Sarah') || r.name.includes('Jennifer') || r.name.includes('Amanda') ? 'women' : 'men'}/${r.name === 'Michael R.' ? '1' : r.name === 'Sarah K.' ? '2' : r.name === 'David L.' ? '3' : r.name === 'Jennifer P.' ? '4' : r.name === 'Robert T.' ? '5' : '6'}.jpg`}
                    alt={r.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold text-brand-dark">{r.name}</div>
                    <div className="text-xs text-brand-muted">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(total)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-brand-accent w-6' : 'bg-gray-300 hover:bg-gray-400'}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
