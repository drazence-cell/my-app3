'use client';

import React, { useEffect, useRef } from 'react';

const steps = [
  {
    num: '01',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: 'Free Consultation',
    desc: 'Contact us via WhatsApp or email. We discuss your situation, case type, and what documents you currently have.',
    detail: 'Usually under 30 minutes',
  },
  {
    num: '02',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    title: 'Document Review',
    desc: 'We analyze your existing documents, identify missing pieces, and create a personalized checklist for your specific case.',
    detail: 'Detailed checklist provided',
  },
  {
    num: '03',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    title: 'Application Preparation',
    desc: 'We assist in preparing your forms, organizing supporting evidence, and reviewing everything for accuracy and completeness.',
    detail: 'Thorough quality review',
  },
  {
    num: '04',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: 'Submission Support',
    desc: 'Final review, submission guidance, and continued support as you track your case status and respond to any USCIS requests.',
    detail: 'Ongoing follow-up included',
  },
];

export default function ProcessSection() {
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

    const cards = sectionRef.current?.querySelectorAll('.spotlight-card');
    if (!cards) return;
    const handleMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        (card as HTMLElement).style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        (card as HTMLElement).style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    };
    document.addEventListener('mousemove', handleMove);
    return () => {
      observer.disconnect();
      document.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <section id="process" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-30" />
      <div className="absolute top-0 right-1/4 w-96 h-96 blob-gold pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-label mb-4 inline-flex">Our Process</span>
          <h2 className="font-display text-section-lg font-light italic text-foreground tracking-tight leading-tight mt-4">
            From First Contact to <span className="gold-gradient-text">Submission Ready</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto leading-relaxed">
            A clear, four-step process designed to give you confidence at every stage of your immigration journey.
          </p>
        </div>

        {/* Process Cards Grid — NOT a numbered timeline */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="animate-on-scroll"
              style={{ animationDelay: `${idx * 0.12}s` }}
            >
              <div className="spotlight-card rounded-sm bg-card border border-border/60 p-6 h-full flex flex-col gap-5 hover:border-primary/30 transition-colors duration-300">
                {/* Number badge */}
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                    {step.icon}
                  </div>
                  <span className="text-3xl font-display italic text-primary/20 leading-none">{step.num}</span>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-3 flex-1">
                  <h3 className="font-display text-xl italic text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>

                {/* Detail badge */}
                <div className="pt-4 border-t border-border/40">
                  <span className="inline-flex items-center gap-1.5 text-xs text-primary/70">
                    <div className="w-1 h-1 rounded-full bg-primary" />
                    {step.detail}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 animate-on-scroll delay-500">
          <div className="rounded-sm border border-primary/20 bg-primary/5 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl italic text-foreground mb-2">Ready to start your journey?</h3>
              <p className="text-muted-foreground text-sm">Contact us today for a free initial consultation — no commitment required.</p>
            </div>
            <a
              href="https://wa.me/38978982054?text=Hello%2C%20I%27d%20like%20to%20start%20my%20free%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold shrink-0"
            >
              Start Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}