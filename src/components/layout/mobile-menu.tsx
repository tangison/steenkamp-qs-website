'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { SITE, NAV_LINKS, SERVICES } from '@/lib/site-data';

/* ── Editorial Off-Canvas Mobile Menu ─────────────────────────────
   Full logo lockup at top (per client override).
   Oversized route typography. Expandable Services accordion.
   Transform + opacity. Focus trap. Escape. Scroll lock.
   Staggered route reveal. Designed page, not default drawer.
*/

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      closeButtonRef.current?.focus();
      const trapFocus = (e: KeyboardEvent) => {
        if (e.key !== 'Tab') return;
        if (!menuRef.current) return;
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, input, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      };
      document.addEventListener('keydown', trapFocus);
      return () => { document.removeEventListener('keydown', trapFocus); previousFocusRef.current?.focus(); };
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-sqs-charcoal/85 backdrop-blur-md animate-overlay-enter" onClick={onClose} aria-hidden="true" />

      {/* Panel */}
      <div
        ref={menuRef}
        className="absolute right-0 top-0 bottom-0 w-[88vw] max-w-md bg-sqs-ink flex flex-col overflow-y-auto animate-slide-from-right"
        style={{ animationDuration: 'var(--dur-overlay)', animationTimingFunction: 'var(--ease-decelerate)' }}
      >
        {/* 3px datum accent */}
        <div className="h-[3px] bg-sqs-green/80" />

        {/* Close row with full logo lockup */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-white/8">
          {/* Full logo lockup — must appear on mobile per client override */}
          <Link href="/" onClick={onClose} aria-label="Steenkamp Quantity Surveyors — Home" className="flex items-center">
            <img
              src="/brand/logo-lockup-light.svg"
              alt="Steenkamp Quantity Surveyors"
              width={120}
              height={34}
              className="h-[1.6rem] w-auto"
            />
          </Link>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close menu"
            className="text-sqs-mineral/70 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-sqs-green transition-colors duration-200"
          >
            <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor">
              <path d="M205.66 194.34a8 8 0 01-11.32 11.32L128 139.32l-66.34 66.34a8 8 0 01-11.32-11.32L116.68 128 50.34 61.66a8 8 0 0111.32-11.32L128 116.68l66.34-66.34a8 8 0 0111.32 11.32L139.32 128z" />
            </svg>
          </button>
        </div>

        {/* Navigation — oversized route typography */}
        <nav className="flex-1 px-8 py-10" aria-label="Mobile navigation">
          <ul className="space-y-6">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href} className={`animate-masked-reveal-down stagger-${i + 1}`}>
                {'hasDropdown' in link && link.hasDropdown ? (
                  <div>
                    <button
                      onClick={() => setServicesExpanded(!servicesExpanded)}
                      aria-expanded={servicesExpanded}
                      className="text-sqs-mineral text-[1.8rem] font-bold tracking-tight flex items-center justify-between w-full min-h-[44px] hover:text-sqs-green transition-colors duration-200"
                    >
                      Services
                      <svg className={`w-5 h-5 text-sqs-green/70 transition-transform duration-200 ${servicesExpanded ? 'rotate-180' : ''}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M3 7L6 4L9 7" />
                      </svg>
                    </button>
                    {servicesExpanded && (
                      <div className="mt-4 animate-masked-reveal-down">
                        {/* 3px green border-left on accordion */}
                        <ul className="space-y-4 border-b border-sqs-green/40 rounded-none pb-3">
                          <li>
                            <Link href="/services" onClick={onClose} className="text-sqs-concrete text-sm hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center">
                              All services overview
                            </Link>
                          </li>
                          {SERVICES.map((service) => (
                            <li key={service.slug}>
                              <Link
                                href={`/services/${service.slug}`}
                                onClick={onClose}
                                className="text-sqs-mineral text-[0.9rem] font-medium hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center gap-3"
                              >
                                <img src={service.icon} alt="" width={20} height={20} className="w-5 h-5 opacity-70" aria-hidden="true" />
                                {service.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="text-sqs-mineral text-[1.8rem] font-bold tracking-tight hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact details */}
        <div className="px-8 py-6 border-t border-white/8">
          <p className="sqs-label mb-3">Contact</p>
          <div className="space-y-2">
            <p className="text-sqs-concrete text-xs">Windhoek, Namibia</p>
            <a href={`tel:${SITE.contact.phone}`} className="text-sqs-mineral text-sm font-medium hover:text-sqs-green transition-colors duration-200">
              {SITE.contact.phone}
            </a>
            <a href={`mailto:${SITE.contact.email}`} className="text-sqs-mineral text-sm font-medium hover:text-sqs-green transition-colors duration-200">
              {SITE.contact.email}
            </a>
          </div>
        </div>

        {/* CTA */}
        <div className="px-8 py-5">
          <Link
            href="/contact"
            onClick={onClose}
            className="bg-sqs-green text-sqs-charcoal font-semibold text-sm px-7 py-3.5 rounded-sqs-pill block text-center hover:bg-sqs-green-dark transition-all duration-200 min-h-[44px] sqs-btn-press"
          >
            Get a cost assessment
          </Link>
        </div>
      </div>
    </div>
  );
}
