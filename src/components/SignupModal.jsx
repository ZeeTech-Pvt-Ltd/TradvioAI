import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'https://quantryxtech.com/homeMailAction.php';

export default function SignupModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstname: '', lastname: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const phoneRef = useRef(null);
  const itiRef = useRef(null);

  useEffect(() => {
    if (isOpen && phoneRef.current && !itiRef.current) {
      const loadIti = async () => {
        if (!document.querySelector('#iti-css')) {
          const link = document.createElement('link');
          link.id = 'iti-css';
          link.rel = 'stylesheet';
          link.href = 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/css/intlTelInput.css';
          document.head.appendChild(link);
        }
        if (!window.intlTelInput) {
          await new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/intlTelInput.min.js';
            script.onload = resolve;
            document.head.appendChild(script);
          });
        }
        if (phoneRef.current && window.intlTelInput) {
          itiRef.current = window.intlTelInput(phoneRef.current, {
            initialCountry: 'us',
            separateDialCode: true,
            preferredCountries: ['us', 'gb', 'ca', 'au', 'de', 'fr', 'es', 'it'],
            utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js',
          });
        }
      };
      loadIti();
    }
    return () => {
      if (itiRef.current) {
        itiRef.current.destroy();
        itiRef.current = null;
      }
    };
  }, [isOpen]);

  const resetForm = () => {
    setForm({ firstname: '', lastname: '', email: '', phone: '' });
    setErrors({});
    setApiError('');
  };

  if (!isOpen) return null;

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
        onClose();
        resetForm();
        navigate('/thank-you');
        return;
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
          } catch { /* ignore parse errors */ }
        }
        setApiError(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setApiError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-5 overflow-y-auto">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[95vh] overflow-y-auto my-5">
        <button onClick={handleClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors z-10">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <>
            <div className="bg-brand-primary px-6 py-8 text-center text-white rounded-t-2xl">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/15 flex items-center justify-center">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h2 className="text-xl font-bold mb-1">Start Trading with Tradvio AI</h2>
              <p className="text-white/60 text-sm">Fill in your details to get started</p>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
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
              <div className="[&_.iti]:w-full [&_.iti\_\_flag-container]:z-10">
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
          </>
      </div>
    </div>
  );
}
