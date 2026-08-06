import SEO from './SEO';
import { Link } from 'react-router-dom';

export default function ThankYouPage() {
  return (
    <div className="bg-white min-h-[80vh] flex items-center justify-center">
      <SEO title="Thank You" description="Your registration has been submitted successfully. Our team will contact you shortly." />
      <div className="max-w-xl mx-auto px-5 py-16 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-10 h-10 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-brand-dark mb-3">Thank You!</h1>
        <p className="text-brand-muted text-lg leading-relaxed mb-2">
          Your registration has been submitted successfully.
        </p>
        <p className="text-brand-muted leading-relaxed mb-10">
          Our team will contact you shortly to verify your account and get you started with Tradvio AI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-brand-primary transition-colors shadow-lg shadow-brand-accent/20"
          >
            Back to Home
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center justify-center gap-2 bg-white text-brand-primary font-semibold px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-brand-accent transition-colors"
          >
            Read Our Blog
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
