'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
{
  num: '01',
  quote: 'The team at US Immigration Help Center guided us through every document for our marriage-based green card. We were so confused before — they made it clear and manageable. Approved on first submission.',
  name: 'Maria Gonzalez',
  role: 'Marriage-Based Green Card',
  location: 'Los Angeles, CA',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_18403c4e4-1763295192007.png",
  photoAlt: 'Latina woman smiling warmly, dark hair, bright natural light background, confident expression',
  outcome: 'Approved First Try'
},
{
  num: '02',
  quote: 'I was terrified about my asylum application. The consultants helped me organize my personal statement and evidence package. Professional, compassionate, and incredibly thorough. I cannot thank them enough.',
  name: 'Ahmed Al-Rashid',
  role: 'Asylum Application',
  location: 'Houston, TX',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_184e5f4b2-1763294080263.png",
  photoAlt: 'Middle Eastern man in his 30s, professional appearance, neutral background, calm expression',
  outcome: 'Asylum Granted'
},
{
  num: '03',
  quote: 'After struggling with the I-130 forms on my own and getting rejected, I found this team. They identified exactly what was missing and helped me build a complete package. Second application was approved.',
  name: 'Jennifer Park',
  role: 'I-130 Petition',
  location: 'New York, NY',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1c66d287a-1772225344522.png",
  photoAlt: 'Korean-American woman, professional office setting, soft lighting, confident smile',
  outcome: 'Petition Approved'
},
{
  num: '04',
  quote: 'The WhatsApp support was incredible. Questions answered within hours. They helped with my I-485 adjustment of status and kept me informed throughout. Worth every penny of the consulting fee.',
  name: 'Emmanuel Okafor',
  role: 'Adjustment of Status',
  location: 'Atlanta, GA',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a507f60d-1772094668618.png",
  photoAlt: 'Nigerian-American man in his late 20s, bright smile, casual professional attire, warm lighting',
  outcome: 'Status Adjusted'
},
{
  num: '05',
  quote: 'My wife is from Ukraine and the process was overwhelming. The consultants spoke to us patiently, helped organize everything, and we felt supported the entire way. Green card received in 14 months.',
  name: 'David Kowalski',
  role: 'Spousal Visa',
  location: 'Chicago, IL',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1ca12a4b8-1772225855390.png",
  photoAlt: 'Polish-American man in his 40s, casual sweater, outdoor natural lighting, relaxed smile',
  outcome: 'Green Card Received'
},
{
  num: '06',
  quote: 'Affordable, professional, and genuinely caring. They explained every form in plain language and made sure I understood what I was submitting. My asylum case was organized better than I ever could alone.',
  name: 'Priya Sharma',
  role: 'Asylum Consulting',
  location: 'Seattle, WA',
  photo: "https://img.rocket.new/generatedImages/rocket_gen_img_116c25781-1772220281105.png",
  photoAlt: 'South Asian woman in her 30s, professional setting, confident direct gaze, warm indoor light',
  outcome: 'Case Organized'
}];


export default function TestimonialsSection() {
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
    <section id="testimonials" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-30" />
      <div className="absolute top-1/4 right-0 w-96 h-96 blob-gold pointer-events-none opacity-15" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="section-label mb-4 inline-flex">Client Stories</span>
          <h2 className="font-display text-section-lg font-light italic text-foreground tracking-tight leading-tight mt-4">
            Real People, <span className="gold-gradient-text">Real Results</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto leading-relaxed">
            From marriage petitions to asylum grants — our clients share their experiences navigating the US immigration system with our guidance.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, idx) =>
          <div
            key={t.num}
            className="animate-on-scroll"
            style={{ animationDelay: `${idx * 0.1}s` }}>
            
              <div className="spotlight-card rounded-sm bg-card border border-border/60 p-7 h-full flex flex-col justify-between hover:border-primary/20 transition-colors duration-300">
                <div className="flex flex-col gap-6">
                  {/* Profile */}
                  <div className="flex items-start justify-between border-b border-border/40 pb-5">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-11 h-11 rounded-sm overflow-hidden">
                          <AppImage
                          src={t.photo}
                          alt={t.photoAlt}
                          width={44}
                          height={44}
                          className="object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
                        
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-card" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{t.name}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{t.location}</div>
                      </div>
                    </div>
                    <span className="text-2xl font-display italic text-primary/20">{t.num}</span>
                  </div>

                  {/* Quote */}
                  <p className="font-display text-lg italic font-light text-foreground/80 leading-snug">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-5 border-t border-border/30 mt-4">
                  <div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                    <div className="text-xs text-primary/70 font-medium mt-0.5">{t.outcome}</div>
                  </div>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary/40">
                    <path d="M7 17l9.2-9.2M17 17V7H7" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}