import React, { useState } from 'react';
import { Mail, MapPin, ArrowRight, Check, AlertCircle } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple verification
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    // Success response trigger
    setStatus('success');
    setErrorMessage('');
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: ''
    });
    setStatus('idle');
  };

  return (
    <div id="contact-view-container" className="relative z-10 w-full">
      
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-container rounded-full mix-blend-multiply filter blur-[150px] opacity-10 -translate-y-1/2 translate-x-1/3 pointer-events-none z-[-1]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-fixed-dim rounded-full mix-blend-multiply filter blur-[120px] opacity-10 translate-y-1/3 -translate-x-1/4 pointer-events-none z-[-1]" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Info & Details */}
        <div className="lg:col-span-5 flex flex-col gap-10 lg:sticky lg:top-28">
          <div>
            <h1 className="font-sans text-3xl md:text-5xl font-extrabold text-on-surface mb-6 tracking-tight">
              Say Hello
            </h1>
            <p className="font-sans text-sm md:text-base text-on-surface-variant max-w-md leading-relaxed">
              Have a project in mind, a question about my work, or just want to connect? Drop a message below and I'll get back to you shortly.
            </p>
          </div>

          <div className="flex flex-col gap-6" id="contact-info-list">
            
            {/* Contact Panel: Email */}
            <div className="flex items-start gap-4 p-4 hover:bg-surface-container-low rounded-2xl transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/10">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="font-sans text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                  Email
                </h3>
                <a
                  href="mailto:hello@portfolio.com"
                  className="font-sans text-sm font-semibold text-on-surface hover:text-primary transition-colors cursor-pointer"
                >
                  hello@portfolio.com
                </a>
              </div>
            </div>

            {/* Contact Panel: Location */}
            <div className="flex items-start gap-4 p-4 hover:bg-surface-container-low rounded-2xl transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/10">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-sans text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                  Location
                </h3>
                <p className="font-sans text-sm font-semibold text-on-surface">
                  San Francisco, CA
                  <span className="block text-xs text-on-surface-variant font-medium mt-0.5">
                    Available Worldwide
                  </span>
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Glass-panel Form Container */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-2xl p-6 md:p-10 relative overflow-hidden">
            
            {/* Abstract glow ornament inside form card */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl pointer-events-none" />

            {status === 'success' ? (
              /* Success Anim Card State */
              <div
                id="contact-form-success"
                className="py-12 px-4 flex flex-col items-center text-center gap-6 animate-scale-up"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shadow-md">
                  <Check size={32} className="animate-pulse" />
                </div>
                <div>
                  <h3 className="font-sans text-xl md:text-2xl font-bold text-on-surface tracking-tight mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="font-sans text-sm text-on-surface-variant max-w-sm leading-relaxed">
                    Thank you, <span className="font-semibold text-primary">{formData.firstName}</span>. Your message is in my inbox and I will respond to your inquiry shortly.
                  </p>
                </div>
                <button
                  id="reset-form-btn"
                  onClick={handleReset}
                  className="px-6 py-3 bg-primary text-on-primary font-sans text-xs font-semibold rounded-full hover:bg-primary-container hover:text-on-primary-container transition-all cursor-pointer shadow-sm hover:shadow-md"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              /* Standard Input Fields Form Layout */
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10" id="contact-form-layout">
                
                {status === 'error' && (
                  <div className="p-4 bg-error-container text-on-error-container rounded-xl flex items-center gap-3 border border-error/15 text-xs font-semibold">
                    <AlertCircle size={16} className="text-error shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div className="flex flex-col">
                    <label className="font-sans text-xs font-semibold text-on-surface-variant mb-1" htmlFor="first-name">
                      First Name <span className="text-primary">*</span>
                    </label>
                    <input
                      className="input-line font-sans text-sm text-on-surface w-full"
                      id="first-name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Jane"
                      type="text"
                      required
                    />
                  </div>

                  {/* Last Name */}
                  <div className="flex flex-col">
                    <label className="font-sans text-xs font-semibold text-on-surface-variant mb-1" htmlFor="last-name">
                      Last Name <span className="text-primary">*</span>
                    </label>
                    <input
                      className="input-line font-sans text-sm text-on-surface w-full"
                      id="last-name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      type="text"
                      required
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex flex-col">
                  <label className="font-sans text-xs font-semibold text-on-surface-variant mb-1" htmlFor="email">
                    Email Address <span className="text-primary">*</span>
                  </label>
                  <input
                    className="input-line font-sans text-sm text-on-surface w-full"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    type="email"
                    required
                  />
                </div>

                {/* Subject Option */}
                <div className="flex flex-col">
                  <label className="font-sans text-xs font-semibold text-on-surface-variant mb-1" htmlFor="subject">
                    Subject (Optional)
                  </label>
                  <input
                    className="input-line font-sans text-sm text-on-surface w-full"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry"
                    type="text"
                  />
                </div>

                {/* Message Body Textarea */}
                <div className="flex flex-col">
                  <label className="font-sans text-xs font-semibold text-on-surface-variant mb-1" htmlFor="message">
                    Message <span className="text-primary">*</span>
                  </label>
                  <textarea
                    className="input-line font-sans text-sm text-on-surface w-full resize-none"
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    rows={4}
                    required
                  />
                </div>

                {/* Footer submit row with helpers */}
                <div className="mt-4 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-outline-variant/40 pt-5">
                  <p className="font-sans text-[11px] text-on-surface-variant max-w-[200px] text-center md:text-left">
                    All fields are required unless marked otherwise.
                  </p>
                  <button
                    id="submit-message-btn"
                    type="submit"
                    className="bg-primary text-on-primary px-8 py-4 rounded-full font-sans text-sm font-semibold hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center justify-center gap-2 group w-full md:w-auto cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5"
                  >
                    <span>Send Message</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
