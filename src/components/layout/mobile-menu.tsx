'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { SITE, NAV_LINKS, SERVICES } from '@/lib/site-data';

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

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      };

      document.addEventListener('keydown', trapFocus);
      return () => {
        document.removeEventListener('keydown', trapFocus);
        previousFocusRef.current?.focus();
      };
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-sqs-ink/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
        style={{ inert: true }}
      />

      {/* Panel */}
      <div
        ref={menuRef}
        className="absolute right-0 top-0 bottom-0 w-[85vw] max-w-sm bg-sqs-ink flex flex-col overflow-y-auto"
      >
        {/* Green accent strip at top */}
        <div className="h-1 bg-sqs-green" />

        {/* Close button row */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-sqs-green/20">
          {/* Two-line logo */}
          <Link href="/" onClick={onClose} className="flex flex-col items-center leading-none">
            <span className="text-sqs-white font-bold text-[0.85rem] tracking-[0.06em] uppercase">STEENKAMP</span>
            <span className="text-sqs-green font-semibold text-[0.5rem] tracking-[0.14em] uppercase mt-[2px]">Quantity Surveyors</span>
          </Link>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close menu"
            className="text-sqs-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-sqs-green transition-colors duration-200"
          >
            <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor">
              <path d="M205.66 194.34a8 8 0 01-11.32 11.32L128 139.32l-66.34 66.34a8 8 0 01-11.32-11.32L116.68 128 50.34 61.66a8 8 0 0111.32-11.32L128 116.68l66.34-66.34a8 8 0 0111.32 11.32L139.32 128z" />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-6 py-6" aria-label="Mobile navigation">
          <ul className="space-y-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                {link.hasDropdown ? (
                  <div>
                    <button
                      onClick={() => setServicesExpanded(!servicesExpanded)}
                      aria-expanded={servicesExpanded}
                      className="text-sqs-white text-lg font-semibold flex items-center justify-between w-full min-h-[44px] hover:text-sqs-green transition-colors duration-200"
                    >
                      Services
                      <svg className="w-4 h-4 text-sqs-green" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={servicesExpanded ? 'M3 9L6 6L9 3' : 'M3 3L6 6L9 9'} />
                      </svg>
                    </button>
                    {servicesExpanded && (
                      <ul className="mt-3 space-y-3 pl-4 border-l-2 border-sqs-green/40">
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
                              className="text-sqs-white text-sm font-medium hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center gap-3"
                            >
                              <img src={service.icon} alt="" width={20} height={20} className="w-5 h-5 opacity-80" aria-hidden="true" />
                              {service.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="text-sqs-white text-lg font-semibold hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact details with green accent */}
        <div className="px-6 py-6 border-t border-sqs-green/20 bg-sqs-ink-soft">
          <div className="measurement-line mb-4" />
          <p className="sqs-label mb-3" style={{ fontSize: '0.65rem' }}>Contact</p>
          <p className="text-sqs-concrete text-sm mb-2">Windhoek, Namibia</p>
          <a href={`tel:${SITE.contact.phone}`} className="text-sqs-green text-sm font-semibold hover:text-sqs-green-vivid transition-colors duration-200 block mb-2">
            {SITE.contact.phone}
          </a>
          <a href={`mailto:${SITE.contact.email}`} className="text-sqs-white text-sm hover:text-sqs-green transition-colors duration-200 block">
            {SITE.contact.email}
          </a>
        </div>

        {/* CTA — bold green */}
        <div className="px-6 py-6">
          <Link
            href="/contact"
            onClick={onClose}
            className="bg-sqs-green text-sqs-ink font-bold text-sm px-6 py-3.5 rounded-sqs-pill block text-center hover:bg-sqs-green-vivid transition-all duration-200 min-h-[44px] sqs-green-glow"
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
