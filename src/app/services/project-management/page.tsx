import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/lib/site-data';

const service = SERVICES[1];

export const metadata: Metadata = {
  title: 'Project Management — Structured coordination and oversight',
  description:
    'Structured coordination that keeps projects on time, on scope and accountable. Project planning, contract administration, progress monitoring and stakeholder communication from Windhoek, Namibia.',
  openGraph: {
    title: 'Project Management — Steenkamp Quantity Surveyors',
    description: 'Structured coordination that keeps projects on time, on scope and accountable.',
    url: 'https://steenkampqs.com/services/project-management',
    type: 'website',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://steenkampqs.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://steenkampqs.com/services' },
    { '@type': 'ListItem', position: 3, name: 'Project Management', item: 'https://steenkampqs.com/services/project-management' },
  ],
};

const stageDescriptions: Record<number, string> = {
  0: 'Every project needs a clear definition of scope, objectives, budget parameters and timeline before work begins. SQS assists clients in establishing the project framework: what will be built, under what contractual conditions, with what financial constraints and to what completion criteria. This scoping phase creates the reference against which all subsequent progress is measured.',
  1: 'Selecting the right contractors and coordinating their work within the project programme requires both procurement expertise and contractual knowledge. SQS supports the tender process, evaluates contractor submissions against defined criteria and coordinates the contracting parties so that their work sequences align with the overall schedule.',
  2: 'Once construction is underway, SQS monitors progress against the agreed milestones and programme. Regular site assessments, progress meetings and documented reporting ensure that deviations are identified early and corrective actions are proposed before delays compound. The practice provides stakeholders with honest, current information rather than optimistic projections.',
  3: 'Contract administration is the ongoing discipline of ensuring that all parties comply with their contractual obligations. SQS manages contractual correspondence, tracks compliance with conditions, administers variation procedures and maintains the contractual record that supports both day-to-day decisions and any future dispute analysis.',
  4: 'Project completion requires a structured handover that confirms scope delivery, resolves outstanding contractual matters and transfers responsibility to the client. SQS manages the completion process to ensure that all contractual obligations have been met, outstanding items are documented and the client receives the project in a condition that matches the agreed scope.',
};

const outcomeDescriptions: Record<string, string> = {
  'Clear project milestones and timelines': 'A defined programme with agreed milestones gives every stakeholder a shared understanding of when work should be complete. Milestones are not aspirational targets; they are contractual commitments that form the basis for progress assessment, payment scheduling and accountability.',
  'Accountability across all parties': 'When contractual obligations are tracked and enforced through consistent administration, each party understands its responsibilities and the consequences of non-compliance. Accountability is not punitive; it is the mechanism that ensures the project proceeds as agreed and deviations are addressed promptly.',
  'Early identification of risks': 'Progress monitoring against a defined programme allows risks to be identified before they become problems. SQS provides regular reporting that highlights deviations from plan, enabling stakeholders to make informed decisions about corrective action rather than reacting to compounding delays.',
  'Coordinated stakeholder communication': 'Multiple parties working on a construction project need consistent, accurate information. SQS provides structured communication that keeps all stakeholders informed of progress, scope changes, cost trends and contractual matters, reducing the information gaps that lead to misunderstanding and dispute.',
  'Structured project completion': 'A project that closes without a proper handover process leaves outstanding scope items, unresolved contractual matters and unclear financial positions. SQS manages the completion process to ensure that all deliverables are confirmed, contractual obligations are settled and the client receives verified project outcomes.',
};

export default function ProjectManagementPage() {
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

      {/* ── Hero: asymmetric composition (image left, text right) ── */}
      <section className="section-space">
        <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:col-start-1 order-2 lg:order-1 lg:mt-4">
              <div className="datum-line pl-6">
                <Image src={service.heroImage} alt={service.heroImageAlt} width={service.heroImageWidth} height={service.heroImageHeight} loading="lazy" className="w-full h-auto rounded-sqs-md object-cover" />
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 order-1 lg:order-2">
              <p className="sqs-label text-sqs-green mb-4">Execution</p>
              <h1 className="text-sqs-ink mb-4">{detail.h1}</h1>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.lead}</p>
              <Link href="/contact" className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block">
                Book a consultation
              </Link>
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
              <h2 className="text-sqs-ink mb-6">Without coordination, delays compound</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.problem}</p>
              <p className="text-sqs-ink-soft leading-relaxed">
                Construction projects involve multiple parties working under
                contractual obligations with defined timelines and scope. When
                coordination is absent, each party operates in isolation. A
                contractor delays a phase without informing others. A scope
                change is approved without updating the schedule. Regulatory
                submissions are missed because no single party is tracking the
                overall programme. The result is not a single failure but a
                cascade of compounding delays and cost increases that could have
                been identified and addressed earlier with coordinated oversight.
                The absence of project management does not eliminate problems; it
                eliminates the mechanism for detecting and resolving them before
                they affect the budget and timeline.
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
              <h2 className="text-sqs-ink mb-6">Aligning scope, schedule, cost and accountability</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-6">{detail.role}</p>
              <p className="text-sqs-ink-soft leading-relaxed">
                SQS approaches project management as a discipline of alignment.
                Scope defines what the project will deliver. Schedule determines
                when each component must be complete. Cost tracks the financial
                commitment against progress. Accountability ensures that every
                party understands its obligations and is held to them through
                contractual administration. When these four dimensions are
                managed together, the project has a coherent structure that
                supports decision-making at every stage. When they are managed
                separately or left unmanaged, the project operates without a
                reference framework and each decision is made in isolation from
                its consequences. SQS brings the structured oversight that
                connects scope, schedule, cost and accountability into a single,
                transparent programme.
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
          <h2 className="text-sqs-ink mb-10">From scoping to handover</h2>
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
            <h2 className="text-sqs-white mb-4">Need coordinated oversight for your project?</h2>
            <p className="text-sqs-concrete leading-relaxed max-max-w-[43rem] mx-auto mb-8">
              Whether your project needs full management from inception to
              completion or structured support during a specific phase, SQS
              provides the coordination, contractual administration and progress
              monitoring that keeps scope, schedule and cost aligned. Contact the
              practice to discuss your project management requirements.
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
