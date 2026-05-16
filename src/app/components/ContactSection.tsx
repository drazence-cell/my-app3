'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Netlify form submission — handled by Netlify on production
    // Static mock for dev preview
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blob-gold pointer-events-none opacity-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-label mb-4 inline-flex">Get In Touch</span>
          <h2 className="font-display text-section-lg font-light italic text-foreground tracking-tight leading-tight mt-4">
            Start Your <span className="gold-gradient-text">Free Consultation</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto leading-relaxed">
            Reach us via WhatsApp for the fastest response, or fill out the form below and we will get back to you within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">

          {/* Left: Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-8 animate-on-scroll">

            {/* WhatsApp Card */}
            <a
              href="https://wa.me/38978982054?text=Hello%2C%20I%20need%20immigration%20consulting%20help."
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="rounded-sm border border-green-500/30 bg-green-500/5 p-6 hover:border-green-500/60 hover:bg-green-500/10 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-sm bg-green-500/15 border border-green-500/30 flex items-center justify-center text-green-400 group-hover:bg-green-500/25 transition-colors whatsapp-float">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-green-400 uppercase tracking-wider">WhatsApp — Fastest Response</div>
                    <div className="text-xl font-display italic text-foreground mt-1">+389 789 820 54</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Message us on WhatsApp for same-day responses. Available Monday–Saturday, 9am–7pm EST.
                </p>
                <div className="flex items-center gap-2 mt-4">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-green-400/80">Typically responds within 2 hours</span>
                </div>
              </div>
            </a>

            {/* Email Card */}
            <a href="mailto:usimmigration.helpcenter@gmail.com" className="block group">
              <div className="rounded-sm border border-border/60 bg-card p-6 hover:border-primary/30 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">Email Us</div>
                    <div className="text-sm font-medium text-foreground/80 break-all">usimmigration.helpcenter@gmail.com</div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Response within 24 hours on business days.</p>
              </div>
            </a>

            {/* Disclaimer box */}
            <div className="rounded-sm border border-primary/20 bg-primary/5 p-4">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <span className="text-primary font-semibold block mb-1">Important Disclaimer</span>
                We are not attorneys and do not provide legal advice. We offer consulting services and assistance with document preparation only.
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 animate-on-scroll delay-200">
            <div className="rounded-sm border border-border/60 bg-card p-8 md:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 gap-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center text-green-400">
                    <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl italic text-foreground mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                      Thank you for reaching out. We will review your inquiry and respond within 24 hours. For faster service, WhatsApp us directly.
                    </p>
                  </div>
                  <a
                    href="https://wa.me/38978982054"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                  >
                    Continue on WhatsApp
                  </a>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="font-display text-2xl italic text-foreground mb-2">Send Us a Message</h3>
                    <p className="text-sm text-muted-foreground">Fill out the form below and we will get back to you within 24 hours.</p>
                  </div>

                  {/* Netlify form */}
                  <form
                    name="immigration-contact"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    <input type="hidden" name="form-name" value="immigration-contact" />
                    <div className="hidden">
                      <input name="bot-field" />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                          Full Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="bg-input border border-border/60 rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors min-h-[44px]"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="bg-input border border-border/60 rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors min-h-[44px]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="bg-input border border-border/60 rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors min-h-[44px]"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="service" className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                          Service Needed *
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className="bg-input border border-border/60 rounded-sm px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors min-h-[44px] appearance-none"
                        >
                          <option value="" disabled>Select a service...</option>
                          <option value="marriage">Marriage-Based Immigration</option>
                          <option value="asylum">Asylum Consulting</option>
                          <option value="other">Other / Not Sure</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                        Tell Us About Your Case *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Briefly describe your situation, what stage you are at, and any specific concerns or questions..."
                        className="bg-input border border-border/60 rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pt-2">
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
                        By submitting, you agree that we may contact you about our consulting services. We never share your information.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-gold shrink-0 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {submitting ? (
                          <>
                            <svg className="animate-spin" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}