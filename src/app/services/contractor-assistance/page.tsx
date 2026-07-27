import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/lib/site-data';

const service = SERVICES[2];

export const metadata: Metadata = {
  title: 'Contractor Assistance — Commercial and measurement support',
  description:
    'Commercial and measurement support that helps contractors deliver with confidence. Bid preparation, progress valuation, variation management and final account agreement from Windhoek, Namibia.',
  openGraph: {
    title: 'Contractor Assistance — Steenkamp Quantity Surveyors',
    description: 'Commercial and measurement support that helps contractors deliver with confidence.',
    url: 'https://steenkampqs.com/services/contractor-assistance',
    type: 'website',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://steenkampqs.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://steenkampqs.com/services' },
    { '@type': 'ListItem', position: 3, name: 'Contractor Assistance', item: 'https://steenkampqs.com/services/contractor-assistance' },
  ],
};

const stageDescriptions: Record<number, string> = {
  0: 'An accurate tender submission starts with accurate measurement. SQS assists contractors in preparing measurement for bid submissions, ensuring that the quantities and rates reflect the scope defined in the tender documents. This preparation reduces the risk of underpricing scope items that will not recover cost during execution, and provides a measured baseline for subsequent commercial administration.',
  1: 'Once the contract is awarded, commercial documentation and administration must begin immediately. SQS supports the contractor in establishing the commercial framework for the project: contract interpretation, measurement baselines, payment claim schedules and variation tracking procedures. This early administration creates the records that support every subsequent valuation, claim and final account item.',
  2: 'Regular progress valuations and payment claims require measurement that reflects work completed to date, valued at contract rates. SQS prepares these valuations with the same measurement discipline applied in quantity surveying, ensuring that claims are accurate, contractually compliant and submitted on the programme required by the contract. Timely, accurate claims support the contractor\'s cash flow and reduce payment disputes.',
  3: 'Variations must be identified as they occur, quantified in terms of scope change and cost impact, and documented in the format required by the contract. SQS assists contractors in the identification and quantification of variations, preparing the measurement and pricing documentation that supports the variation claim. Prompt variation documentation increases the likelihood of fair assessment and timely agreement.',
  4: 'The final account is the comprehensive settlement of all measured work, variations, adjustments and contractual claims at project completion. SQS prepares the contractor\'s final account documentation with the precision and supporting evidence that facilitate fair negotiation and timely agreement. A well-prepared final account reduces the duration and cost of the settlement process and provides verified closure of the financial position.',
};

const outcomeDescriptions: Record<string, string> = {
  'Accurate tender submissions': 'Measurement prepared by a professional quantity surveyor ensures that the contractor\'s tender pricing is based on accurate quantities, reducing the risk of scope underpricing and providing a measured baseline for subsequent commercial administration during the contract.',
  'Timely and fair payment claims': 'Progress valuations prepared with measurement discipline give the contractor contractually compliant claims that reflect actual work completed. Accurate claims are processed more efficiently, reducing payment delays and the cash flow strain that results from disputed or incomplete submissions.',
  'Clear variation records': 'Variations documented as they occur, with measured scope changes and priced impacts, create a clear record that supports fair assessment. Prompt variation documentation reduces the risk of items being overlooked, underquantified or disputed at final account stage.',
  'Reduced commercial disputes': 'When commercial documentation is prepared with professional rigour, both parties have a factual basis for agreement. Accurate measurement, timely claims and clear variation records reduce the information gaps and interpretation differences that lead to commercial disputes between contractor and client.',
  'Confident project delivery': 'Contractors who have professional commercial support can focus on construction delivery while the commercial function is managed with precision. This separation of concerns gives the contractor confidence that financial matters are being handled correctly, and reduces the distraction and risk of managing commercial administration without dedicated professional support.',
};

export default function ContractorAssistancePage() {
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

      {/* ── Hero: asymmetric composition (text offset left, image right narrow) ── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 lg:col-start-2">
              <p className="sqs-label text-sqs-green mb-4">Delivery</p>
              <h1 className="text-sqs-ink mb-4">{detail.h1}</h1>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.lead}</p>
              <Link href="/contact" className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block">
                Book a consultation
              </Link>
            </div>
            <div className="lg:col-span-4 lg:col-start-10 lg:mt-6">
              <div className="datum-line pl-6">
                <Image src={service.heroImage} alt={service.heroImageAlt} width={service.heroImageWidth} height={service.heroImageHeight} loading="lazy" className="w-full h-auto rounded-sqs-md object-cover" />
              </div>
              <p className="text-xs text-sqs-concrete mt-3 italic">
                Commercial support for contractors working on construction projects in Namibia.
              </p>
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
              <h2 className="text-sqs-ink mb-6">Commercial risk without rigour</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.problem}</p>
              <p className="text-sqs-ink-soft leading-relaxed">
                Contractors operate in a contractual environment where the
                financial consequences of inaccurate measurement, late payment
                claims or poorly documented variations can be significant. A
                tender submitted without accurate measurement may underprice the
                scope, committing the contractor to work that will not recover
                its cost. A progress valuation that does not reflect measured
                work delays payment and strains the contractor&apos;s cash flow.
                A variation that is not identified, quantified and documented
                promptly may never be recovered. These are not theoretical
                risks; they are the practical consequences of commercial
                administration that lacks the rigour and precision that quantity
                surveying discipline provides. The risk is compounded when
                contractors must manage construction delivery and commercial
                administration simultaneously, without dedicated professional
                support for the commercial function.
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
              <h2 className="text-sqs-ink mb-6">Professional commercial support throughout construction</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.role}</p>
              <p className="text-sqs-ink-soft leading-relaxed">
                SQS provides this support from a position of professional
                independence and measurement expertise. The practice prepares
                measurement that meets recognised standards, valuations that
                reflect actual progress, variation assessments that quantify the
                scope and cost impact of changes, and final account documentation
                that presents the contractor&apos;s position with the precision
                and evidence required for fair negotiation. This support is not
                advocacy; it is professional commercial administration that
                ensures the contractor&apos;s submissions are accurate,
                timely and contractually compliant. When both parties in a
                construction contract can rely on professionally prepared
                commercial documentation, the process of valuation, variation
                agreement and final account settlement proceeds more efficiently
                and with less friction.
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
          <h2 className="text-sqs-ink mb-10">From bid preparation to final account</h2>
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
            <h2 className="text-sqs-white mb-4">Need commercial support for your contract?</h2>
            <p className="text-sqs-concrete leading-relaxed max-max-w-[43rem] mx-auto mb-8">
              Whether you need measurement support for a tender submission,
              progress valuation during construction, variation documentation or
              final account preparation, SQS provides the professional
              commercial assistance that helps contractors deliver with
              confidence. Contact the practice to discuss your contractor
              assistance requirements.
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
