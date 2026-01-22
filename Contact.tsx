import React, { useState, ChangeEvent, FormEvent } from 'react';
import { MapPin, Mail, Phone, Map as MapIcon, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

interface FormData {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  productInterest: string;
  quantity: string;
  details: string;
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    productInterest: '',
    quantity: '',
    details: ''
  });

  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {  // ← ASYNC KEYWORD REQUIRED!
  e.preventDefault();
  setStatus('loading');
  setErrorMessage('');

  // Vite/AI Studio + Vercel fix - VITE_ first
  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

  // DEBUG - Shows exactly what's working
  console.log('🔍 ENV DEBUG:', {
    VITE_SERVICE: import.meta.env.VITE_EMAILJS_SERVICE_ID ? '✅' : '❌',
    NEXT_SERVICE: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ? '✅' : '❌',
    final_service: SERVICE_ID ? SERVICE_ID.slice(0,8)+'...' : 'MISSING'
  });

  const templateParams = {
    to_email: 'shakir@unityprocessing.com',
    company_name: formData.companyName || 'Not provided',
    contact_name: formData.contactName || 'Not provided',
    reply_to: formData.email || 'Not provided',
    phone_number: formData.phone || 'Not provided',
    product_interest: formData.productInterest || 'Not specified',
    quantity: formData.quantity || 'Not specified',
    message_details: formData.details || 'No additional details',
  };

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    setErrorMessage('EmailJS config missing. Check Vercel env vars (F12 console)');
    setStatus('error');
    return;
  }

  if (!formData.companyName || !formData.contactName || !formData.email || !formData.productInterest) {
    setErrorMessage('Please fill all required fields.');
    setStatus('error');
    return;
  }

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);  // ← This line needs ASYNC!
    console.log('✅ SUCCESS - Shakir gets email!');
    setStatus('success');
    setFormData({
      companyName: '', contactName: '', email: '', phone: '',
      productInterest: '', quantity: '', details: ''
    });
    setTimeout(() => setStatus('idle'), 5000);
  } catch (error: any) {
    console.error('❌ EmailJS Error:', error);
    let userError = 'Submission failed.';
    if (error.status === 400) userError = 'Invalid Service/Template ID';
    if (error.status === 401) userError = 'Invalid Public Key';
    setErrorMessage(userError);
    setStatus('error');
  }
};

  // Validation with detailed error
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    const debugInfo = {
      has_vite_service: !!import.meta.env.VITE_EMAILJS_SERVICE_ID,
      has_next_service: !!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      has_vite_template: !!import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      has_next_template: !!process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      has_vite_key: !!import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      has_next_key: !!process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    };
    const error = `EmailJS config missing. Debug: ${JSON.stringify(debugInfo)}`;
    console.error(error);
    setErrorMessage('EmailJS config missing. Check Vercel env vars (see console)');
    setStatus('error');
    return;
  }

  if (!formData.companyName || !formData.contactName || !formData.email || !formData.productInterest) {
    setErrorMessage('Please fill all required fields.');
    setStatus('error');
    return;
  }

  console.log('🚀 Sending:', { service: SERVICE_ID.slice(0,8)+'...', templateParams });

  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
    console.log('✅ SUCCESS - Shakir gets email!');
    setStatus('success');
    setFormData({
      companyName: '', contactName: '', email: '', phone: '',
      productInterest: '', quantity: '', details: ''
    });
    setTimeout(() => setStatus('idle'), 5000);
  } catch (error: any) {
    console.error('❌ EmailJS Error:', error);
    let userError = 'Submission failed. Please try again.';
    if (error.status === 400) userError = 'Invalid Service/Template ID';
    if (error.status === 401) userError = 'Invalid Public Key';
    if (error.text) userError = `Server: ${error.text}`;
    setErrorMessage(userError);
    setStatus('error');
  }
};

    // Validation
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      const error = 'EmailJS configuration missing. Check Vercel environment variables.';
      console.error(error);
      setErrorMessage(error);
      setStatus('error');
      return;
    }

    if (!formData.companyName || !formData.contactName || !formData.email || !formData.productInterest) {
      const error = 'Please fill all required fields.';
      setErrorMessage(error);
      setStatus('error');
      return;
    }

    console.log('EmailJS Config (partial):', {
      service: SERVICE_ID.slice(0, 8) + '...',
      template: TEMPLATE_ID.slice(0, 8) + '...',
      params: templateParams
    });

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      
      console.log('✅ Form submitted successfully:', formData);
      setStatus('success');
      setFormData({
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        productInterest: '',
        quantity: '',
        details: ''
      });
      
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error: any) {
      console.error('❌ EmailJS Error:', error);
      let userError = 'Submission failed. Please try again.';
      
      if (error.status === 400) {
        userError = 'Invalid EmailJS configuration. Check Service/Template IDs.';
      } else if (error.status === 401) {
        userError = 'EmailJS authentication failed. Check Public Key.';
      } else if (error.text) {
        userError = `Server error: ${error.text}`;
      }
      
      setErrorMessage(userError);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden scroll-mt-20">
      {/* Decorational Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-navy/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-50 text-brand-orange font-bold text-xs tracking-wider uppercase mb-4 border border-orange-100">
            Get Started
          </span>
          <h2 className="text-4xl font-heading font-bold text-brand-navy mb-4">
            Request a Quote
          </h2>
          <p className="text-gray-500 text-lg">
            Ready to partner with Unity Processing? Fill out the form and our B2B sales team will prepare a customized quote within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Company Info */}
          <div className="flex flex-col gap-8 lg:pr-8">
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="bg-brand-navy p-4 rounded-xl text-white shadow-lg shadow-brand-navy/20 flex-shrink-0 transition-transform hover:scale-110">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy text-lg mb-1">Headquarters</h4>
                  <p className="text-gray-500 leading-relaxed">D 139 A, Sindh Industrial Trading Estate, Karachi, 75700.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="bg-brand-navy p-4 rounded-xl text-white shadow-lg shadow-brand-navy/20 flex-shrink-0 transition-transform hover:scale-110">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy text-lg mb-1">Email</h4>
                  <a href="mailto:shakir@unityprocessing.com" className="text-brand-orange font-medium text-lg hover:underline">shakir@unityprocessing.com</a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-brand-navy p-4 rounded-xl text-white shadow-lg shadow-brand-navy/20 flex-shrink-0 transition-transform hover:scale-110">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy text-lg mb-1">Phone</h4>
                  <a href="tel:+923008206148" className="text-brand-orange font-medium text-lg hover:underline">+92 300 8206148</a>
                </div>
              </div>
            </div>

            {/* Map Link */}
            <a 
              href="https://share.google/sYW3pv0nHCd6NcZb9"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-80 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 gap-3 mt-4 group cursor-pointer hover:border-brand-orange/30 hover:bg-brand-orange/5 transition-all block"
            >
              <div className="p-4 bg-white rounded-full shadow-sm group-hover:scale-110 transition-transform duration-300">
                <MapIcon size={32} className="text-gray-300 group-hover:text-brand-orange transition-colors" />
              </div>
              <span className="font-medium tracking-wide group-hover:text-brand-orange transition-colors">View on Interactive Map</span>
            </a>
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl shadow-brand-navy/5 border border-gray-100 p-8 md:p-10 relative">
            {status === 'success' ? (
              <div className="absolute inset-0 z-20 bg-white rounded-2xl flex flex-col items-center justify-center p-8 text-center animate-fade-in">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={48} />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-2">Quote Request Sent!</h3>
                <p className="text-gray-500 max-w-md">
                  Thank you! Shakir's team will contact you within 24 hours.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-brand-orange font-bold text-sm hover:underline"
                >
                  Send another request
                </button>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className={`space-y-6 transition-opacity duration-300 ${status === 'loading' ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="companyName" className="block text-xs font-bold text-brand-navy uppercase tracking-wide">Company Name *</label>
                  <input 
                    type="text" 
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="e.g. Highgrade Inspection Services" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder-gray-400 text-brand-navy" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contactName" className="block text-xs font-bold text-brand-navy uppercase tracking-wide">Contact Name *</label>
                  <input 
                    type="text" 
                    id="contactName"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleChange}
                    placeholder="e.g. Muhammad Wasif Nomar" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder-gray-400 text-brand-navy" 
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-bold text-brand-navy uppercase tracking-wide">Email Address *</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="wasif.nomar@gmail.com" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder-gray-400 text-brand-navy" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-xs font-bold text-brand-navy uppercase tracking-wide">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 332 348 8061" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder-gray-400 text-brand-navy" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="productInterest" className="block text-xs font-bold text-brand-navy uppercase tracking-wide">Product Interest *</label>
                  <select 
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all text-gray-600 appearance-none" 
                    required
                  >
                    <option value="" disabled>Select an option...</option>
                    <option value="bed-linen">Bed Linen Collection</option>
                    <option value="kitchen-linen">Kitchen Linen</option>
                    <option value="towels">Bath & Wellness (Towels)</option>
                    <option value="dyeing-processing">Dyeing</option>
                    <option value="cutting">Precision Cutting</option>
                    <option value="custom">Custom Manufacturing</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="quantity" className="block text-xs font-bold text-brand-navy uppercase tracking-wide">Estimated Quantity</label>
                  <input 
                    type="text" 
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="e.g. 1000 units" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder-gray-400 text-brand-navy" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="details" className="block text-xs font-bold text-brand-navy uppercase tracking-wide">Additional Details</label>
                <textarea 
                  id="details"
                  name="details"
                  rows={4} 
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Share specific requirements (material, sizes, timelines)..." 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder-gray-400 text-brand-navy resize-none"
                ></textarea>
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-lg text-sm border-l-4 border-red-400">
                  <AlertCircle size={16} />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full bg-brand-orange text-white font-bold py-4 rounded-lg shadow-lg shadow-brand-orange/20 hover:bg-orange-600 hover:shadow-orange-600/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Sending Request...
                  </>
                ) : (
                  <>
                    Submit Quote Request →
                    <Send size={20} />
                  </>
                )}
              </button>
              
              <p className="text-center text-xs text-gray-400 mt-4 leading-relaxed">
                By submitting, you agree to our <a href="#" className="underline hover:text-brand-orange">privacy policy</a> and <a href="#" className="underline hover:text-brand-orange">terms of service</a>.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
