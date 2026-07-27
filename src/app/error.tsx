'use client';

import Link from 'next/link';
import { SITE } from '@/lib/site-data';

export default function Error() {
  return (
    <div className="min-h-[100dvh] bg-sqs-paper flex items-center justify-center px-5 md:px-8 lg:px-12 xl:px-20">
      <div className="max-w-md text-center">
        <p className="sqs-label text-sqs-green mb-4">500</p>
        <h1 className="text-2xl text-sqs-ink mb-4">Something went wrong</h1>
        <p className="text-sqs-ink-soft mb-8">
          An unexpected error occurred. This is a client demo site and no production data is affected. Please try again or return to the home page.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block"
          >
            Return home
          </Link>
          <Link
            href="/contact"
            className="bg-sqs-ink text-sqs-white font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-ink-soft transition-all duration-200 whitespace-nowrap inline-block"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
