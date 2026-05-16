'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleWhatsApp = () => {
    window.open('https://wa.me/38978982054?text=Hello%2C%20I%20need%20help%20with%20US%20immigration%20consulting.', '_blank');
  };

  const handleLearnMore = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.spotlight-card');
    if (!cards) return;
    const handleMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (card as HTMLElement).style.setProperty('--mouse-x', `${x}px`);
        (card as HTMLElement).style.setProperty('--mouse-y', `${y}px`);
      });
    };
    document.addEventListener('mousemove', handleMove);
    return () => document.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
      aria-label="Hero">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1643209218631-b63e4336f45d"
          alt="American flag and courthouse columns in soft morning light, authoritative civic architecture with pale blue sky"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw" />
        
        <div className="hero-overlay absolute inset-0 z-10" />
      </div>

      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern z-10 pointer-events-none opacity-60" />

      {/* Vertical Beam Lines */}
      <div className="absolute inset-0 z-10 flex justify-between px-6 md:px-24 pointer-events-none">
        <div className="relative w-px h-full overflow-hidden" style={{ background: 'rgba(201,168,76,0.06)' }}>
          <div className="beam" />
        </div>
        <div className="hidden md:block relative w-px h-full overflow-hidden" style={{ background: 'rgba(201,168,76,0.06)' }}>
          <div className="beam beam-delay-1" />
        </div>
        <div className="hidden lg:block relative w-px h-full overflow-hidden" style={{ background: 'rgba(201,168,76,0.06)' }}>
          <div className="beam beam-delay-2" />
        </div>
        <div className="relative w-px h-full overflow-hidden" style={{ background: 'rgba(201,168,76,0.06)' }}>
          <div className="beam beam-delay-3" />
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 pb-20 pt-32 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-end">

          {/* Left: Main Content */}
          <div className="lg:col-span-8 flex flex-col gap-8">

            {/* Eyebrow label */}
            <div className="animate-in delay-100 opacity-0">
              <span className="section-label">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-gold" />
                Professional Immigration Consulting
              </span>
            </div>

            {/* Headline */}
            <div className="animate-in delay-200 opacity-0">
              <h1 className="font-display text-hero-xl font-light italic text-foreground tracking-tight leading-none">
                <span className="block text-foreground/80">Navigate Your</span>
                <span className="block gold-gradient-text">Path to America.</span>
              </h1>
            </div>

            {/* Subheadline */}
            <div className="animate-in delay-300 opacity-0">
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed font-light">
                Expert document preparation and personalized consulting for marriage-based immigration and asylum cases. We guide you through every step — clearly, confidently, correctly.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-in delay-400 opacity-0">
              <button onClick={handleWhatsApp} className="btn-gold">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Free Consultation
              </button>
              <button onClick={handleLearnMore} className="btn-outline-gold">
                Learn More
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 animate-in delay-500 opacity-0">
              {[
              { label: 'Cases Assisted', value: '500+' },
              { label: 'Success Rate', value: '97%' },
              { label: 'Avg. Response', value: '< 2hrs' }].
              map((badge) =>
              <div key={badge.label} className="flex items-center gap-3 border-l-2 border-primary/40 pl-3">
                  <div>
                    <div className="font-display text-2xl font-medium gold-gradient-text">{badge.value}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{badge.label}</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Stats Card */}
          <div className="lg:col-span-4 flex flex-col gap-4 animate-in delay-600 opacity-0">
            <div className="spotlight-card rounded-sm bg-card/80 backdrop-blur border border-border/60 p-6 gold-border-glow">
              <div className="text-xs text-muted-foreground uppercase tracking-widest mb-4 font-medium">
                Why Start Today
              </div>
              <div className="space-y-4">
                {[
                { label: 'Processing Time Saved', val: 'Up to 40%', bars: 7 },
                { label: 'Document Accuracy', val: '99.2%', bars: 8 },
                { label: 'Client Satisfaction', val: '4.9 / 5', bars: 7 }].
                map((item) =>
                <div key={item.label} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-muted-foreground">{item.label}</span>
                      <span className="text-sm font-display italic text-primary">{item.val}</span>
                    </div>
                    <div className="seg-bar">
                      {Array.from({ length: 8 }).map((_, i) =>
                    <div
                      key={i}
                      className="seg-bar-item"
                      style={{
                        background: i < item.bars ?
                        'rgba(201,168,76,0.75)' :
                        'rgba(201,168,76,0.12)'
                      }} />

                    )}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-border/40">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-green-400/80 font-medium tracking-wide">Available for consultation now</span>
                </div>
              </div>
            </div>

            {/* Email quick contact */}
            <a
              href="mailto:usimmigration.helpcenter@gmail.com"
              className="spotlight-card rounded-sm bg-card/60 backdrop-blur border border-border/40 p-4 flex items-center gap-3 hover:border-primary/40 transition-colors group">
              
              <div className="w-9 h-9 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Email Us Directly</div>
                <div className="text-sm text-foreground/80 font-medium truncate">usimmigration.helpcenter@gmail.com</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-20 pointer-events-none"
      style={{ background: 'linear-gradient(to top, var(--background), transparent)' }} />
      
    </section>);

}