import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10">
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between py-3.5">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img
            src="https://tradvioai.com/wp-content/uploads/2026/01/Tradvio-Ai-logo-Black.webp"
            alt="Tradvio AI Logo"
            className="h-8 md:h-9 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {[
            ['Home', '/'],
            ['About Us', '/about-us'],
          ].map(([label, href]) => (
            <Link
              key={label}
              to={href}
              className={`text-sm font-semibold uppercase tracking-wide transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-accent after:transition-all ${
                location.pathname === href
                  ? 'text-brand-accent after:w-full'
                  : 'text-brand-dark hover:text-brand-accent after:w-0 hover:after:w-full'
              }`}
            >
              {label}
            </Link>
          ))}

          {/* AI Tools Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wide text-brand-dark hover:text-brand-accent transition-colors">
              AI Tools
              <svg className="w-3 h-3 ml-0.5" viewBox="0 0 320 512" fill="currentColor">
                <path d="M31.3 192h257.3c17.8 0 26.7 21.5 14.1 34.1L174.1 354.8c-7.8 7.8-20.5 7.8-28.3 0L17.2 226.1C4.6 213.5 13.5 192 31.3 192z" />
              </svg>
            </button>
            <div className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-xl py-2 min-w-[200px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-gray-100">
              {[
                ['AI Chart Analyzer', '/ai-chart-analyzer'],
                ['Backtesting', '/backtesting'],
                ['AI Trading Signals', '/ai-trading-signals'],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  to={href}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm transition-colors ${
                    location.pathname === href
                      ? 'text-brand-accent bg-brand-light'
                      : 'text-brand-dark hover:text-brand-accent hover:bg-brand-light/50'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {[
            ['Pricing', '/pricing'],
            ['Blog', '/blog'],
            ['Contact Us', '/contact-us'],
          ].map(([label, href]) => (
            <Link
              key={label}
              to={href}
              className={`text-sm font-semibold uppercase tracking-wide transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-accent after:transition-all ${
                location.pathname === href
                  ? 'text-brand-accent after:w-full'
                  : 'text-brand-dark hover:text-brand-accent after:w-0 hover:after:w-full'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 text-brand-dark hover:text-brand-primary transition-colors"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" viewBox="0 0 1000 1000" fill="currentColor">
              <path d="M742 167L500 408 258 167C246 154 233 150 217 150 196 150 179 158 167 167 154 179 150 196 150 212 150 229 154 242 171 254L408 500 167 742C138 771 138 800 167 829 196 858 225 858 254 829L496 587 738 829C750 842 767 846 783 846 800 846 817 842 829 829 842 817 846 804 846 783 846 767 842 750 829 737L588 500 833 258C863 229 863 200 833 171 804 137 775 137 742 167Z" />
            </svg>
          ) : (
            <svg className="w-6 h-6" viewBox="0 0 1000 1000" fill="currentColor">
              <path d="M104 333H896C929 333 958 304 958 271S929 208 896 208H104C71 208 42 237 42 271S71 333 104 333ZM104 583H896C929 583 958 554 958 521S929 458 896 458H104C71 458 42 487 42 521S71 583 104 583ZM104 833H896C929 833 958 804 958 771S929 708 896 708H104C71 708 42 737 42 771S71 833 104 833Z" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-4 animate-fade-in">
          {['Home', 'About Us'].map((label) => {
            const to = label === 'Home' ? '/' : `/${label.toLowerCase().replace(/\s/g, '-')}`;
            return (
              <Link
                key={label}
                to={to}
                className={`block py-3 text-sm font-semibold uppercase tracking-wide transition-colors border-b border-gray-50 last:border-0 ${
                  location.pathname === to ? 'text-brand-accent' : 'text-brand-dark hover:text-brand-accent'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}

          <div className="py-2 border-b border-gray-50">
            <span className="block py-2 text-xs font-semibold text-brand-muted uppercase tracking-widest">AI Tools</span>
            {[
              ['AI Chart Analyzer', '/ai-chart-analyzer'],
              ['Backtesting', '/backtesting'],
              ['AI Trading Signals', '/ai-trading-signals'],
            ].map(([label, href]) => (
              <Link
                key={label}
                to={href}
                className="block py-2 pl-3 text-sm text-brand-dark hover:text-brand-accent transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>

          {['Pricing', 'Blog', 'Contact Us'].map((label) => {
            const to = label === 'Home' ? '/' : `/${label.toLowerCase().replace(/\s/g, '-')}`;
            return (
              <Link
                key={label}
                to={to}
                className={`block py-3 text-sm font-semibold uppercase tracking-wide transition-colors border-b border-gray-50 last:border-0 ${
                  location.pathname === to ? 'text-brand-accent' : 'text-brand-dark hover:text-brand-accent'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
