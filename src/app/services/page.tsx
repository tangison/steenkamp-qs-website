'use client';

import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, SERVICES } from '@/lib/site-data';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

/* ── Lifecycle stage data ──────────────────────────────────── */
const PROJECT_STAGES = [
  {
    id: 'feasibility',
    label: 'Feasibility',
    shortLabel: 'Feas.',
    description: 'Cost feasibility, planning and budget structure before construction begins.',
    services: [
      { slug: 'quantity-surveying', role: 'primary', note: 'Cost planning, feasibility estimates and budget baseline.' },
      { slug: 'project-management', role: 'secondary', note: 'Project scoping and initial schedule framework.' },
    ],
  },
  {
    id: 'measurement',
    label: 'Measurement',
    shortLabel: 'Meas.',
    description: 'Accurate measurement, bills of quantities and quantified work items.',
    services: [
      { slug: 'quantity-surveying', role: 'primary', note: 'Bills of quantities and measured work items.' },
      { slug: 'contractor-assistance', role: 'secondary', note: 'Measurement support for tender submissions.' },
    ],
  },
  {
    id: 'tender',
    label: 'Tender',
    shortLabel: 'Tender',
    description: 'Tender documentation, evaluation and contractor selection.',
    services: [
      { slug: 'quantity-surveying', role: 'primary', note: 'Tender documentation, analysis and recommendation.' },
      { slug: 'project-management', role: 'secondary', note: 'Contractor coordination and selection oversight.' },
      { slug: 'contractor-assistance', role: 'secondary', note: 'Bid preparation and tender submission support.' },
    ],
  },
  {
    id: 'construction',
    label: 'Construction',
    shortLabel: 'Constr.',
    description: 'Progress monitoring, valuation, contract administration and commercial control.',
    services: [
      { slug: 'project-management', role: 'primary', note: 'Progress monitoring, contract admin and stakeholder reporting.' },
      { slug: 'contractor-assistance', role: 'primary', note: 'Progress valuation, payment claims and variation management.' },
      { slug: 'quantity-surveying', role: 'secondary', note: 'Cost reporting and financial control during the build.' },
    ],
  },
  {
    id: 'close-out',
    label: 'Close-out',
    shortLabel: 'Close',
    description: 'Final account agreement, settlement and dispute resolution if needed.',
    services: [
      { slug: 'quantity-surveying', role: 'primary', note: 'Final account agreement and verified cost settlement.' },
      { slug: 'dispute-resolution', role: 'secondary', note: 'Claim assessment and independent dispute analysis.' },
    ],
  },
] as const;

/* ── Service lookup helper ─────────────────────────────────── */
function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug)!;
}

/* ── Unique presentation configs per service ───────────────── */
const SERVICE_PRESENTATIONS: Record<
  string,
  {
    surface: string;
    headingColor: string;
    bodyColor: string;
    labelColor: string;
    datumVariant: 'green' | 'white' | 'ink';
    imageAnimation: string;
    textAnimation: string;
    accentNote: string;
  }
> = {
  'quantity-surveying': {
    surface: 'sqs-surface-green',
    headingColor: 'text-sqs-charcoal',
    bodyColor: 'text-sqs-charcoal/80',
    labelColor: 'text-sqs-charcoal',
    datumVariant: 'ink',
    imageAnimation: 'animate-slide-from-right',
    textAnimation: 'animate-masked-reveal-up',
    accentNote: 'The anchor service. Cost discipline from inception to final account.',
  },
  'project-management': {
    surface: 'sqs-surface-charcoal',
    headingColor: 'text-sqs-white',
    bodyColor: 'text-sqs-concrete',
    labelColor: 'text-sqs-green',
    datumVariant: 'white',
    imageAnimation: 'animate-slide-from-right',
    textAnimation: 'animate-masked-reveal-up',
    accentNote: 'Structured coordination. Scope, schedule and accountability aligned.',
  },
  'contractor-assistance': {
    surface: 'sqs-surface-mineral',
    headingColor: 'text-sqs-ink',
    bodyColor: 'text-sqs-ink-soft',
    labelColor: 'text-sqs-green',
    datumVariant: 'green',
    imageAnimation: 'animate-slide-from-left',
    textAnimation: 'animate-masked-reveal-down',
    accentNote: 'Commercial and measurement support for confident delivery.',
  },
  'dispute-resolution': {
    surface: 'sqs-surface-ink',
    headingColor: 'text-sqs-mineral',
    bodyColor: 'text-sqs-concrete',
    labelColor: 'text-sqs-green',
    datumVariant: 'white',
    imageAnimation: 'animate-masked-reveal-down',
    textAnimation: 'animate-masked-reveal-up',
    accentNote: 'Independent guidance. Evidence-based, fair and informed.',
  },
};

/* ── Datum variant class override ──────────────────────────── */
function datumClass(variant: 'green' | 'white' | 'ink') {
  if (variant === 'white') return 'datum-line datum-line--white';
  if (variant === 'ink') return 'datum-line datum-line--ink';
  return 'datum-line';
}

/* ── Stage role badge ──────────────────────────────────────── */
function RoleBadge({ role }: { role: 'primary' | 'secondary' }) {
  if (role === 'primary') {
    return (
      <span
        className="inline-block bg-sqs-green text-sqs-charcoal font-semibold text-[var(--step--2)] tracking-[0.06em] uppercase px-3 py-1 rounded-sqs-pill"
      >
        Primary
      </span>
    );
  }
  return (
    <span
      className="inline-block bg-sqs-concrete/30 text-sqs-ink-soft font-medium text-[var(--step--2)] tracking-[0.06em] uppercase px-3 py-1 rounded-sqs-pill border border-sqs-ink-soft/20"
    >
      Supporting
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SERVICES INDEX PAGE
   ═══════════════════════════════════════════════════════════════ */
export default function ServicesPage() {
  const [activeStage, setActiveStage] = useState<string>(PROJECT_STAGES[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /* Keyboard navigation for tab list */
  const handleTabKeyDown = useCallback(
    (e: React.KeyboardEvent, currentIndex: number) => {
      const total = PROJECT_STAGES.length;
      let nextIndex: number | null = null;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        nextIndex = (currentIndex + 1) % total;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        nextIndex = (currentIndex - 1 + total) % total;
      } else if (e.key === 'Home') {
        e.preventDefault();
        nextIndex = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        nextIndex = total - 1;
      }

      if (nextIndex !== null) {
        setActiveStage(PROJECT_STAGES[nextIndex].id);
        tabRefs.current[nextIndex]?.focus();
      }
    },
    [],
  );

  return (
    <article className="min-h-[100dvh]">
      {/* ── Section coordinate + Hero ───────────────────────── */}
      <section className="section-space">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-2">§ 01 — SERVICES INDEX</p>
          <p className="sqs-label text-sqs-green mb-4">
            {SITE.positioning.eyebrow}
          </p>
          <h1 className="text-sqs-ink animate-masked-reveal-up mb-6">
            Services
          </h1>
          <p
            className="text-sqs-ink-soft leading-relaxed max-w-[var(--measure)] animate-masked-reveal-up stagger-1"
          >
            Four connected services that address the financial, contractual and
            coordination challenges across the entire construction lifecycle.
            Each service is self-contained, but together they form a coherent
            framework: cost control at inception, structured oversight during
            execution, commercial support for delivery and independent analysis
            when resolution is needed.
          </p>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── SERVICE DIRECTORY ───────────────────────────────────
           Each service has a unique surface, animation and layout.
           No four identical cards. Vertically scrolling,
           horizontal image movement per presentation config.
      */}
      <div className="space-y-0">
        {SERVICES.map((service, index) => {
          const config = SERVICE_PRESENTATIONS[service.slug];
          const isQs = service.slug === 'quantity-surveying';
          const isCa = service.slug === 'contractor-assistance';
          const isDr = service.slug === 'dispute-resolution';

          return (
            <section key={service.slug} className={`${config.surface}`}>
              <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20 section-space">
                {/* Coordinate reference */}
                <p className={`sqs-coordinate mb-4 ${config.labelColor}`}>
                  § 01.{index + 1} — {service.name.toUpperCase()}
                </p>

                {/* ── Quantity Surveying: anchor service, wide layout ── */}
                {isQs && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-6 animate-masked-reveal-up">
                      <div className={datumClass(config.datumVariant)}>
                        <div className="pl-6">
                          <p className={`sqs-label mb-3 ${config.labelColor}`}>
                            Anchor service
                          </p>
                          <h2 className={`${config.headingColor} mb-4`}>
                            {service.name}
                          </h2>
                          <p
                            className={`${config.bodyColor} leading-relaxed mb-4 max-w-[var(--measure)]`}
                          >
                            {service.description}
                          </p>
                          <p
                            className={`${config.bodyColor} leading-relaxed mb-6 text-sm`}
                          >
                            {config.accentNote}
                          </p>
                          {/* Capabilities as inline list */}
                          <ul className="flex flex-wrap gap-x-3 gap-y-2 mb-8">
                            {service.capabilities.map((cap) => (
                              <li
                                key={cap}
                                className={`text-sm ${config.bodyColor} leading-relaxed`}
                              >
                                {cap}
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={`/services/${service.slug}`}
                            className={`sqs-btn-press bg-sqs-charcoal text-sqs-green font-semibold text-sm px-6 py-3 rounded-sqs-pill inline-flex items-center gap-2 min-h-[44px] hover:bg-sqs-ink transition-colors duration-200`}
                          >
                            <img
                              src={service.icon}
                              alt=""
                              width={20}
                              height={20}
                              className="w-5 h-5"
                              aria-hidden="true"
                            />
                            View full detail
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-5 lg:col-start-8 lg:mt-8">
                      <div className={`${config.imageAnimation}`}>
                        <Image
                          src={service.heroImage}
                          alt={service.heroImageAlt}
                          width={service.heroImageWidth}
                          height={service.heroImageHeight}
                          loading="lazy"
                          className="w-full h-auto rounded-sqs-md object-cover"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Project Management: charcoal, compact datum-line ── */}
                {!isQs && !isCa && !isDr && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-7 animate-masked-reveal-up">
                      <div className={datumClass(config.datumVariant)}>
                        <div className="pl-6">
                          <div className="flex items-center gap-3 mb-4">
                            <img
                              src={service.icon}
                              alt={`${service.name} icon`}
                              width={32}
                              height={32}
                              className="w-8 h-8 opacity-80"
                              aria-hidden="true"
                            />
                            <p className={`sqs-label ${config.labelColor}`}>
                              Coordination
                            </p>
                          </div>
                          <h2 className={`${config.headingColor} mb-3`}>
                            {service.name}
                          </h2>
                          <p
                            className={`${config.bodyColor} leading-relaxed mb-3 max-w-[var(--measure)]`}
                          >
                            {service.description}
                          </p>
                          <p
                            className={`${config.bodyColor} leading-relaxed mb-6 text-sm`}
                          >
                            {config.accentNote}
                          </p>
                          {/* Stages as numbered list — concise */}
                          <ol className="space-y-2 mb-8">
                            {service.detail.stages.map((stage, i) => (
                              <li
                                key={stage}
                                className={`text-sm ${config.bodyColor} leading-relaxed flex gap-3`}
                              >
                                <span className="sqs-coordinate shrink-0 w-16">
                                  {String(i + 1).padStart(2, '0')}
                                </span>
                                <span>{stage}</span>
                              </li>
                            ))}
                          </ol>
                          <Link
                            href={`/services/${service.slug}`}
                            className={`sqs-btn-press sqs-green-glow bg-sqs-green text-sqs-charcoal font-semibold text-sm px-6 py-3 rounded-sqs-pill inline-flex items-center gap-2 min-h-[44px] hover:bg-sqs-green-dark transition-colors duration-200`}
                          >
                            View {service.name}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-4 lg:col-start-9">
                      <div className={`${config.imageAnimation}`}>
                        <Image
                          src={service.heroImage}
                          alt={service.heroImageAlt}
                          width={service.heroImageWidth}
                          height={service.heroImageHeight}
                          loading="lazy"
                          className="w-full h-auto rounded-sqs-md object-cover opacity-90"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Contractor Assistance: mineral, accordion detail ── */}
                {isCa && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-5 lg:col-start-8 lg:order-2">
                      <div className={`${config.imageAnimation}`}>
                        <Image
                          src={service.heroImage}
                          alt={service.heroImageAlt}
                          width={service.heroImageWidth}
                          height={service.heroImageHeight}
                          loading="lazy"
                          className="w-full h-auto rounded-sqs-md object-cover"
                        />
                      </div>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-1 lg:order-1 animate-masked-reveal-down">
                      <div className={datumClass(config.datumVariant)}>
                        <div className="pl-6">
                          <div className="flex items-center gap-3 mb-4">
                            <img
                              src={service.icon}
                              alt={`${service.name} icon`}
                              width={32}
                              height={32}
                              className="w-8 h-8"
                              aria-hidden="true"
                            />
                            <p className={`sqs-label ${config.labelColor}`}>
                              Delivery support
                            </p>
                          </div>
                          <h2 className={`${config.headingColor} mb-3`}>
                            {service.name}
                          </h2>
                          <p
                            className={`${config.bodyColor} leading-relaxed mb-3 max-w-[var(--measure)]`}
                          >
                            {service.description}
                          </p>
                          <p
                            className={`${config.bodyColor} leading-relaxed mb-6 text-sm`}
                          >
                            {config.accentNote}
                          </p>
                          {/* Accordion for capabilities — secondary content */}
                          <Accordion type="single" collapsible className="mb-8">
                            <AccordionItem value="capabilities">
                              <AccordionTrigger
                                className={`${config.headingColor} text-sm font-semibold min-h-[44px]`}
                              >
                                Capabilities and deliverables
                              </AccordionTrigger>
                              <AccordionContent>
                                <ul className="space-y-3">
                                  {service.capabilities.map((cap, i) => (
                                    <li
                                      key={cap}
                                      className={`${config.bodyColor} text-sm leading-relaxed flex gap-3`}
                                    >
                                      <span className="sqs-coordinate shrink-0">
                                        CA-{String(i + 1).padStart(2, '0')}
                                      </span>
                                      <span>{cap}</span>
                                    </li>
                                  ))}
                                </ul>
                              </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="outcomes">
                              <AccordionTrigger
                                className={`${config.headingColor} text-sm font-semibold min-h-[44px]`}
                              >
                                What you gain
                              </AccordionTrigger>
                              <AccordionContent>
                                <ul className="space-y-2">
                                  {service.detail.outcomes.map((outcome) => (
                                    <li
                                      key={outcome}
                                      className={`${config.bodyColor} text-sm leading-relaxed`}
                                    >
                                      {outcome}
                                    </li>
                                  ))}
                                </ul>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                          <Link
                            href={`/services/${service.slug}`}
                            className="sqs-btn-press bg-sqs-ink text-sqs-mineral font-semibold text-sm px-6 py-3 rounded-sqs-pill inline-flex items-center gap-2 min-h-[44px] hover:bg-sqs-charcoal transition-colors duration-200"
                          >
                            <img
                              src={service.icon}
                              alt=""
                              width={20}
                              height={20}
                              className="w-5 h-5 invert"
                              aria-hidden="true"
                            />
                            View full detail
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Dispute Resolution: ink, editorial coordinate style ── */}
                {isDr && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-8 animate-masked-reveal-up">
                      <div className={datumClass(config.datumVariant)}>
                        <div className="pl-6">
                          <div className="flex items-center gap-3 mb-4">
                            <img
                              src={service.icon}
                              alt={`${service.name} icon`}
                              width={32}
                              height={32}
                              className="w-8 h-8 opacity-70"
                              aria-hidden="true"
                            />
                            <p className={`sqs-label ${config.labelColor}`}>
                              Resolution
                            </p>
                          </div>
                          <h2 className={`${config.headingColor} mb-3`}>
                            {service.name}
                          </h2>
                          <p
                            className={`${config.bodyColor} leading-relaxed mb-3 max-w-[var(--measure)]`}
                          >
                            {service.description}
                          </p>
                          <p
                            className={`${config.bodyColor} leading-relaxed mb-6 text-sm`}
                          >
                            {config.accentNote}
                          </p>
                          {/* Capabilities in a coordinate-marked grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                            {service.capabilities.map((cap, i) => (
                              <div
                                key={cap}
                                className="flex gap-3 items-start"
                              >
                                <span className="sqs-coordinate shrink-0 text-sqs-concrete/60">
                                  DR-{String(i + 1).padStart(2, '0')}
                                </span>
                                <p className={`${config.bodyColor} text-sm leading-relaxed`}>
                                  {cap}
                                </p>
                              </div>
                            ))}
                          </div>
                          <Link
                            href={`/services/${service.slug}`}
                            className="sqs-btn-press sqs-green-glow bg-sqs-green text-sqs-charcoal font-semibold text-sm px-6 py-3 rounded-sqs-pill inline-flex items-center gap-2 min-h-[44px] hover:bg-sqs-green-dark transition-colors duration-200"
                          >
                            View {service.name}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-3 lg:col-start-10 lg:mt-16">
                      <div className={`${config.imageAnimation}`}>
                        <Image
                          src={service.heroImage}
                          alt={service.heroImageAlt}
                          width={service.heroImageWidth}
                          height={service.heroImageHeight}
                          loading="lazy"
                          className="w-full h-auto rounded-sqs-md object-cover opacity-80"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Measurement line between services */}
              {index < SERVICES.length - 1 && (
                <div
                  className={`measurement-line max-w-[90rem] mx-auto ${
                    config.surface === 'sqs-surface-green' ||
                    config.surface === 'sqs-surface-charcoal' ||
                    config.surface === 'sqs-surface-ink'
                      ? 'opacity-40'
                      : ''
                  }`}
                />
              )}
            </section>
          );
        })}
      </div>

      {/* ── Measurement line ───────────────────────────────────── */}
      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── PROJECT-STAGE NAVIGATOR ──────────────────────────────
           5 tabs: Feasibility, Measurement, Tender, Construction, Close-out.
           Full WAI-ARIA tab semantics. Keyboard navigation. 44px touch targets.
      */}
      <section className="section-space">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-2">§ 02 — LIFECYCLE STAGES</p>
          <p className="sqs-label text-sqs-green mb-4">Project-stage navigator</p>
          <h2 className="text-sqs-ink animate-masked-reveal-up mb-2">
            Where each service applies
          </h2>
          <p className="text-sqs-ink-soft leading-relaxed max-w-[var(--measure)] mb-10">
            A construction project moves through predictable stages. Select a
            stage to see which SQS services are active, and how they contribute
            at that point in the lifecycle.
          </p>

          {/* ── Tab list ──────────────────────────────────────── */}
          <div
            role="tablist"
            aria-label="Project lifecycle stages"
            className="flex flex-wrap gap-2 mb-8 border-b border-sqs-ink/14 pb-4"
          >
            {PROJECT_STAGES.map((stage, i) => (
              <button
                key={stage.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                role="tab"
                id={`stage-tab-${stage.id}`}
                aria-selected={activeStage === stage.id}
                aria-controls={`stage-panel-${stage.id}`}
                tabIndex={activeStage === stage.id ? 0 : -1}
                onClick={() => setActiveStage(stage.id)}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
                className={`sqs-btn-press font-semibold text-sm px-4 py-2.5 rounded-sqs-pill min-h-[44px] transition-colors duration-200 whitespace-nowrap ${
                  activeStage === stage.id
                    ? 'bg-sqs-green text-sqs-charcoal'
                    : 'bg-sqs-concrete/20 text-sqs-ink-soft hover:bg-sqs-concrete/40'
                }`}
              >
                <span className="hidden sm:inline">{stage.label}</span>
                <span className="sm:hidden">{stage.shortLabel}</span>
              </button>
            ))}
          </div>

          {/* ── Tab panels ───────────────────────────────────── */}
          {PROJECT_STAGES.map((stage) => (
            <div
              key={stage.id}
              role="tabpanel"
              id={`stage-panel-${stage.id}`}
              aria-labelledby={`stage-tab-${stage.id}`}
              hidden={activeStage !== stage.id}
              className="animate-masked-reveal-up"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Stage description */}
                <div className="lg:col-span-4">
                  <div className="datum-line rounded-none">
                    <p className="sqs-label text-sqs-green mb-2">
                      {stage.label}
                    </p>
                    <p className="text-sqs-ink-soft leading-relaxed text-sm">
                      {stage.description}
                    </p>
                  </div>
                </div>

                {/* Services active at this stage */}
                <div className="lg:col-span-8">
                  <div className="space-y-0">
                    {stage.services.map((stageService) => {
                      const svc = getService(stageService.slug);
                      return (
                        <div
                          key={stageService.slug}
                          className="border-b border-sqs-ink/14 last:border-b-0 py-6"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                            <div className="sm:col-span-1 flex sm:justify-center">
                              <img
                                src={svc.icon}
                                alt={`${svc.name} icon`}
                                width={28}
                                height={28}
                                className="w-7 h-7"
                                aria-hidden="true"
                              />
                            </div>
                            <div className="sm:col-span-8">
                              <div className="flex items-center gap-3 mb-1">
                                <h3 className="text-sqs-ink text-base">
                                  {svc.name}
                                </h3>
                                <RoleBadge role={stageService.role} />
                              </div>
                              <p className="text-sqs-ink-soft text-sm leading-relaxed">
                                {stageService.note}
                              </p>
                            </div>
                            <div className="sm:col-span-3 flex sm:justify-end">
                              <Link
                                href={`/services/${svc.slug}`}
                                className="text-sqs-green font-semibold text-sm hover:underline transition-colors duration-200 min-h-[44px] inline-flex items-center"
                              >
                                View detail &rarr;
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── SERVICE COMPARISON MATRIX ────────────────────────────
           Shows how services overlap and connect across lifecycle.
      */}
      <section className="section-space sqs-surface-charcoal">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate text-sqs-concrete/60 mb-2">
            § 03 — SERVICE COMPARISON
          </p>
          <p className="sqs-label text-sqs-green mb-4">Connected practice</p>
          <h2 className="text-sqs-white animate-masked-reveal-up mb-2">
            How services relate across a project
          </h2>
          <p className="text-sqs-concrete leading-relaxed max-w-[var(--measure)] mb-12">
            Most projects move through predictable stages. SQS provides
            professional support at each stage, but the services are not
            isolated. The cost discipline built during quantity surveying
            informs the coordination approach in project management. The
            contractual clarity maintained during project oversight reduces the
            commercial friction that contractor assistance addresses. And when
            disputes occur, the evidence-based analysis draws on the
            measurement and contractual records maintained across earlier
            services.
          </p>

          {/* ── Lifecycle overlap matrix ──────────────────────── */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead>
                <tr>
                  <th className="text-left text-sqs-green font-semibold pb-4 pr-4 min-w-[160px]">
                    Service
                  </th>
                  {PROJECT_STAGES.map((stage) => (
                    <th
                      key={stage.id}
                      className="text-center text-sqs-concrete font-medium pb-4 px-2"
                    >
                      <span className="hidden md:inline">{stage.label}</span>
                      <span className="md:hidden">{stage.shortLabel}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SERVICES.map((svc) => {
                  const stagesForService = PROJECT_STAGES.filter(
                    (s) =>
                      s.services.some((ss) => ss.slug === svc.slug),
                  );
                  return (
                    <tr
                      key={svc.slug}
                      className="border-t border-sqs-concrete/16"
                    >
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-2">
                          <img
                            src={svc.icon}
                            alt=""
                            width={24}
                            height={24}
                            className="w-6 h-6 opacity-70"
                            aria-hidden="true"
                          />
                          <span className="text-sqs-white font-semibold">
                            {svc.name}
                          </span>
                        </div>
                      </td>
                      {PROJECT_STAGES.map((stage) => {
                        const match = stage.services.find(
                          (ss) => ss.slug === svc.slug,
                        );
                        if (match?.role === 'primary') {
                          return (
                            <td key={stage.id} className="text-center py-4 px-2">
                              <span className="inline-block w-8 h-8 rounded-sqs-pill bg-sqs-green text-sqs-charcoal font-bold text-xs flex items-center justify-center leading-none">
                                ●
                              </span>
                            </td>
                          );
                        }
                        if (match?.role === 'secondary') {
                          return (
                            <td key={stage.id} className="text-center py-4 px-2">
                              <span className="inline-block w-8 h-8 rounded-sqs-pill border border-sqs-green/40 text-sqs-green/60 font-bold text-xs flex items-center justify-center leading-none">
                                ○
                              </span>
                            </td>
                          );
                        }
                        return (
                          <td key={stage.id} className="text-center py-4 px-2">
                            <span className="text-sqs-concrete/30">—</span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-6 mt-6 text-xs text-sqs-concrete">
            <div className="flex items-center gap-2">
              <span className="inline-block w-6 h-6 rounded-sqs-pill bg-sqs-green text-sqs-charcoal font-bold text-xs flex items-center justify-center leading-none">
                ●
              </span>
              <span>Primary role at this stage</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-6 h-6 rounded-sqs-pill border border-sqs-green/40 text-sqs-green/60 font-bold text-xs flex items-center justify-center leading-none">
                ○
              </span>
              <span>Supporting contribution</span>
            </div>
          </div>

          {/* ── Extended narrative in accordion ──────────────── */}
          <div className="mt-12">
            <Accordion type="single" collapsible>
              <AccordionItem value="lifecycle-narrative">
                <AccordionTrigger className="text-sqs-white text-sm font-semibold min-h-[44px] hover:no-underline">
                  How the connected approach benefits your project
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="datum-line datum-line--white rounded-none">
                      <p className="text-sqs-concrete leading-relaxed mb-4 text-sm">
                        A client who engages SQS for quantity surveying at
                        inception gains the benefit of a practice that
                        understands how cost decisions made early will affect
                        contractual outcomes later. The cost baseline established
                        at feasibility becomes the reference against which
                        progress valuations, variation assessments and final
                        account figures are measured. That consistency does not
                        require all four services to be engaged — it is built
                        into the methodology of each individual service.
                      </p>
                    </div>
                    <div className="datum-line datum-line--white rounded-none">
                      <p className="text-sqs-concrete leading-relaxed mb-4 text-sm">
                        Similarly, a contractor seeking commercial assistance can
                        rely on the same measurement standards and contractual
                        interpretation that SQS applies in its quantity surveying
                        and dispute resolution work. The framework is consistent,
                        regardless of which service is engaged first. What the
                        practice offers is independence, precision and the
                        accountability that comes from professional registration
                        — the same rigour, the same principles, applied across
                        every service.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── CLOSING CTA — full-bleed green ───────────────────── */}
      <section className="section-space sqs-surface-green">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate text-sqs-charcoal/50 mb-2">
            § 04 — NEXT STEP
          </p>
          <h2 className="text-sqs-charcoal animate-masked-reveal-up mb-4">
            Which service fits your project?
          </h2>
          <p className="text-sqs-charcoal/80 leading-relaxed max-w-[var(--measure)] mb-8">
            If your project is at feasibility, mid-construction or facing a
            contractual dispute, SQS provides the independent analysis and
            structured oversight that clarifies your position and protects your
            investment. Contact the practice to discuss which service addresses
            your current need, or how multiple services can be combined for full
            lifecycle support.
          </p>
          <Link
            href="/contact"
            className="sqs-btn-press bg-sqs-charcoal text-sqs-green font-semibold text-sm px-6 py-3 rounded-sqs-pill inline-flex items-center gap-2 min-h-[44px] hover:bg-sqs-ink transition-colors duration-200"
          >
            Book a consultation
          </Link>
        </div>
      </section>
    </article>
  );
}
