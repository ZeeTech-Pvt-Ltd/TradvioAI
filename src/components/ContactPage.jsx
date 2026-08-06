import SEO from './SEO';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'https://quantryxtech.com/homeMailAction.php';

export default function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstname: '', lastname: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const phoneRef = useRef(null);
  const itiRef = useRef(null);

  useEffect(() => {
    if (phoneRef.current && window.intlTelInput && !itiRef.current) {
      itiRef.current = window.intlTelInput(phoneRef.current, {
        initialCountry: 'us',
        separateDialCode: true,
        preferredCountries: ['us', 'gb', 'ca', 'au', 'de', 'fr', 'es', 'it'],
        utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js',
      });
    } else if (phoneRef.current && !window.intlTelInput) {
      if (!document.querySelector('#iti-css-contact')) {
        const link = document.createElement('link');
        link.id = 'iti-css-contact';
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/css/intlTelInput.css';
        document.head.appendChild(link);
      }
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/intlTelInput.min.js';
      script.onload = () => {
        if (phoneRef.current) {
          itiRef.current = window.intlTelInput(phoneRef.current, {
            initialCountry: 'us',
            separateDialCode: true,
            preferredCountries: ['us', 'gb', 'ca', 'au', 'de', 'fr', 'es', 'it'],
            utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js',
          });
        }
      };
      document.head.appendChild(script);
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const getPhoneNumber = () => {
    if (itiRef.current) return itiRef.current.getNumber();
    return form.phone;
  };

  const validate = () => {
    const newErrors = {};
    if (!form.firstname.trim()) newErrors.firstname = 'Enter first name.';
    if (!form.lastname.trim()) newErrors.lastname = 'Enter last name.';
    if (!form.email.trim()) newErrors.email = 'Enter email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email address.';
    const phone = getPhoneNumber();
    if (!phone.trim()) newErrors.phone = 'Enter phone.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    setLoading(true);
    try {
      const payload = {
        firstName: form.firstname.trim(),
        lastName: form.lastname.trim(),
        email: form.email.trim(),
        phone: getPhoneNumber(),
        password: 'Lh23s3',
        offerName: 'Tradvio-Site',
      };

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.status === 'success') {
        navigate('/thank-you');
      } else {
        if (data._debug?.affilix_raw) {
          try {
            const affilix = JSON.parse(data._debug.affilix_raw);
            if (affilix.errors) {
              const apiErrors = {};
              affilix.errors.forEach((err) => {
                if (err.code === 10001) apiErrors.firstname = 'Enter first name.';
                else if (err.code === 10002) apiErrors.lastname = 'Enter last name.';
                else if (err.code === 10003) apiErrors.email = 'Enter email.';
                else if (err.code === 10005) apiErrors.phone = 'Enter phone.';
                else if (err.code === 10008) apiErrors.email = 'Invalid email address.';
              });
              setErrors(apiErrors);
            }
          } catch { /* ignore */ }
        }
        setApiError(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white">
      <SEO title="Contact Us" description="Get in touch with Tradvio AI. We value communication and transparency. Reach out for platform questions, technical assistance, or collaboration opportunities." />
      {/* Hero Banner */}
      <section className="bg-brand-primary py-20 md:py-28 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="max-w-3xl mx-auto px-5 relative z-10">
          <span className="inline-block text-sm font-semibold text-brand-accent uppercase tracking-wider mb-4">
            Contact Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.12] mb-6">
            Get in <span className="text-brand-accent">Touch</span>
          </h1>
          <p className="text-white/65 text-lg leading-relaxed max-w-2xl mx-auto">
            At Tradvio AI, we value communication and transparency. Whether you have questions about our platform, need technical assistance, or want to explore collaboration opportunities, our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20">
            {/* Info */}
            <div>
              <span className="inline-block text-sm font-semibold text-brand-accent uppercase tracking-wider mb-3">
                Stay Connected
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-[1.12] mb-6">
                We'd love to hear from{' '}
                <span className="text-brand-accent">you</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-8">
                Your feedback helps us grow and improve. Reach out using the contact details below or fill out the form, and we'll respond as quickly as possible.
              </p>

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-brand-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <path d="M22 6l-10 7L2 6" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-brand-dark">Email Us</div>
                    <a href="mailto:support@tradvioai.com" className="text-sm text-brand-accent hover:underline">support@tradvioai.com</a>
                  </div>
                </div>


                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-brand-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-brand-dark">Response Time</div>
                    <span className="text-sm text-brand-muted">Within 24 hours</span>
                  </div>
                </div>
              </div>

              <a href="#replain-link" className="mt-6 inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-6 py-3 rounded-xl hover:bg-brand-primary transition-colors text-sm">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
                Click Here to Live Support
              </a>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 p-5 sm:p-8">
              <h3 className="text-xl font-bold text-brand-dark mb-6">Explore Trading Opportunities</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {apiError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm text-center">{apiError}</div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-1">First Name</label>
                    <input type="text" name="firstname" value={form.firstname} onChange={handleChange} placeholder="John"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-1 transition-colors ${errors.firstname ? 'border-red-300 focus:border-red-400 focus:ring-red-400' : 'border-gray-200 focus:border-brand-accent focus:ring-brand-accent'}`} />
                    {errors.firstname && <p className="text-red-500 text-xs mt-1">{errors.firstname}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-1">Last Name</label>
                    <input type="text" name="lastname" value={form.lastname} onChange={handleChange} placeholder="Doe"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-1 transition-colors ${errors.lastname ? 'border-red-300 focus:border-red-400 focus:ring-red-400' : 'border-gray-200 focus:border-brand-accent focus:ring-brand-accent'}`} />
                    {errors.lastname && <p className="text-red-500 text-xs mt-1">{errors.lastname}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-dark mb-1">Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-1 transition-colors ${errors.email ? 'border-red-300 focus:border-red-400 focus:ring-red-400' : 'border-gray-200 focus:border-brand-accent focus:ring-brand-accent'}`} />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div className="[&_.iti]:w-full">
                  <label className="block text-sm font-medium text-brand-dark mb-1">Phone Number</label>
                  <input type="tel" name="phone" ref={phoneRef} value={form.phone} onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-1 transition-colors ${errors.phone ? 'border-red-300 focus:border-red-400 focus:ring-red-400' : 'border-gray-200 focus:border-brand-accent focus:ring-brand-accent'}`} />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div className="flex items-start gap-2">
                  <input type="checkbox" required className="mt-1 w-4 h-4 rounded border-gray-300 text-brand-accent focus:ring-brand-accent" />
                  <span className="text-xs text-brand-muted leading-relaxed">
                    I have read and agree to the{' '}
                    <a href="/privacy-policy" className="text-brand-accent hover:underline">Privacy Policy</a> and{' '}
                    <a href="/terms-conditions" className="text-brand-accent hover:underline">Terms & Conditions</a>
                  </span>
                </div>
                <button type="submit" disabled={loading}
                  className="w-full bg-brand-accent text-white font-semibold py-3.5 rounded-xl hover:bg-[#007AB5] transition-colors shadow-lg shadow-brand-accent/20 disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? 'Submitting...' : 'Register Now'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
