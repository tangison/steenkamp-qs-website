import type { Metadata } from 'next';
import { SITE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Offline',
  description: 'You appear to be offline. Check your connection and try again.',
};

export default function OfflinePage() {
  return (
    <section className="min-h-[100dvh] sqs-surface-mineral flex flex-col items-center justify-center px-[var(--gutter)]">
      <div className="max-w-[var(--measure)] w-full text-center">
        {/* Measurement line */}
        <div className="measurement-line mb-8 mx-auto max-w-[200px]" />

        {/* Authentic SQS mark */}
        <img src="/brand/mark-dark.svg" alt="SQS" width={48} height={48} className="h-12 w-12 mx-auto mb-8" aria-hidden="true" />

        {/* Coordinate */}
        <span className="sqs-coordinate block mb-4">No connection</span>

        <h1 className="text-sqs-charcoal mb-4" style={{ fontSize: 'var(--step-2)' }}>
          You appear to be offline.
        </h1>

        <p className="text-sqs-charcoal/60 text-[var(--step-0)] leading-relaxed max-w-md mx-auto mb-4">
          Check your connection and try again. This page was saved for offline access, but the rest of the {SITE.shortName} website requires an active internet connection.
        </p>

        <p className="text-sqs-ink-soft text-xs mb-8">
          If your connection is restored, navigate to any page to continue browsing. No data has been lost.
        </p>

        {/* Contact fallback */}
        <div className="measurement-line mb-6 mx-auto max-w-[200px]" />
        <span className="sqs-label block mb-3">Direct contact</span>
        <p className="text-sqs-ink-soft text-xs mb-2">
          Available without an internet connection:
        </p>
        <div className="space-y-2">
          <a href={`tel:${SITE.contact.phone}`} className="text-sqs-charcoal hover:text-sqs-green transition-colors duration-200 font-medium">
            {SITE.contact.phone}
          </a>
          <br />
          <span className="text-sqs-charcoal font-medium">{SITE.contact.email}</span>
          <br />
          <span className="text-sqs-ink-soft">{SITE.location.city}, {SITE.location.country}</span>
        </div>
      </div>
    </section>
  );
}
