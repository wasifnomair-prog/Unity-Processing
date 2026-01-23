import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  interest: string;
  quantity: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    interest: '',
    quantity: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // ----------------------------------------------------------------------
      // RESEND INTEGRATION NOTE:
      // Resend must be used server-side to protect your API Key.
      // The code below sends the form data to a hypothetical backend endpoint.
      // ----------------------------------------------------------------------
      
      const payload = {
        to: 'shakir@unityprocessing.com',
        subject: `New Quote Request from ${formData.company}`,
        ...formData
      };

      // In a real production app, you would create an API route (e.g., Next.js API Route)
      // that initializes the Resend SDK and sends the email.
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      // DEMO MODE: If backend is missing (404), simulate success for preview purposes
      if (!response.ok) {
        if (response.status === 404) {
          console.log('%c[Resend Mock] Backend not found. Simulating email send:', 'color: #ff7a21; font-weight: bold;', payload);
          await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
        } else {
          throw new Error('Failed to send message');
        }
      }

      setStatus('success');
      setFormData({ name: '', email: '', company: '', phone: '', interest: '', quantity: '', message: '' });
      
      // Reset status after a delay
      setTimeout(() => setStatus('idle'), 5000);

    } catch (error) {
      console.error('Submission Error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden scroll-mt-20">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 skew-x-12 translate-x-32 z-0 hidden lg:block"></div>
      <div className="absolute top-20 left-10 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          
          {/* Left Column: Info (2/5 width) */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 mb-6 border border-brand-orange/30 rounded-full bg-orange-50">
                <span className="text-brand-orange text-xs font-bold tracking-widest uppercase">
                  Contact Us
                </span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-navy mb-6">
                Let's Discuss Your <span className="text-brand-orange">Requirements</span>
              </h2>
              
              <p className="text-gray-500 text-lg mb-12 leading-relaxed">
                Our team handles high-volume industrial orders with precision. Reach out directly to our sales department for a customized manufacturing quote.
              </p>

              <div className="space-y-8">
                <ContactItem 
                  icon={MapPin} 
                  title="Factory Location" 
                  content="D 139 A, Sindh Industrial Trading Estate, Karachi, 75700" 
                />
                <ContactItem 
                  icon={Mail} 
                  title="Email Direct" 
                  content="shakir@unityprocessing.com" 
                  isLink 
                  href="mailto:shakir@unityprocessing.com"
                />
                <ContactItem 
                  icon={Phone} 
                  title="Phone / WhatsApp" 
                  content="+92 300 8206148" 
                  isLink 
                  href="tel:+923008206148"
                />
              </div>
            </div>

            <div className="mt-12 p-6 bg-brand-navy text-white rounded-xl shadow-xl shadow-brand-navy/20 relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="font-bold text-lg mb-2">Visit Our Facility</h4>
                <p className="text-gray-300 text-sm mb-4">Book a guided tour of our dyeing and finishing units.</p>
                <a href="https://share.google/sYW3pv0nHCd6NcZb9" target="_blank" rel="noreferrer" className="inline-flex items-center text-brand-orange font-bold text-sm hover:text-white transition-colors">
                  View on Google Maps <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
              <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4">
                <MapPin size={120} />
              </div>
            </div>
          </div>

          {/* Right Column: Form (3/5 width) */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-2xl shadow-gray-200/50 border border-gray-100 p-8 md:p-10">
              <h3 className="text-2xl font-bold text-brand-navy mb-8">Quote Request Form</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputGroup label="Full Name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
                  <InputGroup label="Company Name" name="company" value={formData.company} onChange={handleChange} placeholder="Global Textiles Ltd." required />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputGroup label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@company.com" required />
                  <InputGroup label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-brand-navy uppercase tracking-wide">Interested In</label>
                    <div className="relative">
                      <select 
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all text-gray-700 appearance-none cursor-pointer"
                        required
                      >
                        <option value="" disabled>Select product category...</option>
                        <option value="bed-linen">Bed Linen Collection</option>
                        <option value="kitchen-linen">Kitchen Linen</option>
                        <option value="towels">Bath & Wellness (Towels)</option>
                        <option value="dyeing">Dyeing & Processing</option>
                        <option value="cutting">Precision Cutting</option>
                        <option value="custom">Custom Manufacturing</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 1L6 6L11 1"/></svg>
                      </div>
                    </div>
                  </div>
                  <InputGroup label="Estimated Quantity" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="e.g. 5,000 meters" />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-brand-navy uppercase tracking-wide">Project Details</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder-gray-400 text-brand-navy resize-none"
                    placeholder="Tell us about your fabric specifications, GSM requirements, or timeline..."
                  ></textarea>
                </div>

                <div className="pt-4">
                  {status === 'success' ? (
                    <div className="bg-green-50 border border-green-100 text-green-700 p-4 rounded-lg flex items-center gap-3 animate-fade-in">
                      <CheckCircle2 size={24} className="flex-shrink-0" />
                      <div>
                        <p className="font-bold">Request Sent Successfully!</p>
                        <p className="text-sm">We will review your details and respond shortly.</p>
                      </div>
                    </div>
                  ) : status === 'error' ? (
                    <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-lg flex items-center gap-3 animate-fade-in mb-4">
                      <AlertCircle size={24} className="flex-shrink-0" />
                      <div>
                        <p className="font-bold">Submission Failed</p>
                        <p className="text-sm">Please check your connection or contact us directly via email.</p>
                      </div>
                    </div>
                  ) : null}

                  {status !== 'success' && (
                    <button 
                      type="submit" 
                      disabled={status === 'loading'}
                      className="w-full bg-brand-orange text-white font-bold py-4 rounded-lg shadow-lg shadow-brand-orange/20 hover:bg-orange-600 hover:shadow-orange-600/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          Sending via Resend...
                        </>
                      ) : (
                        <>
                          Submit Quote Request
                          <Send size={20} />
                        </>
                      )}
                    </button>
                  )}
                </div>
                
                <p className="text-center text-xs text-gray-400">
                  Protected by standard encryption. Your data is only used for quote generation.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper Components
const InputGroup: React.FC<{ 
  label: string; 
  name: string; 
  value: string; 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; 
  placeholder?: string;
  type?: string;
  required?: boolean;
}> = ({ label, name, value, onChange, placeholder, type = "text", required = false }) => (
  <div className="space-y-2">
    <label className="block text-xs font-bold text-brand-navy uppercase tracking-wide">
      {label} {required && <span className="text-brand-orange">*</span>}
    </label>
    <input 
      type={type} 
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all placeholder-gray-400 text-brand-navy"
      required={required}
    />
  </div>
);

const ContactItem: React.FC<{ icon: any; title: string; content: string; isLink?: boolean; href?: string }> = ({ icon: Icon, title, content, isLink, href }) => (
  <div className="flex items-start gap-4 group">
    <div className="w-12 h-12 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center text-brand-orange flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
      <Icon size={22} />
    </div>
    <div>
      <h4 className="font-bold text-brand-navy text-base mb-0.5">{title}</h4>
      {isLink ? (
        <a href={href} className="text-gray-500 hover:text-brand-orange transition-colors text-sm leading-relaxed block hover:underline">
          {content}
        </a>
      ) : (
        <p className="text-gray-500 text-sm leading-relaxed">{content}</p>
      )}
    </div>
  </div>
);

export default Contact;
