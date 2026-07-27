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
      {/* ── Row 1: Utility line ── */}
      <div
        className={`hidden lg:block transition-all duration-300 ${
          scrolled ? 'h-0 overflow-hidden opacity-0' : 'h-9 opacity-100'
        }`}
      >
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20 h-9 flex items-center justify-between text-[0.68rem] text-sqs-concrete tracking-[0.08em] uppercase font-semibold border-b border-sqs-ink/8">
          <span>{SITE.positioning.eyebrow}</span>
          <span>Windhoek, Namibia</span>
        </div>
      </div>

      {/* ── Row 2: Floating translucent navigation capsule ── */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-sqs-ink/92 backdrop-blur-xl shadow-sm shadow-black/10'
            : 'bg-sqs-ink/70 backdrop-blur-md'
        }`}
      >
        {/* Thin green accent line at very top of nav capsule */}
        <div className={`transition-all duration-300 ${scrolled ? 'h-[2px] bg-sqs-green' : 'h-0'}`} />

        <nav
          className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          aria-label="Primary navigation"
        >
          {/* Desktop navigation: 3-column grid with logo centred */}
          <div className="hidden lg:grid lg:grid-cols-3 items-center h-[4.5rem]">
            {/* Left group */}
            <div className="flex items-center gap-7">
              <Link href="/" className="text-sqs-white font-medium text-[0.82rem] tracking-tight hover:text-sqs-green transition-colors duration-200">
                Home
              </Link>
              <Link href="/about" className="text-sqs-white font-medium text-[0.82rem] tracking-tight hover:text-sqs-green transition-colors duration-200">
                About
              </Link>
              <div ref={dropdownRef} className="relative">
                <button
                  ref={dropdownTriggerRef}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setDropdownOpen(!dropdownOpen); } }}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  className="text-sqs-white font-medium text-[0.82rem] tracking-tight hover:text-sqs-green transition-colors duration-200 flex items-center gap-1.5"
                >
                  Services
                  <svg className="w-3 h-3 transition-transform duration-200" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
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

            {/* Center: Actual SVG logo lockup (light variant for dark nav) */}
            <div className="flex justify-center">
              <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="block">
                <img
                  src="/brand/logo-lockup-light.svg"
                  alt="Steenkamp Quantity Surveyors"
                  width={180}
                  height={52}
                  className="h-[2.8rem] w-auto"
                />
              </Link>
            </div>

            {/* Right group */}
            <div className="flex items-center justify-end gap-7">
              <Link href="/work" className="text-sqs-white font-medium text-[0.82rem] tracking-tight hover:text-sqs-green transition-colors duration-200">
                Work
              </Link>
              <Link href="/contact" className="text-sqs-white font-medium text-[0.82rem] tracking-tight hover:text-sqs-green transition-colors duration-200">
                Contact
              </Link>
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search site"
                className="text-sqs-white/70 hover:text-sqs-green transition-colors duration-200 p-1"
              >
                <svg className="w-[1.1rem] h-[1.1rem]" viewBox="0 0 256 256" fill="currentColor">
                  <path d="M232.49 215.51L185 168a92.12 92.12 0 10-17 17l47.51 47.51a12 12 0 0017-17zM148 156a68 68 0 1168-68 68.07 68.07 0 01-68 68z" />
                </svg>
              </button>
              <Link
                href="/contact"
                className="bg-sqs-green text-sqs-ink font-semibold text-[0.75rem] px-5 py-2 rounded-sqs-pill hover:bg-[#7BB52A] transition-all duration-200 whitespace-nowrap tracking-[0.04em]"
              >
                Book a consultation
              </Link>
            </div>
          </div>

          {/* Mobile floating header */}
          <div className="flex items-center justify-between h-14 lg:hidden">
            {/* Collins-style two-line hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="text-sqs-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-sqs-green transition-colors duration-200"
            >
              <div className="flex flex-col gap-[5px]">
                <span className="block w-[22px] h-[2px] bg-sqs-green rounded-full" />
                <span className="block w-[22px] h-[2px] bg-sqs-white/80 rounded-full" />
              </div>
            </button>

            {/* Actual SVG mark logo (light variant) */}
            <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="flex items-center">
              <img
                src="/brand/mark-light.svg"
                alt="SQS"
                width={36}
                height={36}
                className="h-9 w-9"
              />
            </Link>

            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="text-sqs-white/70 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-sqs-green transition-colors duration-200"
            >
              <svg className="w-[1.1rem] h-[1.1rem]" viewBox="0 0 256 256" fill="currentColor">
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
