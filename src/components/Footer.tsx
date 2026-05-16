import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="relative border-t border-border/40 bg-secondary/30">
      {/* Top highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* Disclaimer */}
      <div className="bg-muted/50 border-b border-border/40 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            <span className="text-primary font-semibold">⚠ Disclaimer: </span>
            We are not attorneys and do not provide legal advice. We offer consulting services and assistance with document preparation only. For legal representation, please consult a licensed immigration attorney.
          </p>
        </div>
      </div>

      {/* Main footer row */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <AppLogo size={36} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
            <span className="font-display font-medium text-foreground text-base hidden sm:block">
              US Immigration Help Center
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium">
              About
            </Link>
            <Link href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium">
              Services
            </Link>
            <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium">
              Contact
            </Link>
            <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium">
              FAQ
            </Link>
          </nav>

          {/* Social / Contact */}
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/38978982054"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="WhatsApp"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
            <a
              href="mailto:usimmigration.helpcenter@gmail.com"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Email"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 8l5 3.5L19 4" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 8l10 6 10-6" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 US Immigration Help Center. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}