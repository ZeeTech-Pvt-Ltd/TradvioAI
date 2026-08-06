import { useState, useEffect, useRef } from 'react';

const stats = [
  { value: 10000, suffix: '+', label: 'Active Traders', icon: <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /> },
  { value: 98.7, suffix: '%', label: 'Signal Accuracy', icon: <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" /> },
  { value: 10000000, suffix: '+', label: 'Patterns Analyzed', icon: <path fillRule="evenodd" d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 2h10v7h-2l-1 2-3-4-2 3-2-1V5z" clipRule="evenodd" /> },
  { value: 3, suffix: '+', label: 'Asset Classes', icon: <path fillRule="evenodd" d="M12 1a1 1 0 011 1v1.05l3.908 1.172 1.628-.814a1 1 0 01.894 1.789l-1.264.632 1.716 5.148a1 1 0 01-.285 1.05A4 4 0 0115 16a4 4 0 01-3-1.308 4 4 0 01-3 1.308 4 4 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.716-5.148-1.264-.632a1 1 0 01.894-1.789l1.628.814L11 5.05V2a1 1 0 011-1z" clipRule="evenodd" /> },
];

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(0) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
  return num;
}

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = performance.now();
          const animate = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(target * eased);
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const display = target >= 1000 ? formatNumber(count) : count.toFixed(1);

  return (
    <div ref={ref} className="text-3xl md:text-4xl font-bold text-brand-dark">
      {display}{suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-12 md:py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-brand-accent/8 flex items-center justify-center">
                <svg className="w-6 h-6 text-brand-accent" viewBox="0 0 20 20" fill="currentColor">{s.icon}</svg>
              </div>
              <Counter target={s.value} suffix={s.suffix} />
              <div className="text-sm text-brand-muted mt-1 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
