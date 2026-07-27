import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/lib/site-data';

const service = SERVICES[0];

export const metadata: Metadata = {
  title: 'Quantity Surveying — End-to-end cost management',
  description:
    'End-to-end cost management that protects your investment from first estimate to final account. Cost feasibility, bills of quantities, tender evaluation, progress valuation and final account agreement.',
  openGraph: {
    title: 'Quantity Surveying — Steenkamp Quantity Surveyors',
    description:
      'End-to-end cost management that protects your investment from first estimate to final account.',
    url: 'https://steenkampqs.com/services/quantity-surveying',
    type: 'website',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://steenkampqs.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://steenkampqs.com/services' },
    { '@type': 'ListItem', position: 3, name: 'Quantity Surveying', item: 'https://steenkampqs.com/services/quantity-surveying' },
  ],
};

const stageDescriptions: Record<number, string> = {
  0: 'Before a project proceeds, a realistic cost baseline must be established. SQS prepares feasibility estimates and cost plans that give clients a grounded understanding of projected expenditure, enabling informed decisions about scope, procurement and budget commitment before construction begins.',
  1: 'Accurate measurement is the foundation of cost control. SQS prepares bills of quantities that translate design documentation into quantified work items, measured according to recognised standards. This measurement provides the reference against which tenders are compared, progress is valued and variations are assessed.',
  2: 'Tender documentation prepared by SQS ensures that bids are evaluated on consistent, measurable criteria. The practice supports clients through tender analysis, clarifies pricing discrepancies and recommends contractors whose submissions demonstrate both competitiveness and contractual compliance.',
  3: 'During construction, SQS provides regular progress valuations and cost reports that track expenditure against the approved budget. These reports give stakeholders verified information at defined milestones, allowing early identification of cost trends and timely corrective decisions.',
  4: 'At project completion, SQS prepares the final account: a verified settlement of all measured work, variations, adjustments and contractual claims. The final account closes the project with figures agreed between parties, reducing the likelihood of post-completion disputes and providing the client with confirmed cost outcomes.',
};

const outcomeDescriptions: Record<string, string> = {
  'Budget transparency from inception': 'A cost baseline established at feasibility gives every stakeholder a shared reference point. When the budget is transparent from the start, scope decisions and design changes can be evaluated against a known financial position rather than estimated after the fact.',
  'Reduced financial risk and disputes': 'Systematic cost discipline reduces the likelihood of budget overruns, payment disagreements and scope disputes. Verified cost information prepared by an independent quantity surveyor gives parties a factual basis for agreement rather than competing interpretations.',
  'Clear payment milestones': 'Progress valuations tied to measured work and contractual milestones provide a predictable payment structure. Contractors receive payment for verified progress, and clients pay only for work that has been measured and assessed according to the contract terms.',
  'Independent cost verification': 'Cost reports prepared by a registered quantity surveyor carry professional accountability. The independence of the practice ensures that verification reflects the measured position, not the preference of any party, giving stakeholders reliable information for project decisions.',
  'Informed project decisions': 'When cost information is accurate, current and independently verified, project stakeholders can make timely decisions about scope changes, procurement strategy and budget management. Information quality is the prerequisite for decision quality in construction.',
};

export default function QuantitySurveyingPage() {
  const detail = service.detail;

  return (
    <article className="min-h-[100dvh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Breadcrumb nav ──────────────────────────────── */}
      <nav aria-label="Breadcrumb" className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20 pt-6">
        <ol className="flex items-center gap-2 text-xs text-sqs-concrete">
          <li><Link href="/" className="hover:text-sqs-ink transition-colors duration-200">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/services" className="hover:text-sqs-ink transition-colors duration-200">Services</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-sqs-ink font-semibold">{service.name}</li>
        </ol>
      </nav>

      {/* ── Hero: asymmetric composition ───────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 lg:col-start-1">
              <p className="sqs-label text-sqs-green mb-4">Inception</p>
              <h1 className="text-sqs-ink mb-4">{detail.h1}</h1>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.lead}</p>
              <Link href="/contact" className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block">
                Book a consultation
              </Link>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:mt-12">
              <div className="datum-line pl-6">
                <Image src={service.heroImage} alt={service.heroImageAlt} width={service.heroImageWidth} height={service.heroImageHeight} loading="lazy" className="w-full h-auto rounded-sqs-md object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Problem ────────────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-3">
              <p className="sqs-label text-sqs-green">The problem</p>
            </div>
            <div className="lg:col-span-9 datum-line pl-6">
              <h2 className="text-sqs-ink mb-6">Construction costs are inherently uncertain</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.problem}</p>
              <p className="text-sqs-ink-soft leading-relaxed">
                Budget overruns are not always the result of negligence. Material
                prices fluctuate, design changes occur as construction reveals
                conditions that were not visible at feasibility, and the
                contractual framework may not anticipate every scenario that
                arises. The issue is not uncertainty itself but the absence of
                systematic cost discipline to manage it. When cost information
                is delayed, incomplete or selectively reported, stakeholders make
                decisions on insufficient grounds. Payment disputes arise from
                disagreements over measured quantities. Financial risk compounds
                because the structures intended to contain it, such as bills of
                quantities and cost reports, were either not prepared or not
                maintained with the rigour required by the contract.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Role ───────────────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-3">
              <p className="sqs-label text-sqs-green">Our role</p>
            </div>
            <div className="lg:col-span-9 datum-line pl-6">
              <h2 className="text-sqs-ink mb-6">Independent, systematic cost control</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.role}</p>
              <p className="text-sqs-ink-soft leading-relaxed">
                The practice does not simply prepare documents. SQS applies cost
                discipline as a continuous process: feasibility estimates that
                establish a realistic baseline, measurement that translates
                design intent into quantifiable work items, tender evaluation
                that identifies competitive and compliant bids, progress
                valuation that tracks cost against budget at defined milestones,
                and final account agreement that closes the project with verified
                figures. Each stage builds on the accuracy of the previous one,
                and the independent position of the quantity surveyor ensures
                that cost information is prepared without bias toward any party.
                This is the measurement discipline and financial clarity that
                complex projects require from inception through to completion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Stages ─────────────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-label text-sqs-green mb-4">Process stages</p>
          <h2 className="text-sqs-ink mb-10">From first estimate to final account</h2>
          <div className="space-y-0">
            {detail.stages.map((stage, index) => (
              <div key={stage} className="border-b border-sqs-ink/14 last:border-b-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-6 lg:py-8 items-start datum-line pl-6">
                  <div className="lg:col-span-2">
                    <span className="text-xs text-sqs-concrete tracking-[0.08em] uppercase font-semibold">
                      Step {index + 1}
                    </span>
                  </div>
                  <div className="lg:col-span-10">
                    <h3 className="text-sqs-ink mb-2">{stage}</h3>
                    <p className="text-sqs-ink-soft leading-relaxed">{stageDescriptions[index]}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Outcomes ───────────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-label text-sqs-green mb-4">What you gain</p>
          <h2 className="text-sqs-ink mb-10">Outcomes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detail.outcomes.map((outcome) => (
              <div key={outcome} className="datum-line pl-6">
                <h3 className="text-sqs-ink mb-2">{outcome}</h3>
                <p className="text-sqs-ink-soft leading-relaxed text-base">{outcomeDescriptions[outcome]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      {/* ── Closing CTA ───────────────────────────────── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="bg-sqs-ink rounded-sqs-md p-8 lg:p-12 text-center">
            <h2 className="text-sqs-white mb-4">Need cost clarity for your project?</h2>
            <p className="text-sqs-concrete leading-relaxed max-max-w-[43rem] mx-auto mb-8">
              Whether your project is at feasibility, needs a bill of quantities
              for tender, requires progress valuation during construction or
              needs final account agreement at completion, SQS provides the
              independent cost management that protects your investment. Contact
              the practice to discuss your quantity surveying requirements.
            </p>
            <Link href="/contact" className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block">
              Book a consultation
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
