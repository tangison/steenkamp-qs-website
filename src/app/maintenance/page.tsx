import type { Metadata } from 'next';
import { SITE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Maintenance',
  description: `${SITE.legalName} website is temporarily undergoing scheduled maintenance.`,
};

/* ── Maintenance — Measurement-themed system state ── */
export default function MaintenancePage() {
  return (
    <section className="min-h-[100dvh] sqs-surface-mineral flex flex-col items-center justify-center px-[var(--gutter)]">
      <div className="max-w-[var(--measure)] w-full text-center">
        {/* Measurement line */}
        <div className="measurement-line mb-8 mx-auto max-w-[200px]" />

        {/* Authentic SQS mark */}
        <img src="/brand/mark-dark.svg" alt="SQS" width={48} height={48} className="h-12 w-12 mx-auto mb-8" aria-hidden="true" />

        {/* Coordinate */}
        <span className="sqs-coordinate block mb-4">Scheduled maintenance</span>

        {/* Message */}
        <h1 className="text-sqs-charcoal mb-4" style={{ fontSize: 'var(--step-2)' }}>
          This site is temporarily undergoing scheduled maintenance.
        </h1>

        <p className="text-sqs-charcoal/60 text-[var(--step-0)] leading-relaxed max-w-md mx-auto mb-4">
          {SITE.legalName} is performing planned updates. The website will return shortly. No data has been lost and no enquiries have been affected.
        </p>

        <p className="text-sqs-concrete text-xs mb-8">
          Expected return: within 2 hours. If the site remains unavailable beyond this window, contact the practice directly.
        </p>

        {/* Contact fallback */}
        <div className="measurement-line mb-6 mx-auto max-w-[200px]" />
        <span className="sqs-label block mb-3">Direct contact</span>
        <div className="space-y-2">
          <a href={`tel:${SITE.contact.phone}`} className="text-sqs-charcoal hover:text-sqs-green transition-colors duration-200 font-medium">
            {SITE.contact.phone}
          </a>
          <br />
          <a href={`mailto:${SITE.contact.email}`} className="text-sqs-charcoal hover:text-sqs-green transition-colors duration-200 font-medium">
            {SITE.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
