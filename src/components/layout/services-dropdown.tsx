'use client';

import { RefObject } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/lib/site-data';

/* ── Premium Editorial Mega-Dropdown ─────────────────────────────
   20px vertical reveal, opacity, delayed image crop.
   Duration: 280-420ms. Easing: decelerate.
   All four services with unique visual treatment.
*/

interface ServicesDropdownProps {
  onClose: () => void;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
}

export function ServicesDropdown({ onClose }: ServicesDropdownProps) {
  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[560px] max-w-[calc(100vw-2rem)] bg-sqs-charcoal border border-white/8 rounded-sqs-content shadow-2xl shadow-black/40 z-[60] animate-dropdown-reveal overflow-hidden"
      role="menu"
      aria-label="Services menu"
    >
      {/* Datum accent — 3px green line */}
      <div className="h-[3px] bg-sqs-green/80" />

      {/* Positioning statement */}
      <div className="px-6 pt-5 pb-2">
        <p className="sqs-label mb-1">Services</p>
        <p className="text-sqs-concrete text-[0.8rem] leading-relaxed max-w-md">
          Independent quantity surveying and project oversight for construction projects in Namibia.
        </p>
      </div>

      {/* Divider */}
      <div className="measurement-line mx-6" />

      {/* Service links — editorial layout, not identical cards */}
      <div className="px-4 py-3">
        <ul className="space-y-1">
          <li>
            <Link
              href="/services"
              onClick={onClose}
              className="text-sqs-concrete text-sm px-3 py-2 rounded-sqs-content hover:bg-sqs-green/10 hover:text-sqs-green transition-all duration-200 min-h-[44px] flex items-center"
              role="menuitem"
            >
              All services overview
            </Link>
          </li>
          {SERVICES.map((service, i) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                onClick={onClose}
                className="text-sqs-mineral text-sm font-medium px-4 py-3.5 rounded-sqs-content hover:bg-sqs-green/8 hover:text-sqs-green transition-all duration-200 min-h-[44px] flex items-center gap-4"
                role="menuitem"
              >
                {/* Icon — Phosphor service icon */}
                <img src={service.icon} alt="" width={28} height={28} className="w-7 h-7 opacity-70" aria-hidden="true" />

                {/* Text block */}
                <div className="flex-1">
                  <span className="block font-semibold text-[0.85rem]">{service.name}</span>
                  <span className="block text-sqs-concrete text-xs mt-0.5">{service.description}</span>
                </div>

                {/* Image detail — small crop per service */}
                <div className="w-[56px] h-[56px] rounded-sqs-content overflow-hidden opacity-60 flex-shrink-0">
                  <img
                    src={service.heroImage}
                    alt=""
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom datum accent */}
      <div className="h-[3px] bg-sqs-green/80" />
    </div>
  );
}
