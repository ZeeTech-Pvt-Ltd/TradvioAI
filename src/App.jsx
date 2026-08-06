import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ModalProvider } from './ModalContext';
import SEO from './components/SEO';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import WhatIs from './components/WhatIs';
import ChartAnalysis from './components/ChartAnalysis';
import Features from './components/Features';
import WhyStandOut from './components/WhyStandOut';
import Registration from './components/Registration';
import Security from './components/Security';
import ProsCons from './components/ProsCons';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import TradingStats from './components/TradingStats';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import DisclaimerPage from './components/DisclaimerPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsPage from './components/TermsPage';
import BlogPage from './components/BlogPage';
import BlogPostPage from './components/BlogPostPage';
import NotFoundPage from './components/NotFoundPage';
import ThankYouPage from './components/ThankYouPage';
import PricingPage from './components/PricingPage';
import AiChartAnalyzer from './components/AiChartAnalyzer';
import Backtesting from './components/Backtesting';
import AiTradingSignals from './components/AiTradingSignals';

function HomePage() {
  return (
    <main>
      <SEO title="Official Website【2026】" description="Tradvio AI is an advanced AI trading platform offering real-time analytics, smart signals, and automated tools to help traders make data-driven decisions across crypto, stocks, and forex." />
      <Hero />
      <Stats />
      <WhatIs />
      <HowItWorks />
      <ChartAnalysis />
      <Features />
      <TradingStats />
      <WhyStandOut />
      <Registration />
      <ProsCons />
      <Testimonials />
      <FAQ />
    </main>
  );
}

function App() {
  return (
    <HelmetProvider>
    <BrowserRouter>
      <ModalProvider>
        <div className="min-h-screen bg-white">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-conditions" element={<TermsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/ai-chart-analyzer" element={<AiChartAnalyzer />} />
            <Route path="/backtesting" element={<Backtesting />} />
            <Route path="/ai-trading-signals" element={<AiTradingSignals />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
        </div>
      </ModalProvider>
    </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
