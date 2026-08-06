import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#0A0E14]">
      {/* Main */}
      <div className="max-w-7xl mx-auto px-5 py-12">
        {/* Top row: Logo + Nav */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          <Link to="/">
            <img src="https://tradvioai.com/wp-content/uploads/2026/01/Tradvio-Ai-logo-White.webp" alt="Tradvio AI" className="h-8 w-auto" />
          </Link>
          <div className="flex items-center gap-6 text-sm text-white/50">
            <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>

        {/* Bottom row: Disclaimer + Legal */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 pt-8">
          <p className="text-white/35 text-[11px] leading-relaxed max-w-2xl">
            <strong className="text-white/50">Risk Disclosure:</strong> Tradvio AI does not accept liability for loss or damage from reliance on this website's information. Trading FX, CFDs, and cryptocurrencies involves significant risk and may not be suitable for all investors. Never invest more than you can afford to lose.
          </p>
          <div className="flex items-center gap-5 text-[11px] text-white/35 shrink-0">
            <span className="text-white/25">© 2026 Tradvio AI | All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
