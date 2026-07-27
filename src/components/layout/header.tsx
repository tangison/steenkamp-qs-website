'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { SITE, NAV_LINKS, SERVICES } from '@/lib/site-data';
import { MobileMenu } from './mobile-menu';
import { SearchOverlay } from './search-overlay';
import { ServicesDropdown } from './services-dropdown';
import { ScrollToTop } from './scroll-to-top';

/* ── Floating Navigation Capsule ─────────────────────────────
   Detached from viewport edges. 3-column grid with logo centred.
   Transparent over hero → controlled surface after scroll.
   Premium motion: state transition at 420ms.
*/

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const activeRoute = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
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
      if (dropdownOpen) { setDropdownOpen(false); dropdownTriggerRef.current?.focus(); }
      if (searchOpen) { setSearchOpen(false); }
      if (mobileOpen) { setMobileOpen(false); }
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

  const isDarkSurface = !scrolled;

  return (
    <>
      {/* ── Optional context line — tiny, disappears after scroll ── */}
      <div
        className={`hidden lg:block transition-all ${
          scrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-8 opacity-100'
        }`}
        style={{ margin: `var(--nav-float-margin) var(--nav-float-margin) 0 var(--nav-float-margin)` }}
      >
        <div className="flex items-center justify-between text-[var(--step--2)] tracking-[0.12em] uppercase font-medium"
          style={{ color: isDarkSurface ? 'var(--sqs-concrete)' : 'var(--sqs-green)' }}
        >
          <span>{SITE.positioning.eyebrow}</span>
          <span style={{ opacity: 0.6 }}>Windhoek, Namibia</span>
        </div>
      </div>

      {/* ── Floating navigation capsule ── */}
      <header
        className={`fixed z-50 w-full transition-all motion-safe:animate-none ${
          scrolled
            ? 'bg-sqs-charcoal/95 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
        style={{
          top: scrolled ? '0' : '0',
          margin: scrolled ? '0' : `var(--nav-float-margin)`,
          borderRadius: scrolled ? '0' : '0',
          transitionDuration: 'var(--dur-standard)',
          transitionTimingFunction: 'var(--ease-premium)',
        }}
      >
        {/* Datum indicator — animated green dot for active route */}
        <div className={`transition-all ${scrolled ? 'h-[3px]' : 'h-0'}`}>
          <div className="h-full bg-sqs-green" style={{ maxWidth: '30%', marginLeft: 'auto', marginRight: 'auto' }} />
        </div>

        <nav
          className="mx-auto"
          style={{
            maxWidth: 'var(--content-max)',
            padding: scrolled ? '0 var(--gutter)' : `0 calc(var(--gutter) + var(--nav-float-margin))`,
          }}
          aria-label="Primary navigation"
        >
          {/* ── Desktop: 3-column grid with logo centred ── */}
          <div className="hidden lg:grid lg:grid-cols-3 items-center h-[4.5rem]">
            {/* Left group: Home, About, Services */}
            <div className="flex items-center gap-8">
              <NavLink href="/" label="Home" active={activeRoute === '/'} dark={isDarkSurface} />
              <NavLink href="/about" label="About" active={activeRoute === '/about'} dark={isDarkSurface} />
              <div ref={dropdownRef} className="relative">
                <button
                  ref={dropdownTriggerRef}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setDropdownOpen(!dropdownOpen); } }}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  className={`font-medium text-[0.85rem] tracking-tight flex items-center gap-2 transition-colors duration-200 min-h-[44px] ${
                    isDarkSurface ? 'text-sqs-mineral/80 hover:text-sqs-green' : 'text-sqs-charcoal hover:text-sqs-green'
                  }`}
                >
                  Services
                  <svg className={`w-3 h-3 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M3 7L6 4L9 7" />
                  </svg>
                  {/* Active datum dot */}
                  {activeRoute.startsWith('/services') && (
                    <span className="w-[6px] h-[6px] bg-sqs-green rounded-full motion-safe:animate-pulse" />
                  )}
                </button>
                {dropdownOpen && (
                  <ServicesDropdown
                    onClose={() => setDropdownOpen(false)}
                    returnFocusTo={dropdownTriggerRef}
                  />
                )}
              </div>
            </div>

            {/* Centre: Authentic SQS logo lockup */}
            <div className="flex justify-center">
              <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="block">
                <img
                  src="/brand/logo-lockup-light.svg"
                  alt="Steenkamp Quantity Surveyors"
                  width={180}
                  height={52}
                  className="h-[2.6rem] w-auto transition-opacity"
                  style={{ opacity: scrolled ? 1 : 0.9 }}
                />
              </Link>
            </div>

            {/* Right group: Work, Search, Contact */}
            <div className="flex items-center justify-end gap-8">
              <NavLink href="/work" label="Work" active={activeRoute === '/work'} dark={isDarkSurface} />
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search site"
                className={`p-2 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors duration-200 ${
                  isDarkSurface ? 'text-sqs-mineral/60 hover:text-sqs-green' : 'text-sqs-charcoal/60 hover:text-sqs-green'
                }`}
              >
                <svg className="w-[1.15rem] h-[1.15rem]" viewBox="0 0 256 256" fill="currentColor">
                  <path d="M232.49 215.51L185 168a92.12 92.12 0 10-17 17l47.51 47.51a12 12 0 0017-17zM148 156a68 68 0 1168-68 68.07 68.07 0 01-68 68z" />
                </svg>
              </button>
              <NavLink href="/contact" label="Contact" active={activeRoute === '/contact'} dark={isDarkSurface} />
            </div>
          </div>

          {/* ── Mobile: floating compact capsule ── */}
          <div className="flex items-center justify-between h-14 lg:hidden">
            {/* Menu button */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="text-sqs-mineral p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-sqs-green transition-colors duration-200"
            >
              <div className="flex flex-col gap-[5px]">
                <span className="block w-[20px] h-[2px] bg-sqs-green rounded-full" />
                <span className="block w-[20px] h-[2px] bg-sqs-mineral/80 rounded-full" />
              </div>
            </button>

            {/* Centre: Authentic SQS mark — core mark must appear on mobile */}
            <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="flex items-center">
              <img
                src="/brand/mark-light.svg"
                alt="SQS"
                width={36}
                height={36}
                className="h-9 w-9"
              />
            </Link>

            {/* Search icon */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="text-sqs-mineral/60 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-sqs-green transition-colors duration-200"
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

/* ── NavLink — datum indicator for active route ── */
function NavLink({ href, label, active, dark }: { href: string; label: string; active: boolean; dark: boolean }) {
  return (
    <Link
      href={href}
      className={`font-medium text-[0.85rem] tracking-tight transition-colors duration-200 min-h-[44px] flex items-center relative ${
        dark ? (active ? 'text-sqs-green' : 'text-sqs-mineral/80 hover:text-sqs-green') : (active ? 'text-sqs-green' : 'text-sqs-charcoal hover:text-sqs-green')
      }`}
    >
      {label}
      {active && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[6px] h-[6px] bg-sqs-green rounded-full motion-safe:animate-pulse" />
      )}
    </Link>
  );
}
