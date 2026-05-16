'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );
    sectionRef?.current?.querySelectorAll('.animate-on-scroll')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  const values = [
  {
    icon:
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>,

    title: 'Accuracy First',
    desc: 'Every document reviewed for completeness before submission.'
  },
  {
    icon:
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>,

    title: 'Confidential',
    desc: 'Your personal information is handled with strict privacy.'
  },
  {
    icon:
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>,

    title: 'Human Support',
    desc: 'Real people, real guidance — not automated responses.'
  },
  {
    icon:
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        </svg>,

    title: 'Multilingual',
    desc: 'We assist clients in English, Spanish, and other languages.'
  }];


  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 overflow-hidden">
      
      {/* Background blob */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 blob-gold pointer-events-none opacity-30" />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-16 items-center">

          {/* Left: Image Column */}
          <div className="lg:col-span-5 animate-on-scroll">
            <div className="relative">
              {/* Gold accent bar */}
              <div className="absolute -left-4 top-8 bottom-8 w-1 bg-gradient-to-b from-primary via-primary/60 to-transparent rounded-full z-10" />

              <div className="relative rounded-sm overflow-hidden aspect-[4/5]">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1e71bafee-1772138143250.png"
                  alt="Professional immigration consultant reviewing documents at a well-lit office desk, formal attire, warm confident expression"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 40vw" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -right-6 bottom-12 bg-card border border-border/60 rounded-sm p-4 gold-border-glow backdrop-blur-sm">
                <div className="text-3xl font-display italic gold-gradient-text">8+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="animate-on-scroll">
              <span className="section-label">About Us</span>
            </div>

            <div className="animate-on-scroll delay-100">
              <h2 className="font-display text-section-lg font-light italic text-foreground tracking-tight leading-tight">
                Trusted Guidance for <span className="gold-gradient-text">Complex Cases</span>
              </h2>
            </div>

            <div className="animate-on-scroll delay-200">
              <div className="gold-divider mb-6" />
              <p className="text-muted-foreground leading-relaxed text-lg font-light">
                The US Immigration Help Center was founded with a single mission: to make the immigration process accessible, transparent, and less overwhelming for individuals and families navigating the US system.
              </p>
            </div>

            <div className="animate-on-scroll delay-300">
              <p className="text-muted-foreground leading-relaxed">
                Our experienced consultants specialize in marriage-based immigration and asylum cases — two of the most nuanced and document-intensive pathways. We prepare, organize, and review your application materials to minimize errors and delays.
              </p>
            </div>

            {/* Important notice */}
            <div className="animate-on-scroll delay-400 bg-primary/5 border border-primary/20 rounded-sm p-4">
              <p className="text-sm text-foreground/70 leading-relaxed">
                <span className="text-primary font-semibold">Important: </span>
                We are not attorneys and do not provide legal advice. Our services focus on document preparation, organization, and consulting guidance. For legal representation, we recommend consulting a licensed immigration attorney.
              </p>
            </div>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4 animate-on-scroll delay-500">
              {values?.map((val) =>
              <div key={val?.title} className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    {val?.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground mb-0.5">{val?.title}</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">{val?.desc}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}