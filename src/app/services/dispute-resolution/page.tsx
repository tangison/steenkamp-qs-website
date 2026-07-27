import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/lib/site-data';

const service = SERVICES[3];

export const metadata: Metadata = {
  title: 'Dispute Resolution — Independent guidance for claims and contracts',
  description:
    'Independent guidance for claims, contracts and amicable resolution. Contract review, claim assessment, dispute analysis, mediation support and expert reporting from Windhoek, Namibia.',
  openGraph: {
    title: 'Dispute Resolution — Steenkamp Quantity Surveyors',
    description: 'Independent guidance for claims, contracts and amicable resolution.',
    url: 'https://steenkampqs.com/services/dispute-resolution',
    type: 'website',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://steenkampqs.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://steenkampqs.com/services' },
    { '@type': 'ListItem', position: 3, name: 'Dispute Resolution', item: 'https://steenkampqs.com/services/dispute-resolution' },
  ],
};

const stageDescriptions: Record<number, string> = {
  0: 'Every dispute begins with the contract. SQS reviews the contractual framework to understand the obligations, entitlements and procedures that govern the disputed matter. This review establishes the interpretive basis for subsequent analysis: what the contract requires, what it permits and what it prohibits. Without a clear contractual reference, dispute positions are built on assumption rather than contractual fact.',
  1: 'Claim quantification requires the same measurement discipline applied in quantity surveying. SQS quantifies the financial and scope positions of each claim, preparing documentation that sets out the measured basis, contractual reference and calculated impact. This quantification transforms subjective dispute positions into measurable, verifiable claims that can be assessed against the contract and the facts.',
  2: 'SQS provides an independent opinion on the dispute, drawing on the contract review, claim quantification and professional measurement expertise. This analysis sets out the factual position, the contractual interpretation and the professional assessment of the merits of each claim. Independent analysis gives both parties a reference point that is not aligned with either side\'s advocacy, creating a basis for informed negotiation.',
  3: 'When parties agree to mediate or negotiate toward resolution, SQS supports the process with the evidence, quantification and contractual analysis prepared in earlier stages. The practice does not act as mediator but provides the factual and professional input that enables productive discussion. Clear, evidence-based analysis reduces the scope of disagreement and focuses negotiation on the issues that matter.',
  4: 'The final stage of dispute resolution is reaching agreement and documenting the settlement. SQS assists in preparing the resolution documentation that records the agreed terms, financial settlement and any ongoing obligations. A well-documented settlement closes the dispute with clarity, reduces the risk of recurrence and allows both parties to return their attention to project delivery.',
};

const outcomeDescriptions: Record<string, string> = {
  'Clear understanding of contractual positions': 'A contract review that identifies the relevant obligations, entitlements and procedures gives each party a factual understanding of its contractual position. When the contractual reference is clear, dispute positions can be assessed against what the contract actually requires rather than what each party assumes it means.',
  'Evidence-based claim assessment': 'Claims quantified with measurement discipline and contractual reference can be assessed on their merits rather than their advocacy. Evidence-based assessment narrows the scope of disagreement, identifies the issues that require resolution and creates the conditions for informed negotiation toward settlement.',
  'Reduced dispute duration': 'Independent analysis that clarifies the factual and contractual position reduces the time required for parties to understand the dispute, assess their positions and negotiate resolution. Earlier clarity leads to earlier agreement, reducing the financial and relational cost of extended dispute processes.',
  'Fair and informed resolution': 'Resolution based on independent, evidence-based analysis is more likely to be fair, durable and accepted by both parties. When the settlement reflects the contractual and factual position rather than the relative bargaining power of the parties, the outcome is equitable and the risk of recurrence is reduced.',
  'Preserved professional relationships': 'Construction projects require ongoing professional relationships between clients, contractors, consultants and regulators. Disputes that are resolved with clarity and fairness preserve those relationships. Protracted disputes without independent analysis damage trust, communication and the willingness of parties to work together on future projects. SQS helps parties resolve disputes in a way that protects the professional relationships that the construction industry depends on.',
};

export default function DisputeResolutionPage() {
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

      {/* ── Hero: asymmetric composition (text left, image right offset) ── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="sqs-label text-sqs-green mb-4">Resolution</p>
              <h1 className="text-sqs-ink mb-4">{detail.h1}</h1>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.lead}</p>
              <Link href="/contact" className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block">
                Book a consultation
              </Link>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:mt-8">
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
              <h2 className="text-sqs-ink mb-6">Disputes that escalate without independent analysis</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.problem}</p>
              <p className="text-sqs-ink-soft leading-relaxed">
                Construction disputes arise from specific, identifiable causes:
                a payment claim that one party considers overstated, a variation
                that the other party says was not instructed, a contractual
                clause that is interpreted differently by each side. When these
                disagreements lack independent analysis, each party proceeds on
                the basis of its own interpretation, and the gap between positions
                widens. Resolution becomes protracted because the factual basis
                for agreement is missing. The financial cost of extended dispute
                includes legal fees, delayed payment, project stagnation and
                the opportunity cost of management attention diverted from
                delivery. The relational cost can be equally significant:
                professional relationships that took years to build may be
                damaged beyond repair by a dispute that could have been resolved
                with earlier, clearer analysis of the facts and the contract.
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
              <h2 className="text-sqs-ink mb-6">Independent, evidence-based analysis</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.role}</p>
              <p className="text-sqs-ink-soft leading-relaxed">
                SQS brings to dispute resolution the same measurement discipline
                and contractual interpretation applied in quantity surveying and
                project management. The practice does not advocate for either
                party. It assesses the factual position: what was measured, what
                was contracted, what was delivered, what was claimed and what the
                contract requires. This independent assessment provides both
                parties with a shared factual basis that narrows the gap between
                their positions and creates the conditions for informed
                negotiation. When mediation or adjudication is required, SQS
                provides the evidence-based analysis that supports the process
                with clarity rather than rhetoric. The practice&apos;s
                registration and professional accountability give its opinions
                the weight that parties and decision-makers can rely upon.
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
          <h2 className="text-sqs-ink mb-10">From contract review to resolution</h2>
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
            <h2 className="text-sqs-white mb-4">Facing a construction dispute?</h2>
            <p className="text-sqs-concrete leading-relaxed max-max-w-[43rem] mx-auto mb-8">
              If your project is experiencing a contractual disagreement, a
              payment dispute or a scope interpretation conflict, SQS provides
              the independent, evidence-based analysis that clarifies positions
              and supports fair resolution. Contact the practice to discuss your
              dispute resolution requirements.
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
