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

const service = SERVICES[2];
const detail = service.detail;

/* ── Chapter sections ──────────────────────────────────── */
const chapters = [
  { id: 'overview', label: 'Overview', num: '3.0' },
  { id: 'risk', label: 'Risk', num: '3.1' },
  { id: 'support', label: 'Support', num: '3.2' },
  { id: 'workflow', label: 'Workflow', num: '3.3' },
  { id: 'fit', label: 'Fit', num: '3.4' },
  { id: 'deliverables', label: 'Deliverables', num: '3.5' },
  { id: 'contact', label: 'Contact', num: '3.6' },
];

/* ── Stage descriptions ────────────────────────────────── */
const stageDetail: Record<number, string> = {
  0: 'An accurate tender submission starts with accurate measurement. SQS assists contractors in preparing measurement for bid submissions, ensuring that the quantities and rates reflect the scope defined in the tender documents. This preparation reduces the risk of underpricing scope items and provides a measured baseline for subsequent commercial administration.',
  1: 'Once the contract is awarded, commercial documentation and administration must begin immediately. SQS supports the contractor in establishing the commercial framework for the project: contract interpretation, measurement baselines, payment claim schedules and variation tracking procedures.',
  2: 'Regular progress valuations and payment claims require measurement that reflects work completed to date, valued at contract rates. SQS prepares these valuations with the same measurement discipline applied in quantity surveying, ensuring that claims are accurate, contractually compliant and submitted on the programme required by the contract.',
  3: 'Variations must be identified as they occur, quantified in terms of scope change and cost impact, and documented in the format required by the contract. SQS assists contractors in the identification and quantification of variations, preparing the measurement and pricing documentation that supports the variation claim.',
  4: 'The final account is the comprehensive settlement of all measured work, variations, adjustments and contractual claims at project completion. SQS prepares the contractor\'s final account documentation with the precision and supporting evidence that facilitate fair negotiation and timely agreement.',
};

/* ── Outcome descriptions ──────────────────────────────── */
const outcomeDetail: Record<string, string> = {
  'Accurate tender submissions': 'Measurement prepared by a professional quantity surveyor ensures that the contractor\'s tender pricing is based on accurate quantities, reducing the risk of scope underpricing and providing a measured baseline for subsequent commercial administration.',
  'Timely and fair payment claims': 'Progress valuations prepared with measurement discipline give the contractor contractually compliant claims that reflect actual work completed. Accurate claims are processed more efficiently, reducing payment delays and cash flow strain.',
  'Clear variation records': 'Variations documented as they occur, with measured scope changes and priced impacts, create a clear record that supports fair assessment. Prompt documentation reduces the risk of items being overlooked or disputed at final account stage.',
  'Reduced commercial disputes': 'When commercial documentation is prepared with professional rigour, both parties have a factual basis for agreement. Accurate measurement and timely claims reduce the information gaps that lead to disputes between contractor and client.',
  'Confident project delivery': 'Contractors who have professional commercial support can focus on construction delivery while the commercial function is managed with precision. This separation of concerns reduces the distraction and risk of managing commercial administration without dedicated professional support.',
};

/* ── Project lifecycle relevance ──────────────────────── */
const lifecycleStages = [
  { label: 'Feasibility', relevant: false, note: '' },
  { label: 'Measurement', relevant: true, role: 'Support', note: 'Measurement support for tender submissions' },
  { label: 'Tender', relevant: true, role: 'Support', note: 'Bid and tender measurement preparation' },
  { label: 'Construction', relevant: true, role: 'Support', note: 'Valuation, payment claims and variations' },
  { label: 'Completion', relevant: true, role: 'Support', note: 'Final account preparation and agreement' },
];

/* ── JSON-LD ──────────────────────────────────────────── */
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://steenkampqs.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://steenkampqs.com/services' },
    { '@type': 'ListItem', position: 3, name: 'Contractor Assistance', item: 'https://steenkampqs.com/services/contractor-assistance' },
  ],
};

export default function ContractorAssistancePage() {
  const [activeChapter, setActiveChapter] = useState('overview');

  useEffect(() => {
    const ids = chapters.map(c => c.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveChapter(entry.target.id);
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

      {/* ── Sticky Chapter Navigation —
            Mineral surface, minimal coordinate-numbered strip */}
      <div className="sticky top-0 z-30 bg-sqs-white border-b border-sqs-ink/6 shadow-sm">
        <nav aria-label="Chapter navigation" className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <ul className="flex items-center gap-2 overflow-x-auto py-3" role="tablist">
            {chapters.map((ch) => (
              <li key={ch.id} role="tab" aria-selected={activeChapter === ch.id}>
                <button
                  onClick={() => scrollTo(ch.id)}
                  className={`sqs-btn-press flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-all min-h-[44px] ${
                    activeChapter === ch.id
                      ? 'bg-sqs-green/10 text-sqs-green border border-sqs-green/30'
                      : 'text-sqs-ink/50 hover:text-sqs-ink hover:bg-sqs-ink/3'
                  }`}
                  aria-current={activeChapter === ch.id ? 'true' : undefined}
                >
                  <span className="sqs-coordinate text-[10px]">{ch.num}</span>
                  {ch.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ── § 00  HERO — Mineral surface, text-offset-left / image-right-narrow + caption ── */}
      <section id="overview" className="sqs-surface-mineral section-space">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Text — offset left: col 2–8 (7 cols, starting from col 2) */}
            <div className="col-span-4 lg:col-span-7 lg:col-start-2 animate-masked-reveal-up">
              <span className="sqs-label text-sqs-green mb-3 block">Delivery</span>
              <h1 className="text-sqs-ink mb-4">{detail.h1}</h1>
              <p className="text-sqs-ink-soft leading-relaxed mb-6 max-w-[var(--measure)]">{detail.lead}</p>
              <Link
                href="/contact"
                className="sqs-btn-press inline-flex items-center bg-sqs-green text-sqs-charcoal font-semibold text-sm px-6 py-3 rounded-[var(--radius-sqs-pill)] hover:bg-sqs-green-dark transition-colors whitespace-nowrap min-h-[44px]"
              >
                Book a consultation
              </Link>
            </div>
            {/* Image — narrow right: col 10–12 (3 cols) with caption */}
            <div className="col-span-4 lg:col-span-4 lg:col-start-10 animate-slide-from-right stagger-2">
              <div className="datum-line rounded-none">
                <Image
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  width={service.heroImageWidth}
                  height={service.heroImageHeight}
                  loading="lazy"
                  className="w-full h-auto rounded-[var(--radius-sqs-content)] object-cover shadow-md"
                />
              </div>
              {/* Caption below image */}
              <p className="text-xs text-sqs-ink-soft mt-3 italic leading-relaxed">
                Commercial support for contractors working on construction projects in Namibia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── § 01  Risk — Card-style layout ─────────────── */}
      <section id="risk" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1">3.1</p>
              <p className="sqs-label text-sqs-green">Commercial risk</p>
            </div>
            <div className="col-span-4 lg:col-span-9">
              {/* Concise problem in a card */}
              <div className="bg-sqs-white rounded-[var(--radius-sqs-content)] p-6 shadow-sm border border-sqs-ink/6 mb-4">
                <h2 className="text-sqs-ink mb-3">Commercial risk without rigour</h2>
                <p className="text-sqs-ink-soft leading-relaxed max-w-[var(--measure)]">
                  Inaccurate measurement, late payment claims and poorly documented variations undermine project delivery and profitability.
                </p>
              </div>
              {/* Accordion for detail */}
              <Accordion type="single" collapsible className="max-w-[var(--measure)]">
                <AccordionItem value="risk-detail">
                  <AccordionTrigger className="text-sqs-ink font-medium text-sm min-h-[44px]">
                    Understanding commercial risk for contractors
                  </AccordionTrigger>
                  <AccordionContent className="text-sqs-ink-soft/80 leading-relaxed text-sm">
                    {detail.problem}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="risk-consequence">
                  <AccordionTrigger className="text-sqs-ink font-medium text-sm min-h-[44px]">
                    Consequences of inadequate commercial administration
                  </AccordionTrigger>
                  <AccordionContent className="text-sqs-ink-soft/80 leading-relaxed text-sm">
                    A tender submitted without accurate measurement may underprice the scope. A progress valuation that does not reflect measured work delays payment and strains cash flow. A variation that is not documented promptly may never be recovered. The risk is compounded when contractors must manage delivery and commercial administration simultaneously.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── § 02  Support ─────────────────────────────── */}
      <section id="support" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1">3.2</p>
              <p className="sqs-label text-sqs-green">Our support</p>
            </div>
            <div className="col-span-4 lg:col-span-9 datum-line rounded-none">
              <h2 className="text-sqs-ink mb-4">Professional commercial support throughout construction</h2>
              <p className="text-sqs-ink-soft leading-relaxed max-w-[var(--measure)]">
                From accurate measurement for tender submissions through progress valuation to final account negotiation, SQS ensures commercial matters are handled with precision.
              </p>
              <Accordion type="single" collapsible className="mt-6 max-w-[var(--measure)]">
                <AccordionItem value="support-full">
                  <AccordionTrigger className="text-sqs-ink font-medium text-sm min-h-[44px]">
                    Full scope of commercial support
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

      {/* ── § 03  Workflow — numbered step cards ─────── */}
      <section id="workflow" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-1">3.3</p>
          <p className="sqs-label text-sqs-green mb-3">Workflow stages</p>
          <h2 className="text-sqs-ink mb-10">From bid preparation to final account</h2>

          {/* Lifecycle relevance — checklist-style cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4 mb-12">
            {lifecycleStages.map((ls, i) => (
              <div
                key={ls.label}
                className={`rounded-[var(--radius-sqs-content)] p-4 border ${
                  ls.relevant
                    ? 'bg-sqs-green/8 border-sqs-green/30'
                    : 'bg-sqs-ink/3 border-sqs-ink/6 opacity-50'
                }`}
              >
                <span className="sqs-coordinate text-[10px] block mb-2">{String(i + 1).padStart(2, '0')}</span>
                <p className={`text-xs font-semibold ${ls.relevant ? 'text-sqs-ink' : 'text-sqs-ink/50'}`}>
                  {ls.label}
                </p>
                {ls.relevant && (
                  <p className="text-[11px] text-sqs-green-dark mt-1 font-medium">{ls.role}</p>
                )}
              </div>
            ))}
          </div>

          {/* Stages — numbered step cards with accordion */}
          <div className="max-w-[var(--measure)]">
            <Accordion type="multiple" className="space-y-0">
              {detail.stages.map((stage, i) => (
                <AccordionItem key={stage} value={`stage-${i}`} className="border-b border-sqs-ink/10 last:border-b-0">
                  <AccordionTrigger className="text-sqs-ink font-medium min-h-[44px] hover:no-underline">
                    <span className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-sqs-green/15 text-sqs-green-dark text-xs font-bold">
                        {i + 1}
                      </span>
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

      {/* ── § 04  Fit — Visual context: checklist/commercial docs style ── */}
      <section id="fit" className="section-space bg-sqs-white">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-1">3.4</p>
          <p className="sqs-label text-sqs-green mb-3">Capabilities</p>
          <h2 className="text-sqs-ink mb-8">Commercial and measurement support</h2>

          {/* Checklist-style capability cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[60rem]">
            {service.capabilities.map((cap, i) => (
              <div
                key={cap}
                className={`flex items-start gap-3 p-4 rounded-[var(--radius-sqs-content)] bg-sqs-mineral border border-sqs-ink/6 hover:border-sqs-green/30 transition-colors animate-masked-reveal-up stagger-${i + 1}`}
              >
                {/* Checkbox-style indicator */}
                <div className="shrink-0 w-5 h-5 rounded-sm border-2 border-sqs-green/60 flex items-center justify-center mt-0.5">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none" className="text-sqs-green">
                    <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <span className="sqs-coordinate text-[10px] block mb-1">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-sqs-ink font-medium text-sm leading-snug">{cap}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── § 05  Deliverables — Accordion outcomes ── */}
      <section id="deliverables" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1">3.5</p>
              <p className="sqs-label text-sqs-green">Deliverables</p>
              <h2 className="text-sqs-ink">What you gain</h2>
            </div>
            <div className="col-span-4 lg:col-span-9">
              {/* Accordion outcomes — unique to CA */}
              <Accordion type="multiple" className="space-y-0 max-w-[var(--measure)]">
                {detail.outcomes.map((outcome, i) => (
                  <AccordionItem key={outcome} value={outcome} className="border-b border-sqs-ink/10 last:border-b-0">
                    <AccordionTrigger className="text-sqs-ink font-semibold text-sm min-h-[44px] hover:no-underline">
                      <span className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sqs-green/12 text-sqs-green text-[10px] font-bold">
                          {i + 1}
                        </span>
                        {outcome}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-sqs-ink-soft/80 leading-relaxed text-sm pl-9">
                      {outcomeDetail[outcome]}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* ── § 06  Contact CTA ─────────────────────────── */}
      <section id="contact" className="bg-sqs-white section-space border-t border-sqs-ink/8">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1">3.6</p>
            </div>
            <div className="col-span-4 lg:col-span-9 datum-line rounded-none">
              <h2 className="text-sqs-ink mb-4">Need commercial support for your contract?</h2>
              <p className="text-sqs-ink-soft leading-relaxed mb-8 max-w-[var(--measure)]">
                From tender measurement to final account preparation, SQS provides professional commercial assistance that helps contractors deliver with confidence.
              </p>
              <Link
                href="/contact"
                className="sqs-btn-press sqs-green-glow inline-flex items-center bg-sqs-green text-sqs-charcoal font-semibold text-sm px-6 py-3 rounded-[var(--radius-sqs-pill)] hover:bg-sqs-green-dark transition-colors whitespace-nowrap min-h-[44px]"
              >
                Book a consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
