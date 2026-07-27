'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/lib/site-data';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

const service = SERVICES[0];
const detail = service.detail;

/* ── Chapter sections ──────────────────────────────────── */
const chapters = [
  { id: 'overview', label: 'Overview', coord: '§ 00' },
  { id: 'problem', label: 'Problem', coord: '§ 01' },
  { id: 'approach', label: 'Approach', coord: '§ 02' },
  { id: 'process', label: 'Process', coord: '§ 03' },
  { id: 'capabilities', label: 'Capabilities', coord: '§ 04' },
  { id: 'outcomes', label: 'Outcomes', coord: '§ 05' },
  { id: 'contact', label: 'Contact', coord: '§ 06' },
];

/* ── Stage descriptions (progressive disclosure) ──────── */
const stageDetail: Record<number, string> = {
  0: 'Before a project proceeds, a realistic cost baseline must be established. SQS prepares feasibility estimates and cost plans that give clients a grounded understanding of projected expenditure, enabling informed decisions about scope, procurement and budget commitment before construction begins.',
  1: 'Accurate measurement is the foundation of cost control. SQS prepares bills of quantities that translate design documentation into quantified work items, measured according to recognised standards. This measurement provides the reference against which tenders are compared, progress is valued and variations are assessed.',
  2: 'Tender documentation prepared by SQS ensures that bids are evaluated on consistent, measurable criteria. The practice supports clients through tender analysis, clarifies pricing discrepancies and recommends contractors whose submissions demonstrate both competitiveness and contractual compliance.',
  3: 'During construction, SQS provides regular progress valuations and cost reports that track expenditure against the approved budget. These reports give stakeholders verified information at defined milestones, allowing early identification of cost trends and timely corrective decisions.',
  4: 'At project completion, SQS prepares the final account: a verified settlement of all measured work, variations, adjustments and contractual claims. The final account closes the project with figures agreed between parties, reducing the likelihood of post-completion disputes.',
};

/* ── Outcome descriptions ──────────────────────────────── */
const outcomeDetail: Record<string, string> = {
  'Budget transparency from inception': 'A cost baseline established at feasibility gives every stakeholder a shared reference point. When the budget is transparent from the start, scope decisions can be evaluated against a known financial position.',
  'Reduced financial risk and disputes': 'Systematic cost discipline reduces the likelihood of budget overruns and payment disagreements. Verified cost information gives parties a factual basis for agreement rather than competing interpretations.',
  'Clear payment milestones': 'Progress valuations tied to measured work provide a predictable payment structure. Contractors receive payment for verified progress; clients pay only for work measured and assessed according to the contract.',
  'Independent cost verification': 'Cost reports prepared by a registered quantity surveyor carry professional accountability. Independence ensures verification reflects the measured position, not the preference of any party.',
  'Informed project decisions': 'When cost information is accurate, current and independently verified, stakeholders can make timely decisions about scope changes, procurement strategy and budget management.',
};

/* ── Project lifecycle relevance ──────────────────────── */
const lifecycleStages = [
  { label: 'Feasibility', relevant: true, note: 'Cost planning and budget baseline' },
  { label: 'Measurement', relevant: true, note: 'Bills of quantities and measured items' },
  { label: 'Tender', relevant: true, note: 'Documentation, analysis and evaluation' },
  { label: 'Construction', relevant: true, note: 'Valuation and cost reporting' },
  { label: 'Completion', relevant: true, note: 'Final account agreement' },
];

/* ── JSON-LD ──────────────────────────────────────────── */
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://steenkampqs.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://steenkampqs.com/services' },
    { '@type': 'ListItem', position: 3, name: 'Quantity Surveying', item: 'https://steenkampqs.com/services/quantity-surveying' },
  ],
};

export default function QuantitySurveyingPage() {
  const [activeChapter, setActiveChapter] = useState('overview');

  /* ── IntersectionObserver for chapter tracking ──── */
  useEffect(() => {
    const ids = chapters.map(c => c.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        }
      },
      { threshold: 0.2, rootMargin: '-10% 0px -60% 0px' }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <article className="min-h-[100dvh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Breadcrumb ─────────────────────────────── */}
      <nav aria-label="Breadcrumb" className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20 pt-6">
        <ol className="flex items-center gap-2 text-xs text-sqs-concrete">
          <li><Link href="/" className="hover:text-sqs-ink transition-colors">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/services" className="hover:text-sqs-ink transition-colors">Services</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-sqs-ink font-semibold">{service.name}</li>
        </ol>
      </nav>

      {/* ── Sticky Chapter Navigation ────────────────
            Green-accented horizontal strip with datum-line markers */}
      <div className="sticky top-0 z-30 sqs-surface-mineral border-b border-sqs-ink/8 shadow-sm">
        <nav aria-label="Chapter navigation" className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <ul className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-thin" role="tablist">
            {chapters.map((ch) => (
              <li key={ch.id} role="tab" aria-selected={activeChapter === ch.id}>
                <button
                  onClick={() => scrollTo(ch.id)}
                  className={`sqs-btn-press flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors min-h-[44px] ${
                    activeChapter === ch.id
                      ? 'bg-sqs-green/15 text-sqs-green-dark datum-line rounded-none'
                      : 'text-sqs-ink/60 hover:text-sqs-ink hover:bg-sqs-ink/5'
                  }`}
                  aria-current={activeChapter === ch.id ? 'true' : undefined}
                >
                  <span className="sqs-coordinate text-[10px] hidden sm:inline">{ch.coord}</span>
                  {ch.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ── § 00  HERO — Green surface, text-left / image-right-wide ── */}
      <section id="overview" className="sqs-surface-green section-space">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Text — left 5 cols */}
            <div className="col-span-4 lg:col-span-5 animate-masked-reveal-up">
              <span className="sqs-label text-sqs-charcoal/70 mb-3 block">Inception</span>
              <h1 className="text-sqs-charcoal mb-4">{detail.h1}</h1>
              <p className="text-sqs-charcoal/80 leading-relaxed mb-6 max-w-[var(--measure)]">{detail.lead}</p>
              <Link
                href="/contact"
                className="sqs-btn-press sqs-green-glow inline-flex items-center bg-sqs-charcoal text-sqs-green font-semibold text-sm px-6 py-3 rounded-[var(--radius-sqs-pill)] hover:bg-sqs-ink transition-colors whitespace-nowrap min-h-[44px]"
              >
                Book a consultation
              </Link>
            </div>
            {/* Image — right 7 cols (wide) */}
            <div className="col-span-4 lg:col-span-7 lg:col-start-6 animate-slide-from-right stagger-2">
              <div className="datum-line--ink rounded-none">
                <Image
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  width={service.heroImageWidth}
                  height={service.heroImageHeight}
                  loading="lazy"
                  className="w-full h-auto rounded-[var(--radius-sqs-content)] object-cover shadow-lg"
                />
              </div>
              {/* Scale ticks below hero image */}
              <div className="scale-ticks mt-4 pl-5 lg:pl-6">
                {[12,6,12,4,12,6,4,12,6,12,4,6,12,4,12,6,12].map((h, i) => (
                  <span key={i} className={`tick tick-${h >= 12 ? 'major' : h >= 6 ? 'mid' : 'minor'}`} style={{ width: '8px' }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── § 01  Problem ─────────────────────────────── */}
      <section id="problem" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1">§ 01</p>
              <p className="sqs-label text-sqs-green">The problem</p>
            </div>
            <div className="col-span-4 lg:col-span-9 datum-line rounded-none">
              <h2 className="text-sqs-ink mb-4">Construction costs are inherently uncertain</h2>
              <p className="text-sqs-ink-soft leading-relaxed max-w-[var(--measure)]">
                Without rigorous cost management, projects face budget overruns, payment disputes and financial risk that erode trust between stakeholders.
              </p>
              <Accordion type="single" collapsible className="mt-6 max-w-[var(--measure)]">
                <AccordionItem value="problem-detail">
                  <AccordionTrigger className="text-sqs-ink font-medium text-sm min-h-[44px]">
                    Why cost discipline matters
                  </AccordionTrigger>
                  <AccordionContent className="text-sqs-ink-soft/80 leading-relaxed text-sm">
                    {detail.problem}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── § 02  Approach ─────────────────────────────── */}
      <section id="approach" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1">§ 02</p>
              <p className="sqs-label text-sqs-green">Our approach</p>
            </div>
            <div className="col-span-4 lg:col-span-9 datum-line rounded-none">
              <h2 className="text-sqs-ink mb-4">Independent, systematic cost control</h2>
              <p className="text-sqs-ink-soft leading-relaxed max-w-[var(--measure)]">
                SQS provides independent cost control throughout the entire construction lifecycle—from first estimate to final account.
              </p>
              <Accordion type="single" collapsible className="mt-6 max-w-[var(--measure)]">
                <AccordionItem value="role-detail">
                  <AccordionTrigger className="text-sqs-ink font-medium text-sm min-h-[44px]">
                    Full scope of our role
                  </AccordionTrigger>
                  <AccordionContent className="text-sqs-ink-soft/80 leading-relaxed text-sm">
                    {detail.role}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── § 03  Process — Project-stage relevance with timeline ── */}
      <section id="process" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-1">§ 03</p>
          <p className="sqs-label text-sqs-green mb-3">Process stages</p>
          <h2 className="text-sqs-ink mb-10">From first estimate to final account</h2>

          {/* Lifecycle relevance — horizontal timeline */}
          <div className="mb-12">
            <p className="sqs-label-ink text-xs mb-4">Project lifecycle relevance</p>
            <div className="flex flex-wrap gap-3 lg:gap-0 items-stretch">
              {lifecycleStages.map((ls, i) => (
                <div
                  key={ls.label}
                  className={`flex-1 min-w-[120px] lg:min-w-0 border-t-3 pt-4 px-2 ${
                    ls.relevant
                      ? 'border-sqs-green'
                      : 'border-sqs-concrete/40'
                  }`}
                >
                  <span className="sqs-coordinate text-[10px] block mb-1">{String(i + 1).padStart(2, '0')}</span>
                  <p className={`text-xs font-semibold ${ls.relevant ? 'text-sqs-ink' : 'text-sqs-ink/40'}`}>
                    {ls.label}
                  </p>
                  {ls.relevant && (
                    <p className="text-[11px] text-sqs-ink-soft mt-1 leading-snug">{ls.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Process stages — accordion detail */}
          <div className="max-w-[var(--measure)]">
            <Accordion type="multiple" className="space-y-0">
              {detail.stages.map((stage, i) => (
                <AccordionItem key={stage} value={`stage-${i}`} className="border-b border-sqs-ink/10 last:border-b-0">
                  <AccordionTrigger className="text-sqs-ink font-medium min-h-[44px] hover:no-underline">
                    <span className="flex items-center gap-3">
                      <span className="sqs-coordinate text-[10px]">{String(i + 1).padStart(2, '0')}</span>
                      {stage}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sqs-ink-soft/80 leading-relaxed text-sm">
                    {stageDetail[i]}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── § 04  Visual Context — Capabilities as measured items ── */}
      <section id="capabilities" className="section-space sqs-surface-green/5">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-1">§ 04</p>
          <p className="sqs-label text-sqs-green mb-3">Capabilities</p>
          <h2 className="text-sqs-ink mb-8">Measurement-driven cost management</h2>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
            {service.capabilities.map((cap, i) => (
              <div
                key={cap}
                className={`datum-line rounded-none pb-3 mb-4 animate-masked-reveal-up stagger-${i + 1}`}
              >
                <span className="sqs-coordinate text-[10px] block mb-2">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-sqs-ink font-medium text-sm leading-snug">{cap}</p>
              </div>
            ))}
          </div>

          {/* Scale ticks visual */}
          <div className="scale-ticks mt-10">
            {[12,4,6,12,4,6,12,4,6,12,6,4,12,4,12,6,12,4,6,12].map((h, i) => (
              <span key={i} className={`tick tick-${h >= 12 ? 'major' : h >= 6 ? 'mid' : 'minor'}`} style={{ width: '6px' }} />
            ))}
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── § 05  Outcomes — Vertical index with datum-line ── */}
      <section id="outcomes" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1">§ 05</p>
              <p className="sqs-label text-sqs-green mb-3">What you gain</p>
              <h2 className="text-sqs-ink">Measured outcomes</h2>
            </div>
            <div className="col-span-4 lg:col-span-9">
              {/* Vertical index — each outcome as a datum-line row */}
              <div className="space-y-0">
                {detail.outcomes.map((outcome, i) => (
                  <div
                    key={outcome}
                    className={`border-b border-sqs-ink/10 last:border-b-0 datum-line rounded-none py-5 animate-masked-reveal-up stagger-${i + 1}`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="sqs-coordinate text-[10px] pt-1 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      <div className="flex-1">
                        <h3 className="text-sqs-ink text-base font-semibold mb-1">{outcome}</h3>
                        <p className="text-sqs-ink-soft/70 text-sm leading-relaxed">{outcomeDetail[outcome]}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── § 06  Contact CTA ─────────────────────────── */}
      <section id="contact" className="sqs-surface-ink section-space">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="max-w-[var(--measure)]">
            <h2 className="text-sqs-white mb-4">Need cost clarity for your project?</h2>
            <p className="text-sqs-concrete leading-relaxed mb-8">
              From feasibility estimates to final account agreement, SQS provides the independent cost management that protects your investment.
            </p>
            <Link
              href="/contact"
              className="sqs-btn-press sqs-green-glow inline-flex items-center bg-sqs-green text-sqs-ink font-semibold text-sm px-6 py-3 rounded-[var(--radius-sqs-pill)] hover:bg-sqs-green-dark transition-colors whitespace-nowrap min-h-[44px]"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
