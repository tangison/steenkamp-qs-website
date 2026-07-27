'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { SITE, NAV_LINKS, SERVICES } from '@/lib/site-data';
import { MobileMenu } from './mobile-menu';
import { SearchOverlay } from './search-overlay';
import { ServicesDropdown } from './services-dropdown';
import { ScrollToTop } from './scroll-to-top';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }
    return () => document.body.classList.remove('scroll-locked');
  }, [mobileOpen]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (dropdownOpen) {
        setDropdownOpen(false);
        dropdownTriggerRef.current?.focus();
      }
      if (searchOpen) {
        setSearchOpen(false);
      }
      if (mobileOpen) {
        setMobileOpen(false);
      }
    }
  }, [dropdownOpen, searchOpen, mobileOpen]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [dropdownOpen]);

  return (
    <>
      {/* ── Row 1: Utility / accent line ── */}
      <div
        className={`hidden lg:block transition-all duration-300 ease-out ${
          scrolled ? 'h-0 overflow-hidden opacity-0' : 'h-10 opacity-100'
        }`}
      >
        <div className="bg-sqs-green h-10 flex items-center justify-between max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <span className="tracking-[0.08em] uppercase font-bold text-sqs-ink text-xs">
            {SITE.positioning.eyebrow}
          </span>
          <div className="flex items-center gap-4 text-sqs-ink text-xs font-medium">
            <a href={`tel:${SITE.contact.phone}`} className="hover:text-sqs-ink/70 transition-colors">
              {SITE.contact.phone}
            </a>
            <span className="text-sqs-ink/40">|</span>
            <span>Windhoek, Namibia</span>
          </div>
        </div>
      </div>

      {/* ── Row 2: Floating translucent navigation capsule ── */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ease-out ${
          scrolled
            ? 'bg-sqs-ink/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-sqs-green/20'
            : 'bg-sqs-ink/80 backdrop-blur-md border-b border-white/8'
        }`}
      >
        <nav
          className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          aria-label="Primary navigation"
        >
          {/* Desktop navigation: 3-column grid with two-line logo centred */}
          <div className="hidden lg:grid lg:grid-cols-3 items-center h-16 lg:h-[5.5rem]">
            {/* Left group */}
            <div className="flex items-center gap-8">
              <Link href="/" className="text-sqs-white font-semibold text-sm tracking-tight hover:text-sqs-green transition-colors duration-200">
                Home
              </Link>
              <Link href="/about" className="text-sqs-white font-semibold text-sm tracking-tight hover:text-sqs-green transition-colors duration-200">
                About
              </Link>
              <div ref={dropdownRef} className="relative">
                <button
                  ref={dropdownTriggerRef}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setDropdownOpen(!dropdownOpen); } }}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  className="text-sqs-white font-semibold text-sm tracking-tight hover:text-sqs-green transition-colors duration-200 flex items-center gap-1.5"
                >
                  Services
                  <svg className="w-3.5 h-3.5 transition-transform duration-200" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                    <path d="M3 3L6 6L9 9" />
                  </svg>
                </button>
                {dropdownOpen && (
                  <ServicesDropdown
                    onClose={() => setDropdownOpen(false)}
                    returnFocusTo={dropdownTriggerRef}
                  />
                )}
              </div>
            </div>

            {/* Center: Two-line logo (Collins style) — name stacked above tagline */}
            <div className="flex justify-center">
              <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="block group">
                {/* Two-line typographic logo */}
                <div className="flex flex-col items-center leading-none">
                  <span className="text-sqs-white font-bold text-[1.1rem] tracking-[0.06em] uppercase group-hover:text-sqs-green transition-colors duration-200">
                    STEENKAMP
                  </span>
                  <span className="text-sqs-green font-semibold text-[0.65rem] tracking-[0.14em] uppercase mt-1">
                    Quantity Surveyors
                  </span>
                </div>
              </Link>
            </div>

            {/* Right group */}
            <div className="flex items-center justify-end gap-8">
              <Link href="/work" className="text-sqs-white font-semibold text-sm tracking-tight hover:text-sqs-green transition-colors duration-200">
                Work
              </Link>
              <Link href="/contact" className="text-sqs-white font-semibold text-sm tracking-tight hover:text-sqs-green transition-colors duration-200">
                Contact
              </Link>
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search site"
                className="text-sqs-white hover:text-sqs-green transition-colors duration-200 p-1"
              >
                <svg className="w-[1.15rem] h-[1.15rem]" viewBox="0 0 256 256" fill="currentColor">
                  <path d="M232.49 215.51L185 168a92.12 92.12 0 10-17 17l47.51 47.51a12 12 0 0017-17zM148 156a68 68 0 1168-68 68.07 68.07 0 01-68 68z" />
                </svg>
              </button>
              <Link
                href="/contact"
                className="bg-sqs-green text-sqs-ink font-bold text-sm px-6 py-2.5 rounded-sqs-pill hover:bg-[#7BB52A] transition-all duration-200 whitespace-nowrap shadow-sm shadow-sqs-green/40"
              >
                Book a consultation
              </Link>
            </div>
          </div>

          {/* Mobile floating header */}
          <div className="flex items-center justify-between h-14 lg:hidden">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="text-sqs-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-sqs-green transition-colors duration-200"
            >
              {/* Two-line hamburger (Collins style) */}
              <div className="flex flex-col gap-[5px]">
                <span className="block w-[22px] h-[2.5px] bg-sqs-green rounded-full" />
                <span className="block w-[22px] h-[2.5px] bg-sqs-white rounded-full" />
              </div>
            </button>

            {/* Two-line mobile logo */}
            <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="flex flex-col items-center leading-none">
              <span className="text-sqs-white font-bold text-[0.85rem] tracking-[0.06em] uppercase">STEENKAMP</span>
              <span className="text-sqs-green font-semibold text-[0.5rem] tracking-[0.14em] uppercase mt-[2px]">Quantity Surveyors</span>
            </Link>

            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="text-sqs-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-sqs-green transition-colors duration-200"
            >
              <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor">
                <path d="M232.49 215.51L185 168a92.12 92.12 0 10-17 17l47.51 47.51a12 12 0 0017-17zM148 156a68 68 0 1168-68 68.07 68.07 0 01-68 68z" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ScrollToTop />
    </>
  );
}
