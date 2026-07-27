import type { Metadata } from 'next';
import { SITE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Offline',
  description: 'You appear to be offline. Check your connection and try again.',
};

export default function OfflinePage() {
  return (
    <section className="min-h-[100dvh] flex flex-col items-center justify-center px-5 md:px-8 lg:px-12 xl:px-20">
      <div className="max-max-w-[43rem] w-full text-center">
        {/* Green datum line accent */}
        <div className="measurement-line mb-8 mx-auto max-w-[200px]" />

        {/* SQS mark */}
        <div className="mb-8">
          <img
            src="/brand/mark-dark.svg"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 mx-auto"
            aria-hidden="true"
          />
        </div>

        {/* Eyebrow */}
        <p className="sqs-label text-sqs-concrete mb-4">No connection</p>

        {/* Message */}
        <h1 className="mb-6">
          You appear to be offline.
        </h1>

        <p className="text-sqs-ink-soft max-max-w-[43rem] mx-auto mb-4">
          Check your connection and try again. This page was saved for offline
          access, but the rest of the {SITE.shortName} website requires an
          active internet connection to load current content and submit enquiries.
        </p>

        <p className="text-sqs-concrete text-xs mb-8">
          If your connection is restored, navigate to any page to continue
          browsing. No data has been lost.
        </p>

        {/* Contact fallback */}
        <div className="measurement-line mb-6 mx-auto max-w-[200px]" />
        <p className="sqs-label text-sqs-green mb-3">Direct contact</p>
        <p className="text-sqs-ink-soft text-xs mb-2">
          These details are available without an internet connection:
        </p>
        <div className="space-y-2">
          <a
            href={`tel:${SITE.contact.phone}`}
            className="text-sqs-ink hover:text-sqs-green transition-colors duration-200"
          >
            {SITE.contact.phone}
          </a>
          <br />
          <span className="text-sqs-ink">
            {SITE.contact.email}
          </span>
          <br />
          <span className="text-sqs-ink-soft">
            {SITE.location.city}, {SITE.location.country}
          </span>
        </div>
      </div>
    </section>
  );
}
