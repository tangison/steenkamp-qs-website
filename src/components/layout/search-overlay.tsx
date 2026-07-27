'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { NAV_LINKS, SERVICES } from '@/lib/site-data';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const SEARCH_PAGES = [
  { title: 'Home', href: '/', description: 'Clarity in construction. Independent quantity surveying in Windhoek.' },
  { title: 'About', href: '/about', description: 'Practice, principles and approach.' },
  { title: 'Services', href: '/services', description: 'Overview of all four service areas.' },
  ...SERVICES.map(s => ({ title: s.name, href: `/services/${s.slug}`, description: s.description })),
  { title: 'Work', href: '/work', description: 'Selected work awaiting client approval.' },
  { title: 'Contact', href: '/contact', description: 'Book a consultation or reach SQS in Windhoek.' },
  { title: 'Brand', href: '/brand', description: 'SQS brand identity, colours, typography and motion.' },
  { title: 'Privacy', href: '/privacy', description: 'Demo privacy notice.' },
  { title: 'Sitemap', href: '/sitemap', description: 'Human-readable sitemap.' },
];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      setTimeout(() => {
        setQuery('');
        inputRef.current?.focus();
      }, 100);
    } else {
      previousFocusRef.current?.focus();
    }
  }, [open]);

  const results = query.trim().length > 0
    ? SEARCH_PAGES.filter(page =>
        page.title.toLowerCase().includes(query.toLowerCase()) ||
        page.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const noResults = query.trim().length > 0 && results.length === 0;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[200] bg-sqs-ink/95 backdrop-blur-md flex items-start justify-center pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          {/* Close on backdrop click */}
          <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

          <div
            className="relative w-full max-w-lg mx-4 animate-search-enter"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input */}
            <div className="bg-sqs-mineral rounded-sqs-content border border-sqs-ink/14 shadow-xl overflow-hidden">
              <div className="flex items-center px-4 h-14 border-b border-sqs-ink/14">
                <svg className="w-5 h-5 text-sqs-ink-soft" viewBox="0 0 256 256" fill="currentColor">
                  <path d="M232.49 215.51L185 168a92.12 92.12 0 10-17 17l47.51 47.51a12 12 0 0017-17zM148 156a68 68 0 1168-68 68.07 68.07 0 01-68 68z" />
                </svg>
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search pages, services..."
                  className="flex-1 ml-3 bg-transparent text-sqs-ink placeholder:text-sqs-ink-soft/50 text-base outline-none"
                  aria-label="Search query"
                />
                <button
                  onClick={onClose}
                  aria-label="Close search"
                  className="text-sqs-ink-soft hover:text-sqs-ink p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                >
                  <svg className="w-5 h-5" viewBox="0 0 256 256" fill="currentColor">
                    <path d="M205.66 194.34a8 8 0 01-11.32 11.32L128 139.32l-66.34 66.34a8 8 0 01-11.32-11.32L116.68 128 50.34 61.66a8 8 0 0111.32-11.32L128 116.68l66.34-66.34a8 8 0 0111.32 11.32L139.32 128z" />
                  </svg>
                </button>
              </div>

              {/* Results */}
              <div className="max-h-64 overflow-y-auto">
                {query.trim().length === 0 && (
                  <div className="px-4 py-6 text-sqs-ink-soft text-sm text-center">
                    Type to search across all pages and services
                  </div>
                )}

                {noResults && (
                  <div className="px-4 py-6 text-sqs-ink-soft text-sm text-center">
                    No pages found for &ldquo;{query}&rdquo;
                  </div>
                )}

                {results.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    onClick={onClose}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-sqs-green/10 transition-colors duration-200 min-h-[44px]"
                  >
                    <div>
                      <span className="block text-sqs-ink font-semibold text-sm">{page.title}</span>
                      <span className="block text-sqs-ink-soft text-xs mt-0.5">{page.description}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Keyboard hint */}
            <p className="text-sqs-concrete/60 text-xs text-center mt-3">
              Press <kbd className="bg-sqs-ink/60 text-sqs-concrete px-1.5 py-0.5 rounded text-xs font-mono">Esc</kbd> to close
            </p>
          </div>
        </div>
      )}
    </>
  );
}
