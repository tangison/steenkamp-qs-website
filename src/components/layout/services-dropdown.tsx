'use client';

import { RefObject } from 'react';
import Link from 'next/link';
import { SERVICES } from '@/lib/site-data';

interface ServicesDropdownProps {
  onClose: () => void;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
}

export function ServicesDropdown({ onClose }: ServicesDropdownProps) {
  return (
    <div
      className="absolute top-full left-0 mt-2 w-[480px] bg-sqs-ink border border-white/12 rounded-sqs-content shadow-2xl shadow-black/30 z-[60] animate-dropdown-enter overflow-hidden"
      role="menu"
      aria-label="Services menu"
    >
      {/* Thin green accent line at top */}
      <div className="h-[2px] bg-sqs-green" />

      {/* Positioning statement */}
      <div className="px-6 pt-5 pb-3">
        <p className="text-sqs-concrete text-xs leading-relaxed">
          Independent quantity surveying and project oversight for construction projects in Namibia.
        </p>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/10 mx-6" />

      {/* Service links */}
      <div className="px-4 py-3">
        <ul className="space-y-1">
          <li>
            <Link
              href="/services"
              onClick={onClose}
              className="text-sqs-concrete text-sm px-3 py-2 rounded-sqs-content hover:bg-white/8 hover:text-sqs-green transition-all duration-200 min-h-[44px] flex items-center"
              role="menuitem"
            >
              All services overview
            </Link>
          </li>
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                onClick={onClose}
                className="text-sqs-white text-sm font-medium px-3 py-3 rounded-sqs-content hover:bg-white/8 hover:text-sqs-green transition-all duration-200 min-h-[44px] flex items-center gap-3"
                role="menuitem"
              >
                <img src={service.icon} alt="" width={24} height={24} className="w-6 h-6 opacity-70" aria-hidden="true" />
                <div>
                  <span className="block font-semibold">{service.name}</span>
                  <span className="block text-sqs-concrete text-xs mt-0.5">{service.description}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
