'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { SITE, NAV_LINKS, SERVICES } from '@/lib/site-data';
import { MobileMenu } from './mobile-menu';
import { SearchOverlay } from './search-overlay';
import { ServicesDropdown } from './services-dropdown';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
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

  // Close dropdown on Escape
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

  // Close dropdown on outside click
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
      {/* Row 1: Utility line */}
      <div className={`hidden lg:block transition-all duration-200 ${scrolled ? 'h-0 overflow-hidden opacity-0' : 'h-8 opacity-100'}`}>
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20 h-8 flex items-center justify-between text-xs text-sqs-concrete">
          <span className="tracking-[0.08em] uppercase font-semibold">{SITE.positioning.eyebrow}</span>
          <span>Windhoek, Namibia</span>
        </div>
      </div>

      {/* Row 2: Floating translucent navigation capsule */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ease-out ${
          scrolled
            ? 'bg-sqs-ink/90 backdrop-blur-md border-b border-white/16'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          aria-label="Primary navigation"
        >
          {/* Desktop navigation: 3-column grid with logo centered */}
          <div className="hidden lg:grid lg:grid-cols-3 items-center h-16 lg:h-20">
            {/* Left group */}
            <div className="flex items-center gap-6">
              <Link href="/" className="text-sqs-white font-medium text-sm tracking-tight hover:text-sqs-green transition-colors duration-200">
                Home
              </Link>
              <Link href="/about" className="text-sqs-white font-medium text-sm tracking-tight hover:text-sqs-green transition-colors duration-200">
                About
              </Link>
              <div ref={dropdownRef} className="relative">
                <button
                  ref={dropdownTriggerRef}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setDropdownOpen(!dropdownOpen); } }}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  className="text-sqs-white font-medium text-sm tracking-tight hover:text-sqs-green transition-colors duration-200 flex items-center gap-1"
                >
                  Services
                  <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={dropdownOpen ? 'M3 9L6 6L9 3' : 'M3 3L6 6L9 9'} />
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

            {/* Center: Geometrically centred logo */}
            <div className="flex justify-center">
              <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="block">
                <img
                  src="/brand/logo-lockup-light.svg"
                  alt=""
                  width={180}
                  height={52}
                  className="h-12 lg:h-14 w-auto"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Right group */}
            <div className="flex items-center justify-end gap-6">
              <Link href="/work" className="text-sqs-white font-medium text-sm tracking-tight hover:text-sqs-green transition-colors duration-200">
                Work
              </Link>
              <Link href="/contact" className="text-sqs-white font-medium text-sm tracking-tight hover:text-sqs-green transition-colors duration-200">
                Contact
              </Link>
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search site"
                className="text-sqs-white hover:text-sqs-green transition-colors duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor">
                  <path d="M232.49 215.51L185 168a92.12 92.12 0 10-17 17l47.51 47.51a12 12 0 0017-17zM148 156a68 68 0 1168-68 68.07 68.07 0 01-68 68z" />
                </svg>
              </button>
              <Link
                href="/contact"
                className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap"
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
              className="text-sqs-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor">
                <path d="M224 128a8 8 0 01-8 8H40a8 8 0 010-16h176a8 8 0 018 8zM40 72h176a8 8 0 000-16H40a8 8 0 000 16zm176 112H40a8 8 0 000 16h176a8 8 0 000-16z" />
              </svg>
            </button>
            <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="flex items-center">
              <img
                src="/brand/mark-light.svg"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8"
                aria-hidden="true"
              />
            </Link>
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="text-sqs-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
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
    </>
  );
}
