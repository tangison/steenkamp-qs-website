import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, SERVICES } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Services — End-to-end construction cost management and oversight',
  description:
    'Quantity Surveying, Project Management, Contractor Assistance and Dispute Resolution. Four connected services that support every stage of the construction lifecycle, from Windhoek, Namibia.',
  openGraph: {
    title: 'Services — Steenkamp Quantity Surveyors',
    description:
      'Four connected services that support every stage of the construction lifecycle.',
    url: 'https://steenkampqs.com/services',
    type: 'website',
  },
};

/* Lifecycle positions give editorial rhythm to the index */
const lifecyclePositions = [
  { label: 'Inception', description: 'Cost feasibility, planning and budget structure before construction begins.' },
  { label: 'Execution', description: 'Coordination, contract administration and progress oversight during the build.' },
  { label: 'Delivery', description: 'Commercial support, measurement accuracy and payment fairness for contractors.' },
  { label: 'Resolution', description: 'Independent analysis, claim assessment and mediation when disputes arise.' },
];

export default function ServicesPage() {
  return (
    <article className="min-h-[100dvh]">
      {/* ── Hero ────────────────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-label text-sqs-green mb-4">
            {SITE.positioning.eyebrow}
          </p>
          <h1 className="text-sqs-ink mb-6">Services</h1>
          <p className="text-sqs-ink-soft leading-relaxed max-max-w-[43rem] mb-6">
            Steenkamp Quantity Surveyors provides four connected services that
            address the financial, contractual and coordination challenges
            across the entire construction lifecycle. Each service is
            self-contained, but together they form a coherent framework: cost
            control at inception, structured oversight during execution,
            commercial support for delivery and independent analysis when
            resolution is needed.
          </p>
          <p className="text-sqs-ink-soft leading-relaxed max-max-w-[43rem]">
            The practice operates from Windhoek, Namibia, and is registered
            with the Namibia Council of Architects and Quantity Surveyors and
            the Institute of Namibian Quantity Surveyors. Every service is
            delivered within the measurement, reporting and ethical standards
            those regulatory bodies require.
          </p>
        </div>
      </section>

      {/* ── Measurement line ───────────────────────────── */}
      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Lifecycle editorial index ──────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-label text-sqs-green mb-4">Project lifecycle</p>
          <h2 className="text-sqs-ink mb-12">
            Four services. One connected framework.
          </h2>

          {/* Vertical editorial index */}
          <div className="space-y-0">
            {SERVICES.map((service, index) => {
              const position = lifecyclePositions[index];
              return (
                <div
                  key={service.slug}
                  className="border-b border-sqs-ink/14 last:border-b-0"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-8 lg:py-10 items-start datum-line pl-6">
                    {/* Lifecycle stage label */}
                    <div className="lg:col-span-2">
                      <p className="sqs-label text-sqs-green mb-1">
                        {position.label}
                      </p>
                      <p className="text-sqs-concrete text-xs leading-relaxed">
                        {position.description}
                      </p>
                    </div>

                    {/* Service icon and name */}
                    <div className="lg:col-span-1 flex lg:justify-center">
                      <img
                        src={service.icon}
                        alt={`${service.name} icon`}
                        width={32}
                        height={32}
                        className="w-8 h-8"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Service detail and link */}
                    <div className="lg:col-span-7">
                      <h3 className="text-sqs-ink mb-2">{service.name}</h3>
                      <p className="text-sqs-ink-soft leading-relaxed mb-3">
                        {service.description}
                      </p>
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 mb-4">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="text-xs text-sqs-concrete leading-relaxed"
                          >
                            {cap}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-sqs-green font-semibold text-sm hover:underline transition-colors duration-200"
                      >
                        View {service.name} detail &rarr;
                      </Link>
                    </div>

                    {/* Step indicator */}
                    <div className="lg:col-span-2 flex lg:justify-end">
                      <span className="text-xs text-sqs-concrete tracking-[0.08em] uppercase font-semibold">
                        Step {index + 1} of {SERVICES.length}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Measurement line ───────────────────────────── */}
      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── How services connect ───────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-label text-sqs-green mb-4">Connected practice</p>
          <h2 className="text-sqs-ink mb-6">
            How these services relate across a project
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="datum-line pl-6">
              <p className="text-sqs-ink-soft leading-relaxed mb-4">
                Most construction projects move through predictable stages: a
                budget is established, the build is coordinated, commercial
                matters are managed as work proceeds, and if contractual
                disagreements arise they must be resolved fairly. SQS provides
                professional support at each of these stages, but the services
                are not isolated. The cost discipline built during quantity
                surveying informs the coordination approach in project
                management. The contractual clarity maintained during project
                oversight reduces the commercial friction that contractor
                assistance addresses. And when disputes do occur, the
                evidence-based analysis provided through dispute resolution
                draws on the measurement and contractual records maintained
                across the earlier services.
              </p>
              <p className="text-sqs-ink-soft leading-relaxed">
                This connected approach means that a client who engages SQS for
                quantity surveying at inception gains the benefit of a practice
                that understands how cost decisions made early will affect
                contractual outcomes later. Similarly, a contractor seeking
                commercial assistance can rely on the same measurement standards
                and contractual interpretation that SQS applies in its quantity
                surveying and dispute resolution work. The framework is
                consistent, regardless of which service is engaged first.
              </p>
            </div>

            <div className="datum-line pl-6">
              <p className="text-sqs-ink-soft leading-relaxed mb-4">
                A project does not need to engage all four services for this
                consistency to matter. Even a single engagement, such as a bill
                of quantities for tender, is prepared with the understanding
                that the same document may later inform progress valuations,
                variation assessments or a dispute analysis. That long-view
                perspective is what distinguishes a practice built on lifecycle
                thinking from one that treats each commission as an isolated
                task. SQS brings that perspective to every service, whether the
                scope is a single measurement exercise or full project oversight.
              </p>
              <p className="text-sqs-ink-soft leading-relaxed">
                The practice is small and does not overstate its capacity. What
                it offers is independence, precision and the accountability that
                comes from professional registration. Each service is delivered
                with the same rigour, and each draws on the same set of
                principles: integrity in reporting, trust through transparency
                and stewardship of the client&apos;s financial commitment to the
                project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Measurement line ───────────────────────────── */}
      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Closing CTA ───────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="bg-sqs-ink rounded-sqs-md p-8 lg:p-12 text-center">
            <h2 className="text-sqs-white mb-4">
              Which service fits your project?
            </h2>
            <p className="text-sqs-concrete leading-relaxed max-max-w-[43rem] mx-auto mb-8">
              If your project is at feasibility, mid-construction or facing a
              contractual dispute, SQS provides the independent analysis and
              structured oversight that clarifies your position and protects
              your investment. Contact the practice to discuss which service
              addresses your current need, or how multiple services can be
              combined for full lifecycle support.
            </p>
            <Link
              href="/contact"
              className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
