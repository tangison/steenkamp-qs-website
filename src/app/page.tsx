import { SITE, SERVICES, IMAGES } from '@/lib/site-data';
import Link from 'next/link';
import Image from 'next/image';

/* ─── Phosphor-style inline SVG icons (server-compatible) ─── */

function IconRuler({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="32" y="88" width="192" height="80" rx="8" />
      <line x1="80" y1="88" x2="80" y2="128" />
      <line x1="120" y1="88" x2="120" y2="108" />
      <line x1="152" y1="88" x2="152" y2="128" />
      <line x1="192" y1="88" x2="192" y2="108" />
    </svg>
  );
}

function IconClipboard({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="40" y="56" width="176" height="168" rx="8" />
      <path d="M96 56V40a16 16 0 0116-16h32a16 16 0 0116 16v16" />
      <line x1="80" y1="120" x2="176" y2="120" />
      <line x1="80" y1="152" x2="176" y2="152" />
      <line x1="80" y1="184" x2="128" y2="184" />
    </svg>
  );
}

function IconHardHat({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M96 88v-8L128 32l32 48v8a32 32 0 01-64 0z" />
      <rect x="80" y="88" width="96" height="8" rx="2" />
      <path d="M80 96v120a16 16 0 0016 16h80a16 16 0 0016-16V96" />
      <circle cx="128" cy="132" r="4" fill="currentColor" />
      <circle cx="128" cy="164" r="4" fill="currentColor" />
    </svg>
  );
}

function IconScale({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="128" y1="24" x2="128" y2="200" />
      <line x1="48" y1="80" x2="208" y2="80" />
      <path d="M24 80L48 144L72 80" />
      <path d="M184 80L208 144L232 80" />
      <line x1="96" y1="200" x2="160" y2="200" />
      <line x1="64" y1="232" x2="192" y2="232" />
    </svg>
  );
}

const ICON_MAP: Record<string, ({ className }: { className?: string }) => React.JSX.Element> = {
  'quantity-surveying': IconRuler,
  'project-management': IconClipboard,
  'contractor-assistance': IconHardHat,
  'dispute-resolution': IconScale,
};

/* ─── Process step data ─── */

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Consultation',
    description:
      'Every engagement begins with a direct conversation about your project, its scope, its risks and what you need from independent professional oversight. We listen before we measure, so our advice is grounded in your actual circumstances rather than assumptions.',
  },
  {
    number: '02',
    title: 'Cost clarity',
    description:
      'From feasibility estimates through detailed bills of quantities, we build a transparent cost picture that gives you decision-making confidence. Every figure is traced to a source, every assumption is documented and every variation is tracked as it occurs.',
  },
  {
    number: '03',
    title: 'Oversight',
    description:
      'Through the construction phase, we monitor progress against budget, evaluate payment claims against completed work and verify that contractual obligations are met on both sides. Our oversight is systematic, independent and ongoing.',
  },
  {
    number: '04',
    title: 'Confidence',
    description:
      'The result is a project where costs are controlled, payments are verified and the final account reflects agreed fact rather than contested opinion. You complete the project with financial clarity and the confidence that your investment was properly protected.',
  },
] as const;

/* ═══════════════════════════════════════════════════════════════
   HOME PAGE — Server Component
   ═══════════════════════════════════════════════════════════════ */

export default function Home() {
  const featuredService = SERVICES[0]; // Quantity Surveying
  const supportingServices = SERVICES.slice(1);

  return (
    <>
      {/* ───────────────────────────────────────────────────────
          SECTION 1: HERO — Asymmetric split
          Dark (sqs-ink) background, white text, green datum line
         ─────────────────────────────────────────────────────── */}
      {/* ── Green accent strip above hero ── */}
      <div className="h-2 bg-sqs-green" />

      <section aria-labelledby="hero-heading" className="relative bg-sqs-ink overflow-hidden">
        {/* Green gradient overlay for premium depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-sqs-green/5 via-transparent to-sqs-ink-soft/80" aria-hidden="true" />

        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid lg:grid-cols-[58fr_42fr] min-h-[100dvh] lg:min-h-0 items-center">
            {/* Left: Text with vertical datum line */}
            <div className="relative datum-line pl-6 lg:pl-8 py-8 lg:py-0 order-2 lg:order-1">
              <p className="sqs-label mb-5">{SITE.positioning.eyebrow}</p>
              <h1
                id="hero-heading"
                className="text-sqs-white font-bold leading-[1.08] mb-6"
              >
                {SITE.positioning.headline}
              </h1>
              <p className="text-sqs-concrete leading-[1.6] mb-8 max-max-w-[43rem]">
                {SITE.positioning.lead}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-sqs-green text-sqs-ink font-bold px-6 py-3 rounded-sqs-pill hover:bg-sqs-green-vivid transition-all duration-200 whitespace-nowrap inline-flex items-center min-h-[44px] sqs-green-glow"
                >
                  Book a consultation
                </Link>
                <Link
                  href="/services"
                  className="border border-sqs-green/40 text-sqs-green font-semibold px-6 py-3 rounded-sqs-pill hover:bg-sqs-green/15 transition-all duration-200 whitespace-nowrap inline-flex items-center min-h-[44px]"
                >
                  Explore services
                </Link>
              </div>
            </div>

            {/* Right: Hero image (LCP, preloaded via priority) */}
            <div className="relative h-[50vh] lg:h-[min(100dvh,820px)] order-1 lg:order-2">
              <Image
                src={IMAGES.hero.src}
                alt={IMAGES.hero.alt}
                width={IMAGES.hero.width}
                height={IMAGES.hero.height}
                priority
                className="object-cover w-full h-full"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              {/* Green accent corner */}
              <div className="absolute bottom-0 left-0 right-0 h-2 bg-sqs-green/60" aria-hidden="true" />
            </div>
          </div>
        </div>
        {/* Horizontal measurement line */}
        <div className="measurement-line max-w-[90rem] mx-auto" aria-hidden="true" />
      </section>


      {/* ───────────────────────────────────────────────────────
          SECTION 2: PROBLEM FRAMING
          Editorial statements about cost uncertainty, complexity
          and lack of oversight. NOT three equal cards.
         ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="problem-heading" className="bg-sqs-paper section-space">
        {/* Green accent strip */}
        <div className="h-1 bg-sqs-green" />

        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="sqs-divider mb-12" aria-hidden="true" />

          <h2
            id="problem-heading"
            className="text-sqs-ink font-bold leading-[1.1] mb-16"
          >
            What goes wrong without proper oversight
          </h2>

          <div className="space-y-12 lg:space-y-16">
            {/* Cost uncertainty */}
            <article className="relative pl-8 lg:pl-10 datum-line">
              <h3 className="text-sqs-green font-bold mb-4" style={{ fontSize: 'var(--step-1)' }}>
                Cost uncertainty
              </h3>
              <p className="text-sqs-ink-soft leading-[1.6] max-max-w-[43rem]">
                Construction projects carry inherent financial uncertainty. Without systematic
                cost management, budgets become estimates that drift rather than targets that
                hold. Material prices shift, scopes evolve and site conditions reveal surprises
                that compound into overspend. The absence of independent measurement and
                valuation leaves stakeholders relying on contractor-reported figures with no
                verification mechanism. When financial control is reactive rather than
                preventive, overspend is discovered after it has already occurred, and the
                options for correction are limited and expensive. Budget confidence requires
                proactive, independent measurement from the earliest planning stages through
                to final account agreement.
              </p>
            </article>

            {/* Project complexity */}
            <article className="relative pl-8 lg:pl-10 datum-line">
              <h3 className="text-sqs-green font-bold mb-4" style={{ fontSize: 'var(--step-1)' }}>
                Project complexity
              </h3>
              <p className="text-sqs-ink-soft leading-[1.6] max-max-w-[43rem]">
                Complexity grows with every participant on a project. Architects, engineers,
                multiple contractors, regulatory requirements and financing conditions all
                create interdependencies that demand coordination. Without a single point of
                financial oversight, decisions fragment across parties with different priorities
                and different information. Scope changes, contractual ambiguities and
                communication gaps compound into delays, disputed costs and eroded trust
                between stakeholders who should be working toward the same outcome. The larger
                the project, the greater the cost of fragmentation. Coordinated, independent
                oversight provides the connective structure that keeps a complex project on
                track and accountable.
              </p>
            </article>

            {/* Lack of oversight */}
            <article className="relative pl-8 lg:pl-10 datum-line">
              <h3 className="text-sqs-green font-bold mb-4" style={{ fontSize: 'var(--step-1)' }}>
                Lack of oversight
              </h3>
              <p className="text-sqs-ink-soft leading-[1.6] max-max-w-[43rem]">
                When no independent professional holds the financial and contractual thread
                through a project, accountability diffuses. Payment claims go unchecked,
                variations accumulate without proper assessment and final accounts become
                contested territory rather than agreed fact. This gap in oversight is where
                budgets erode, timelines extend and professional relationships deteriorate.
                The damage is not only financial: it delays completion, undermines confidence
                in the project and creates disputes that can take months or years to resolve.
                Independent oversight from a registered quantity surveyor provides the
                measurement discipline, contractual clarity and financial structure that
                prevents these compounding failures.
              </p>
            </article>
          </div>

          <div className="measurement-line mt-12" aria-hidden="true" />
        </div>
      </section>


      {/* ───────────────────────────────────────────────────────
          SECTION 3: FOUR SERVICE PATHWAYS
          Varied hierarchy: featured QS + three supporting services.
          NOT four identical cards.
         ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="services-heading" className="bg-sqs-ink section-space">
        {/* Green accent strip */}
        <div className="h-1 bg-sqs-green" />

        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="sqs-divider mb-12" aria-hidden="true" />

          <h2
            id="services-heading"
            className="text-sqs-white font-bold leading-[1.1] mb-4"
          >
            Services
          </h2>
          <p className="text-sqs-concrete leading-[1.6] mb-16 max-max-w-[43rem]">
            SQS provides four complementary service pathways, each grounded in independent
            professional judgement and systematic measurement discipline. Whether you need
            end-to-end cost management, structured project coordination, commercial support
            as a contractor, or independent guidance through a dispute, the approach is the
            same: rigorous, transparent and accountable.
          </p>

          {/* Featured service: Quantity Surveying */}
          <article className="relative datum-line pl-8 lg:pl-10 mb-16 lg:mb-24">
            <div className="grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 items-start">
              <div>
                <p className="sqs-label text-sqs-green mb-3">Core service</p>
                <h3 className="text-sqs-white font-bold leading-[1.1] mb-4" style={{ fontSize: 'var(--step-2)' }}>
                  {featuredService.name}
                </h3>
                <p className="text-sqs-concrete leading-[1.6] max-max-w-[43rem] mb-6">
                  {featuredService.detail.lead}
                </p>
                <p className="text-sqs-concrete/80 leading-[1.6] max-max-w-[43rem] mb-8">
                  {featuredService.detail.role}
                </p>
                <Link
                  href={`/services/${featuredService.slug}`}
                  className="bg-sqs-green text-sqs-ink font-bold px-6 py-3 rounded-sqs-pill hover:bg-sqs-green-vivid transition-all duration-200 whitespace-nowrap inline-flex items-center min-h-[44px] sqs-green-glow"
                >
                  View quantity surveying
                </Link>
              </div>
              <div className="relative aspect-[16/10] rounded-sqs-content overflow-hidden">
                <Image
                  src={featuredService.heroImage}
                  alt={featuredService.heroImageAlt}
                  width={featuredService.heroImageWidth}
                  height={featuredService.heroImageHeight}
                  className="object-cover w-full h-full"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </article>

          {/* Supporting services: varied treatments */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {supportingServices.map((service, index) => {
              const IconComponent = ICON_MAP[service.slug];
              return (
                <article
                  key={service.slug}
                  className={`relative datum-line pl-8 lg:pl-10 ${
                    index === 0 ? 'md:col-span-1' : ''
                  }`}
                >
                  {IconComponent && (
                    <IconComponent className="w-10 h-10 text-sqs-green mb-4" />
                  )}
                  <h3 className="text-sqs-white font-semibold leading-[1.1] mb-3" style={{ fontSize: 'var(--step-1)' }}>
                    {service.name}
                  </h3>
                  <p className="text-sqs-concrete leading-[1.6] mb-6">
                    {service.description}
                  </p>
                  <p className="text-sqs-concrete/70 leading-[1.6] mb-6">
                    {service.detail.problem}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sqs-green font-semibold hover:text-sqs-green/80 transition-colors duration-200 inline-flex items-center gap-2 min-h-[44px]"
                  >
                    View {service.name.toLowerCase()}
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 256 256"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="24"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M96 48l64 64-64 64" />
                    </svg>
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="measurement-line mt-16" aria-hidden="true" />
        </div>
      </section>


      {/* ───────────────────────────────────────────────────────
          SECTION 4: WHY SQS
          Integrity, stewardship and trust. Editorial, not three cards.
         ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="why-heading" className="bg-sqs-paper section-space">
        {/* Green accent strip */}
        <div className="h-1 bg-sqs-green" />

        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="sqs-divider mb-12" aria-hidden="true" />

          <h2
            id="why-heading"
            className="text-sqs-ink font-bold leading-[1.1] mb-6"
          >
            Why SQS
          </h2>
          <p className="text-sqs-ink-soft leading-[1.6] max-max-w-[43rem] mb-16">
            The construction industry depends on trust between parties who often have
            competing financial interests. A quantity surveyor stands between those
            interests not as an advocate for either side, but as an independent
            professional whose obligation is to measurement, fairness and factual clarity.
            SQS was established to provide exactly that kind of principled oversight in
            Namibia.
          </p>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-16">
            {/* Integrity */}
            <article className="relative datum-line pl-8 lg:pl-10">
              <h3 className="text-sqs-green font-bold mb-4" style={{ fontSize: 'var(--step-1)' }}>
                Integrity
              </h3>
              <p className="text-sqs-ink-soft leading-[1.6]">
                Integrity means reporting what the measurements show, even when the result
                is inconvenient. It means refusing to adjust a valuation to favour one party
                over another. It means presenting cost data honestly, with assumptions
                documented and limitations acknowledged, so that decisions are made on
                reliable information rather than optimistic projections. In a profession
                where financial interests are complex and sometimes conflicting, integrity
                is the foundation that makes independent advice credible. SQS holds this
                standard as non-negotiable in every engagement.
              </p>
            </article>

            {/* Stewardship */}
            <article className="relative datum-line pl-8 lg:pl-10">
              <h3 className="text-sqs-green font-bold mb-4" style={{ fontSize: 'var(--step-1)' }}>
                Stewardship
              </h3>
              <p className="text-sqs-ink-soft leading-[1.6]">
                Construction investment represents significant financial commitment, often
                sustained over years. Stewardship means treating that investment as a
                responsibility, not merely a project to be administered. It means proactive
                cost control that anticipates risk rather than reacting to overspend. It
                means systematic monitoring that catches deviations early, when correction
                is still affordable. It means ensuring that every payment is earned, every
                variation is justified and every claim is assessed against the contract and
                the completed work. SQS practices stewardship by maintaining disciplined
                financial oversight from first estimate through final account.
              </p>
            </article>

            {/* Trust */}
            <article className="relative datum-line pl-8 lg:pl-10">
              <h3 className="text-sqs-green font-bold mb-4" style={{ fontSize: 'var(--step-1)' }}>
                Trust
              </h3>
              <p className="text-sqs-ink-soft leading-[1.6]">
                Trust in construction is earned through consistent, transparent behaviour
                over the duration of a project. When cost reports are delivered on schedule,
                when valuations reflect actual progress, when contractual interpretation is
                grounded in the document rather than preference and when disputes are
                addressed with evidence-based analysis, trust builds between all parties.
                Trust reduces the friction that slows decisions, the suspicion that
                escalates disputes and the cost of managing conflict. SQS builds trust by
                doing the work correctly, communicating clearly and remaining independent
                throughout.
              </p>
            </article>
          </div>

          <div className="measurement-line mt-12" aria-hidden="true" />
        </div>
      </section>


      {/* ───────────────────────────────────────────────────────
          SECTION 5: FOUR-STEP PROCESS
          Consultation → Cost clarity → Oversight → Confidence
          Process flow, not numbered cards.
         ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="process-heading" className="bg-sqs-ink-soft section-space">
        {/* Green accent strip */}
        <div className="h-1 bg-sqs-green" />

        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="sqs-divider mb-12" aria-hidden="true" />

          <h2
            id="process-heading"
            className="text-sqs-white font-bold leading-[1.1] mb-4"
          >
            How we work
          </h2>
          <p className="text-sqs-concrete leading-[1.6] max-max-w-[43rem] mb-16">
            Every SQS engagement follows a structured progression from initial
            consultation through to completed confidence. This is not a rigid formula
            applied regardless of context, but a proven sequence that adapts to the scale,
            complexity and stage of each project. The discipline of this process is what
            transforms uncertain budgets into controlled outcomes.
          </p>

          {/* Process flow: connected steps with datum lines */}
          <div className="relative">
            {/* Vertical connecting datum line (desktop) */}
            <div
              className="hidden lg:block absolute left-[calc(2rem+1px)] top-0 bottom-0 w-[2px] bg-sqs-green/40"
              aria-hidden="true"
            />

            <div className="space-y-12 lg:space-y-16">
              {PROCESS_STEPS.map((step, index) => (
                <article
                  key={step.number}
                  className="relative datum-line pl-8 lg:pl-10"
                >
                  {/* Step number badge — green circle */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="sqs-number-badge">
                      {step.number}
                    </span>
                    <div
                      className="hidden lg:block flex-1 h-[1px] bg-sqs-green/20"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-sqs-white font-semibold leading-[1.1] mb-4" style={{ fontSize: 'var(--step-1)' }}>
                    {step.title}
                  </h3>
                  <p className="text-sqs-concrete leading-[1.6] max-max-w-[43rem]">
                    {step.description}
                  </p>

                  {/* Arrow connector between steps (desktop) */}
                  {index < PROCESS_STEPS.length - 1 && (
                    <div
                      className="hidden lg:flex items-center justify-center mt-8"
                      aria-hidden="true"
                    >
                      <svg
                        className="w-5 h-5 text-sqs-green/60"
                        viewBox="0 0 256 256"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M96 48l64 64-64 64" />
                      </svg>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* CTA to close the process section */}
          <div className="mt-16 flex items-center gap-6">
            <Link
              href="/contact"
              className="bg-sqs-green text-sqs-ink font-bold px-6 py-3 rounded-sqs-pill hover:bg-sqs-green-vivid transition-all duration-200 whitespace-nowrap inline-flex items-center min-h-[44px] sqs-green-glow"
            >
              Start with a consultation
            </Link>
            <Link
              href="/services"
              className="text-sqs-white font-semibold hover:text-sqs-green transition-colors duration-200 inline-flex items-center min-h-[44px]"
            >
              Explore all services
            </Link>
          </div>

          <div className="measurement-line mt-12" aria-hidden="true" />
        </div>
      </section>


      {/* ───────────────────────────────────────────────────────
          SECTION 6: WORK PREVIEW
          Honest empty state. No fake projects.
         ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="work-heading" className="bg-sqs-paper section-space">
        {/* Green accent strip */}
        <div className="h-1 bg-sqs-green" />

        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="sqs-divider mb-12" aria-hidden="true" />

          <h2
            id="work-heading"
            className="text-sqs-ink font-bold leading-[1.1] mb-6"
          >
            Selected work
          </h2>
          <p className="text-sqs-ink-soft leading-[1.6] max-max-w-[43rem] mb-12">
            SQS has contributed quantity surveying and project management expertise to
            construction projects across Windhoek and Namibia. Case studies and project
            details will be published here once client approval is received. The absence
            of published projects reflects a deliberate editorial standard: SQS will not
            display unverified project claims, placeholder entries or information that
            has not been confirmed by the project client.
          </p>

          {/* Empty state panel */}
          <div className="relative border border-sqs-ink/10 rounded-sqs-content p-8 lg:p-12 bg-sqs-white datum-line pl-8 lg:pl-10">
            <div className="flex flex-col items-start">
              <IconRuler className="w-12 h-12 text-sqs-concrete mb-6" />
              <p className="text-sqs-ink-soft font-semibold mb-2" style={{ fontSize: 'var(--step-1)' }}>
                Work awaiting publication
              </p>
              <p className="text-sqs-concrete leading-[1.6] max-max-w-[43rem]">
                Selected work will be published after client approval. Each project entry
                will include the verified project name, SQS scope of services, location,
                year, building type and the client&apos;s permission to publish. This
                approach ensures that every published case study is accurate, authorised
                and genuinely representative of SQS capability.
              </p>
            </div>
          </div>

          <div className="measurement-line mt-12" aria-hidden="true" />
        </div>
      </section>


      {/* ───────────────────────────────────────────────────────
          SECTION 7: REGULATORY TRUST STRIP
          Registration claim with regulatory body images.
         ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="regulatory-heading" className="bg-sqs-ink py-16 lg:py-24">
        {/* Green accent strip */}
        <div className="h-1 bg-sqs-green" />

        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="sqs-divider mb-8" aria-hidden="true" />

          <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-center">
            {/* Registration claim text */}
            <div className="relative datum-line pl-8 lg:pl-10">
              <p className="sqs-label text-sqs-green mb-4" id="regulatory-heading">
                Registered practice
              </p>
              <p className="text-sqs-concrete leading-[1.6] max-max-w-[43rem]">
                {SITE.registrationClaim}
              </p>
              <p className="text-sqs-concrete/60 leading-[1.6] mt-4 text-sm">
                Regulatory body logos displayed below are sourced from publicly available
                materials and require verification with each organisation before final
                publication.
              </p>
            </div>

            {/* Regulatory body images */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-6 items-center lg:items-end">
              <div className="relative w-40 h-20 flex items-center justify-center bg-sqs-ink-soft rounded-sqs-content p-4">
                <img
                  src="/images/regulatory/ncaqs-source.webp"
                  alt="Namibia Council of Architects and Quantity Surveyors"
                  width={160}
                  height={80}
                  loading="lazy"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="relative w-40 h-20 flex items-center justify-center bg-sqs-ink-soft rounded-sqs-content p-4">
                <img
                  src="/images/regulatory/inqs-source.webp"
                  alt="Institute of Namibian Quantity Surveyors"
                  width={160}
                  height={80}
                  loading="lazy"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          </div>

          <div className="measurement-line mt-8" aria-hidden="true" />
        </div>
      </section>


      {/* ───────────────────────────────────────────────────────
          SECTION 8: CLOSING CTA
          Using contact-cta-dusk.webp with overlay.
         ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="cta-heading" className="relative bg-sqs-ink overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src={IMAGES.contactCta.src}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            aria-hidden="true"
          />
          {/* Dark overlay with green tint */}
          <div className="absolute inset-0 bg-gradient-to-t from-sqs-ink/90 via-sqs-ink/70 to-sqs-green/5" />
        </div>

        {/* Content overlay */}
        <div className="relative z-10 max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20 py-18 md:py-24 lg:py-36">
          {/* Green accent strip */}
          <div className="h-1 bg-sqs-green mb-12" />

          <div className="relative datum-line pl-8 lg:pl-10 max-max-w-[43rem]">
            <p className="sqs-label mb-5">
              {SITE.positioning.eyebrow}
            </p>
            <h2
              id="cta-heading"
              className="text-sqs-white font-bold leading-[1.08] mb-6"
              style={{ fontSize: 'var(--step-2)' }}
            >
              Ready for clarity in your next project?
            </h2>
            <p className="text-sqs-concrete leading-[1.6] mb-8">
              Whether you are planning a new development, managing an active construction
              project, resolving a contractual dispute or seeking commercial support as a
              contractor, SQS provides the independent professional oversight that protects
              your investment and brings structure to complexity. Start with a direct
              conversation about your project and its requirements.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-sqs-green text-sqs-ink font-bold px-6 py-3 rounded-sqs-pill hover:bg-sqs-green-vivid transition-all duration-200 whitespace-nowrap inline-flex items-center min-h-[44px] sqs-green-glow"
              >
                Book a consultation
              </Link>
              <Link
                href="/services"
                className="border border-sqs-green/40 text-sqs-green font-semibold px-6 py-3 rounded-sqs-pill hover:bg-sqs-green/15 transition-all duration-200 whitespace-nowrap inline-flex items-center min-h-[44px]"
              >
                Explore services
              </Link>
            </div>
          </div>
        </div>

        {/* Green accent bottom strip */}
        <div className="relative z-10 h-2 bg-sqs-green" />
      </section>
    </>
  );
}
