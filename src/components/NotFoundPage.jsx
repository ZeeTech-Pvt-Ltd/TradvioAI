import SEO from './SEO';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="bg-white min-h-[80vh] flex items-center justify-center">
      <SEO title="404 - Page Not Found" description="The page you are looking for does not exist or has been moved." />
      <div className="text-center px-5">
        <div className="text-8xl md:text-9xl font-bold text-brand-accent mb-4">404</div>
        <h1 className="text-2xl md:text-3xl font-bold text-brand-dark mb-3">Page Not Found</h1>
        <p className="text-brand-muted max-w-md mx-auto mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-6 py-3 rounded-xl hover:bg-brand-primary transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
