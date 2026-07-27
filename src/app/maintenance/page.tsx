import type { Metadata } from 'next';
import { SITE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Maintenance',
  description: `${SITE.legalName} website is temporarily undergoing scheduled maintenance.`,
};

export default function MaintenancePage() {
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
        <p className="sqs-label text-sqs-concrete mb-4">Scheduled maintenance</p>

        {/* Message */}
        <h1 className="mb-6">
          This site is temporarily undergoing scheduled maintenance.
        </h1>

        <p className="text-sqs-ink-soft max-max-w-[43rem] mx-auto mb-4">
          {SITE.legalName} is performing planned updates to improve service
          reliability and security. The website will return shortly. No data
          has been lost and no enquiries have been affected.
        </p>

        <p className="text-sqs-concrete text-xs mb-8">
          Expected return: within 2 hours. If the site remains unavailable
          beyond this window, contact the practice directly.
        </p>

        {/* Contact fallback */}
        <div className="measurement-line mb-6 mx-auto max-w-[200px]" />
        <p className="sqs-label text-sqs-green mb-3">Direct contact</p>
        <div className="space-y-2">
          <a
            href={`tel:${SITE.contact.phone}`}
            className="text-sqs-ink hover:text-sqs-green transition-colors duration-200"
          >
            {SITE.contact.phone}
          </a>
          <br />
          <a
            href={`mailto:${SITE.contact.email}`}
            className="text-sqs-ink hover:text-sqs-green transition-colors duration-200"
          >
            {SITE.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
