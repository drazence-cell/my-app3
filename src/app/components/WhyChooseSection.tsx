'use client';

import React, { useEffect, useRef } from 'react';

const reasons = [
  {
    num: '01',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Fast Turnaround',
    desc: 'Document reviews completed within 48 hours. WhatsApp responses within 2 hours during business hours. We respect your timeline.',
    stat: '< 2hr',
    statLabel: 'Avg. Response',
  },
  {
    num: '02',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Specialized Expertise',
    desc: 'We focus exclusively on marriage-based immigration and asylum cases — two of the most complex pathways in the US system.',
    stat: '8+',
    statLabel: 'Years Focused',
  },
  {
    num: '03',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Personalized Attention',
    desc: 'No call centers. No automated responses. Every client works directly with a senior consultant who knows your case inside and out.',
    stat: '1-on-1',
    statLabel: 'Dedicated Support',
  },
  {
    num: '04',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Transparent Pricing',
    desc: 'Flat-rate consulting fees with no hidden charges. You know exactly what you\'re paying for before we begin — no surprises.',
    stat: 'Flat Rate',
    statLabel: 'No Hidden Fees',
  },
];

export default function WhyChooseSection() {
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
    <section
      id="why-choose"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, var(--background) 0%, var(--secondary) 50%, var(--background) 100%)' }}
    >
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-30" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 blob-gold pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        <div className="grid lg:grid-cols-12 gap-16 items-start">

          {/* Left: Header */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-32">
            <div className="animate-on-scroll">
              <span className="section-label">Why Choose Us</span>
            </div>
            <div className="animate-on-scroll delay-100">
              <h2 className="font-display text-section-lg font-light italic text-foreground tracking-tight leading-tight">
                Built for <span className="gold-gradient-text">Your Success</span>
              </h2>
            </div>
            <div className="animate-on-scroll delay-200">
              <div className="gold-divider mb-4" />
              <p className="text-muted-foreground leading-relaxed">
                We don&apos;t just prepare documents. We partner with you through one of the most important processes of your life — with clarity, care, and commitment.
              </p>
            </div>
            <div className="animate-on-scroll delay-300">
              <a
                href="https://wa.me/38978982054"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex"
              >
                Start Today
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Stats block */}
            <div className="animate-on-scroll delay-400 mt-4 grid grid-cols-2 gap-4">
              <div className="bg-card border border-border/60 rounded-sm p-4">
                <div className="text-3xl font-display italic gold-gradient-text">500+</div>
                <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Cases Assisted</div>
              </div>
              <div className="bg-card border border-border/60 rounded-sm p-4">
                <div className="text-3xl font-display italic gold-gradient-text">97%</div>
                <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right: Reasons Grid */}
          {/* BENTO AUDIT: Row 1: [col-1 to col-6: Speed cs-6] [col-7 to col-12: Expertise cs-6] */}
          {/* Row 2: [col-1 to col-6: Support cs-6] [col-7 to col-12: Success cs-6] */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
            {reasons.map((reason, idx) => (
              <div
                key={reason.num}
                className="animate-on-scroll"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="spotlight-card rounded-sm bg-card border border-border/60 p-7 h-full flex flex-col gap-5 hover:border-primary/30 transition-colors duration-300">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                      {reason.icon}
                    </div>
                    <span className="text-2xl font-display italic text-primary/20">{reason.num}</span>
                  </div>

                  {/* Title & desc */}
                  <div className="flex flex-col gap-2 flex-1">
                    <h3 className="font-display text-xl italic text-foreground">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{reason.desc}</p>
                  </div>

                  {/* Stat */}
                  <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                    <span className="font-display text-2xl italic gold-gradient-text">{reason.stat}</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{reason.statLabel}</span>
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