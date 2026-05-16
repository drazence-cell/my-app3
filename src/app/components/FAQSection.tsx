'use client';

import React, { useState, useEffect, useRef } from 'react';

const faqs = [
  {
    q: 'Are you immigration lawyers?',
    a: 'No. We are not attorneys and do not provide legal advice. We are immigration consultants who specialize in document preparation, organization, and case guidance. For legal representation in immigration court or complex legal matters, we recommend consulting a licensed immigration attorney.',
  },
  {
    q: 'What is the difference between a consultant and an attorney?',
    a: 'An immigration attorney provides legal advice, can represent you in court, and handles complex legal strategy. An immigration consultant (like us) assists with document preparation, form completion, evidence organization, and procedural guidance. We cannot represent you in hearings or provide legal opinions.',
  },
  {
    q: 'How do I get started?',
    a: 'Simply contact us via WhatsApp at +38978982054 or email us at usimmigration.helpcenter@gmail.com. We will schedule a free initial consultation to discuss your situation, determine which services are right for you, and provide a clear outline of next steps.',
  },
  {
    q: 'What documents do I need for a marriage-based green card?',
    a: 'The core documents typically include: proof of US citizenship or permanent residency for the petitioner, a valid marriage certificate, proof the marriage is genuine (photos, joint financial records, lease agreements), passport-style photos, medical examination results, and financial support documentation (I-864). We will provide you with a personalized checklist after our consultation.',
  },
  {
    q: 'How long does the asylum application process take?',
    a: 'Asylum timelines vary significantly. Affirmative asylum cases (filed with USCIS when not in removal proceedings) currently take anywhere from 6 months to several years depending on the backlog. Defensive asylum cases (in immigration court) have their own timeline. We help you prepare the strongest possible application to avoid unnecessary delays.',
  },
  {
    q: 'Can you help if I already received a denial?',
    a: 'Yes, in many cases. If you received a denial, we can review your previous application, identify what may have contributed to the denial, and help you prepare a stronger resubmission or appeal package. However, for formal appeals and legal motions, you will need a licensed attorney.',
  },
  {
    q: 'How much do your services cost?',
    a: 'Our fees are flat-rate and disclosed upfront before any work begins. Costs vary depending on the complexity and type of case. Contact us for a free consultation and we will provide a clear quote with no hidden fees or surprises.',
  },
  {
    q: 'Do you offer support in languages other than English?',
    a: 'Yes. We assist clients in English and Spanish, and can coordinate with translation services for other languages. Clear communication is essential for immigration cases, and we want to make sure nothing is lost in translation.',
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, var(--background) 0%, var(--secondary) 50%, var(--background) 100%)' }}
    >
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16">

          {/* Left */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-32 self-start">
            <div className="animate-on-scroll">
              <span className="section-label">FAQ</span>
            </div>
            <div className="animate-on-scroll delay-100">
              <h2 className="font-display text-section-lg font-light italic text-foreground tracking-tight leading-tight">
                Questions <span className="gold-gradient-text">Answered</span>
              </h2>
            </div>
            <div className="animate-on-scroll delay-200">
              <div className="gold-divider mb-4" />
              <p className="text-muted-foreground leading-relaxed text-sm">
                Everything you need to know about our services and the US immigration consulting process. Can&apos;t find your answer?
              </p>
            </div>
            <div className="animate-on-scroll delay-300">
              <a
                href="https://wa.me/38978982054"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold inline-flex text-sm"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Ask Us Directly
              </a>
            </div>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="animate-on-scroll"
                style={{ animationDelay: `${idx * 0.07}s` }}
              >
                <div
                  className={`rounded-sm border transition-all duration-300 cursor-pointer ${
                    openIdx === idx
                      ? 'bg-card border-primary/30 gold-border-glow' :'bg-card/60 border-border/60 hover:border-border'
                  }`}
                  onClick={() => toggle(idx)}
                >
                  <div className="flex items-center justify-between p-5 md:p-6 gap-4 min-h-[44px]">
                    <h3 className="text-base font-medium text-foreground leading-snug">{faq.q}</h3>
                    <div
                      className={`shrink-0 w-8 h-8 rounded-sm border flex items-center justify-center transition-all duration-300 ${
                        openIdx === idx
                          ? 'bg-primary/15 border-primary/30 text-primary rotate-180' :'border-border/60 text-muted-foreground'
                      }`}
                    >
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </div>
                  <div className={`faq-content ${openIdx === idx ? 'open' : ''}`}>
                    <div className="px-5 md:px-6 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border/30 pt-4">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}