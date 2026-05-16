'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function ServicesSection() {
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

  const marriageFeatures = [
  'I-130 Petition preparation assistance',
  'I-485 Adjustment of Status documents',
  'Affidavit of Support (I-864) guidance',
  'Joint sponsor documentation',
  'Evidence package organization',
  'Interview preparation checklist',
  'Green card renewal (I-90) assistance',
  'Conditional residency removal (I-751)'];


  const asylumFeatures = [
  'I-589 Application preparation',
  'Personal statement organization',
  'Supporting evidence compilation',
  'Country conditions research guidance',
  'Deadline tracking and reminders',
  'Document translation coordination',
  'USCIS correspondence review',
  'Work authorization (EAD) guidance'];


  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, var(--background) 0%, var(--secondary) 50%, var(--background) 100%)' }}>
      
      {/* Grid bg */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="animate-on-scroll">
            <span className="section-label mb-4 inline-flex">Our Services</span>
            <h2 className="font-display text-section-lg font-light italic text-foreground tracking-tight leading-tight">
              Two Pathways, <span className="gold-gradient-text">One Trusted Team</span>
            </h2>
          </div>
          <div className="animate-on-scroll delay-200 max-w-sm">
            <p className="text-muted-foreground leading-relaxed text-sm">
              We specialize in the two most document-intensive immigration pathways — ensuring your paperwork is complete, organized, and ready.
            </p>
          </div>
        </div>

        {/* Bento Grid — 2 cards: col-7 + col-5 */}
        <div className="grid lg:grid-cols-12 gap-6">

          {/* Marriage-Based Immigration — col-span-7 */}
          {/* BENTO AUDIT: Row 1: [col-1 to col-7: MarriageCard cs-7] [col-8 to col-12: AsylumCard cs-5] */}
          <div className="lg:col-span-7 animate-on-scroll">
            <div className="spotlight-card rounded-sm bg-card border border-border/60 overflow-hidden h-full flex flex-col gold-border-glow">
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1a1185cdd-1772096788546.png"
                  alt="Couple reviewing immigration documents together at kitchen table, warm indoor lighting, hopeful atmosphere"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 58vw" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="section-label">Service 01</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col gap-6 flex-1">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <h3 className="font-display text-2xl italic text-foreground">Marriage-Based Immigration</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    Uniting families through the US immigration system. We help spouses of US citizens and permanent residents prepare complete, accurate petitions and adjustment of status applications.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-2">
                  {marriageFeatures.map((feature) =>
                  <div key={feature} className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                      <span className="text-xs text-muted-foreground leading-relaxed">{feature}</span>
                    </div>
                  )}
                </div>

                <div className="mt-auto pt-4 border-t border-border/40 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Average case timeline: 8–24 months</span>
                  <a
                    href="https://wa.me/38978982054?text=Hello%2C%20I%20need%20help%20with%20marriage-based%20immigration."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold text-xs py-2 px-4">
                    
                    Get Started
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Asylum Consulting — col-span-5 */}
          <div className="lg:col-span-5 animate-on-scroll delay-200">
            <div className="spotlight-card rounded-sm bg-card border border-border/60 overflow-hidden h-full flex flex-col">
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1bed334b8-1765511197115.png"
                  alt="Person sitting at desk writing documents, focused expression, soft window light, peaceful indoor setting"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 42vw" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="section-label">Service 02</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col gap-6 flex-1">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h3 className="font-display text-2xl italic text-foreground">Asylum Consulting</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    Seeking protection in the United States requires a thorough, well-documented application. We help you organize your case and prepare the strongest possible file.
                  </p>
                </div>

                <div className="space-y-2">
                  {asylumFeatures.map((feature) =>
                  <div key={feature} className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </div>
                      <span className="text-xs text-muted-foreground leading-relaxed">{feature}</span>
                    </div>
                  )}
                </div>

                <div className="mt-auto pt-4 border-t border-border/40 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Affirmative & Defensive</span>
                  <a
                    href="https://wa.me/38978982054?text=Hello%2C%20I%20need%20help%20with%20asylum%20consulting."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-gold text-xs py-2 px-4">
                    
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}