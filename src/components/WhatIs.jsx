export default function WhatIs() {
  return (
    <section id="what-is" className="py-16 md:py-20 bg-white relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-light/60 rounded-bl-[80px] -z-0" />
      <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-accent uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
              About The Platform
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-[1.12] mb-6">
              What is <span className="text-brand-accent">Tradvio</span>?
            </h2>
            <div className="space-y-4 text-brand-muted leading-relaxed text-base">
              <p>Tradvio is a modern, <strong className="text-brand-dark font-semibold">AI-powered platform</strong> for investments. It helps beginners, intermediate-level traders, and professionals in making trading easy and more efficient.</p>
              <p>The system uses smart AI and advanced algorithms to save users' time and effort. It automates trading processes and sends customizable alerts to users about market updates, helping them stay informed and ahead of market movements.</p>
              <p>The platform performs real-time market analysis and delivers timely and accurate trading signals. Its AI-driven approach helps users confirm ideas, limit emotional decisions, and gain a clearer perspective on the markets. Tradvio AI is a strong assistant for anyone who wants speedy, data-driven chart analysis and trading insights.</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-brand-accent/6 rounded-3xl blur-2xl" />
            <div className="relative bg-white rounded-2xl shadow-xl shadow-gray-200/60 border border-gray-100 overflow-hidden">
              <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/LbphT5sOzYk?autoplay=1&mute=1&loop=1&playlist=LbphT5sOzYk"
                title="Tradvio AI" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope" allowFullScreen />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
