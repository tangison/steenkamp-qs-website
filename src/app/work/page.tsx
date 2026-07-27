import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected project work from Steenkamp Quantity Surveyors. Published after client approval.',
};

export default function WorkPage() {
  return (
    <section className="min-h-[100dvh] flex flex-col">
      {/* Hero area */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 md:px-8 lg:px-12 xl:px-20 py-18 md:py-24 lg:py-36">
        <div className="max-w-full max-w-[90rem] w-full mx-auto">
          {/* Green datum line accent */}
          <div className="measurement-line mb-8" />

          {/* Eyebrow */}
          <p className="sqs-label text-sqs-green mb-4">Selected Work</p>

          {/* Main headline */}
          <h1 className="text-sqs-ink mb-6">
            Project portfolio
          </h1>

          {/* Lead paragraph */}
          <p className="text-sqs-ink-soft max-max-w-[43rem] mb-8">
            Each project in this portfolio represents a verified engagement where
            SQS delivered measurable cost control, structured oversight or
            independent resolution. Before any project details appear here, they
            require explicit client approval.
          </p>

          {/* Empty state composition */}
          <div className="relative max-max-w-[43rem]">
            <div className="datum-line pl-6 py-8">
              <div className="bg-white border border-border rounded-lg p-6 md:p-8">
                {/* Status indicator */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 rounded-full bg-sqs-concrete" aria-hidden="true" />
                  <span className="sqs-label text-sqs-concrete">Awaiting publication</span>
                </div>

                {/* Empty state message */}
                <h2 className="text-lg text-sqs-ink mb-4">
                  Selected work will be published after client approval.
                </h2>

                <p className="text-sqs-ink-soft mb-4">
                  SQS has completed projects across Namibia in quantity surveying,
                  project management, contractor assistance and dispute resolution.
                  Those project details are pending verification and written consent
                  from each client before they can be shared publicly.
                </p>

                <p className="text-sqs-concrete text-xs mb-6">
                  This practice protects client confidentiality and ensures that
                  every published reference is accurate, authorised and current.
                  Project summaries, scope details and outcomes will appear here
                  once each respective client has confirmed their approval.
                </p>

                {/* Measurement line divider */}
                <div className="measurement-line mb-6" />

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <Link
                    href="/contact"
                    className="bg-sqs-green text-sqs-ink font-semibold text-xs px-5 py-3 rounded-[9999px] hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block tracking-[0.04em]"
                  >
                    Book a consultation
                  </Link>
                  <Link
                    href="/services"
                    className="text-sqs-ink-soft text-xs font-medium underline underline-offset-4 hover:text-sqs-green transition-colors duration-200"
                  >
                    View our services
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Service capability reminder */}
          <div className="mt-12 max-max-w-[43rem]">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-concrete mb-4">Project types</p>
            <p className="text-sqs-ink-soft">
              {SITE.legalName} has delivered work across all four service areas.
              When project references are published, they will be categorised
              by service type, project stage and sector.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
