import Link from 'next/link';

/* ── 404 — Measurement-themed error state ── */
export default function NotFound() {
  return (
    <div className="min-h-[100dvh] sqs-surface-charcoal flex items-center justify-center px-[var(--gutter)]">
      <div className="max-w-md text-center">
        {/* Authentic SQS mark */}
        <img src="/brand/mark-light.svg" alt="SQS" width={48} height={48} className="h-12 w-12 mx-auto mb-6" aria-hidden="true" />
        {/* Measurement line */}
        <div className="measurement-line mb-6 mx-auto max-w-[120px]" />
        {/* Coordinate */}
        <span className="sqs-coordinate block mb-4" style={{ color: 'var(--sqs-concrete)' }}>404</span>
        <h1 className="text-sqs-mineral mb-4" style={{ fontSize: 'var(--step-2)' }}>Page not found</h1>
        <p className="text-sqs-concrete mb-8 text-[var(--step-0)] leading-relaxed">
          The page you requested does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="bg-sqs-green text-sqs-charcoal font-semibold text-sm px-6 py-3 rounded-sqs-pill hover:bg-sqs-green-dark transition-colors duration-200 sqs-btn-press min-h-[44px] inline-flex items-center justify-center">
            Return home
          </Link>
          <Link href="/contact" className="bg-sqs-ink-soft text-sqs-mineral font-semibold text-sm px-6 py-3 rounded-sqs-pill hover:bg-sqs-ink transition-colors duration-200 min-h-[44px] inline-flex items-center justify-center">
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
