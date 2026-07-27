'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/lib/site-data';

const service = SERVICES[3];
const detail = service.detail;

/* ── Chapter sections ──────────────────────────────────── */
const chapters = [
  { id: 'overview', label: 'Overview', ref: 'DR-00' },
  { id: 'conflict', label: 'Conflict', ref: 'DR-01' },
  { id: 'position', label: 'Position', ref: 'DR-02' },
  { id: 'process', label: 'Process', ref: 'DR-03' },
  { id: 'context', label: 'Context', ref: 'DR-04' },
  { id: 'outcomes', label: 'Outcomes', ref: 'DR-05' },
  { id: 'enquire', label: 'Enquire', ref: 'DR-06' },
];

/* ── Stage descriptions ────────────────────────────────── */
const stageDetail: Record<number, string> = {
  0: 'Every dispute begins with the contract. SQS reviews the contractual framework to understand the obligations, entitlements and procedures that govern the disputed matter. This review establishes the interpretive basis for subsequent analysis: what the contract requires, what it permits and what it prohibits.',
  1: 'Claim quantification requires the same measurement discipline applied in quantity surveying. SQS quantifies the financial and scope positions of each claim, preparing documentation that sets out the measured basis, contractual reference and calculated impact. This quantification transforms subjective dispute positions into measurable, verifiable claims.',
  2: 'SQS provides an independent opinion on the dispute, drawing on the contract review, claim quantification and professional measurement expertise. This analysis sets out the factual position, the contractual interpretation and the professional assessment of the merits of each claim. Independent analysis gives both parties a reference point that is not aligned with either side\'s advocacy.',
  3: 'When parties agree to mediate or negotiate toward resolution, SQS supports the process with the evidence, quantification and contractual analysis prepared in earlier stages. The practice does not act as mediator but provides the factual and professional input that enables productive discussion.',
  4: 'The final stage of dispute resolution is reaching agreement and documenting the settlement. SQS assists in preparing the resolution documentation that records the agreed terms, financial settlement and any ongoing obligations. A well-documented settlement closes the dispute with clarity and reduces the risk of recurrence.',
};

/* ── Outcome descriptions ──────────────────────────────── */
const outcomeDetail: Record<string, string> = {
  'Clear understanding of contractual positions': 'A contract review that identifies the relevant obligations, entitlements and procedures gives each party a factual understanding of its contractual position. When the contractual reference is clear, dispute positions can be assessed against what the contract actually requires.',
  'Evidence-based claim assessment': 'Claims quantified with measurement discipline and contractual reference can be assessed on their merits rather than their advocacy. Evidence-based assessment narrows the scope of disagreement and creates the conditions for informed negotiation.',
  'Reduced dispute duration': 'Independent analysis that clarifies the factual and contractual position reduces the time required for parties to understand the dispute, assess their positions and negotiate resolution. Earlier clarity leads to earlier agreement.',
  'Fair and informed resolution': 'Resolution based on independent, evidence-based analysis is more likely to be fair, durable and accepted by both parties. When the settlement reflects the contractual and factual position, the outcome is equitable and the risk of recurrence is reduced.',
  'Preserved professional relationships': 'Construction projects require ongoing professional relationships between clients, contractors, consultants and regulators. Disputes resolved with clarity and fairness preserve those relationships, protecting the professional connections the industry depends on.',
};

/* ── Project lifecycle relevance ──────────────────────── */
const lifecycleStages = [
  { label: 'Feasibility', relevant: false, note: '' },
  { label: 'Measurement', relevant: false, note: '' },
  { label: 'Tender', relevant: false, note: '' },
  { label: 'Construction', relevant: true, role: 'Reactive', note: 'Contract review, claim quantification' },
  { label: 'Completion', relevant: true, role: 'Reactive', note: 'Mediation, settlement facilitation' },
];

/* ── JSON-LD ──────────────────────────────────────────── */
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://steenkampqs.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://steenkampqs.com/services' },
    { '@type': 'ListItem', position: 3, name: 'Dispute Resolution', item: 'https://steenkampqs.com/services/dispute-resolution' },
  ],
};

export default function DisputeResolutionPage() {
  const [activeChapter, setActiveChapter] = useState('overview');
  const [expandedStage, setExpandedStage] = useState<number | null>(null);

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
      <nav aria-label="Breadcrumb" className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20 pt-6 sqs-surface-ink">
        <ol className="flex items-center gap-2 text-xs text-sqs-concrete">
          <li><Link href="/" className="hover:text-sqs-mineral transition-colors">Home</Link></li>
          <li aria-hidden="true" className="text-sqs-concrete/40">/</li>
          <li><Link href="/services" className="hover:text-sqs-mineral transition-colors">Services</Link></li>
          <li aria-hidden="true" className="text-sqs-concrete/40">/</li>
          <li className="text-sqs-white font-semibold">{service.name}</li>
        </ol>
      </nav>

      {/* ── Sticky Chapter Navigation —
            Ink surface, coordinate-reference labels */}
      <div className="sticky top-0 z-30 sqs-surface-ink border-b border-sqs-white/6 shadow-md">
        <nav aria-label="Chapter navigation" className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <ul className="flex items-center gap-1 overflow-x-auto py-3" role="tablist">
            {chapters.map((ch) => (
              <li key={ch.id} role="tab" aria-selected={activeChapter === ch.id}>
                <button
                  onClick={() => scrollTo(ch.id)}
                  className={`sqs-btn-press flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-all min-h-[44px] ${
                    activeChapter === ch.id
                      ? 'bg-sqs-green text-sqs-ink'
                      : 'text-sqs-concrete hover:text-sqs-mineral hover:bg-sqs-white/6'
                  }`}
                  aria-current={activeChapter === ch.id ? 'true' : undefined}
                >
                  <span className="sqs-coordinate text-[10px] text-sqs-concrete/60 hidden sm:inline">{ch.ref}</span>
                  {ch.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ── § 00  HERO — Ink surface, text-left / image-right-offset with green overlay ── */}
      <section id="overview" className="sqs-surface-ink section-space">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Text — left 6 cols */}
            <div className="col-span-4 lg:col-span-6 animate-masked-reveal-up">
              <span className="sqs-label text-sqs-green mb-3 block">Resolution</span>
              <h1 className="text-sqs-white mb-4">{detail.h1}</h1>
              <p className="text-sqs-concrete leading-relaxed mb-6 max-w-[var(--measure)]">{detail.lead}</p>
              <Link
                href="/contact"
                className="sqs-btn-press sqs-green-glow inline-flex items-center bg-sqs-green text-sqs-ink font-semibold text-sm px-6 py-3 rounded-[var(--radius-sqs-pill)] hover:bg-sqs-green-dark transition-colors whitespace-nowrap min-h-[44px]"
              >
                Book a consultation
              </Link>
            </div>
            {/* Image — offset right with green overlay */}
            <div className="col-span-4 lg:col-span-5 lg:col-start-8 lg:mt-8 animate-slide-from-right stagger-2">
              <div className="relative datum-line--white rounded-none">
                {/* Green overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-sqs-green/30 via-sqs-green/15 to-transparent rounded-[var(--radius-sqs-content)] z-10 pointer-events-none" />
                <Image
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  width={service.heroImageWidth}
                  height={service.heroImageHeight}
                  loading="lazy"
                  className="w-full h-auto rounded-[var(--radius-sqs-content)] object-cover"
                />
                {/* Coordinate marker on overlay */}
                <div className="absolute bottom-4 right-4 z-20">
                  <span className="sqs-coordinate text-[10px] text-sqs-white/60 bg-sqs-ink/50 px-2 py-1 rounded">DR-00 / REF</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── § 01  Conflict — combined problem narrative ── */}
      <section id="conflict" className="section-space sqs-surface-ink-soft">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1 text-sqs-concrete">DR-01</p>
              <p className="sqs-label text-sqs-green">The conflict</p>
            </div>
            <div className="col-span-4 lg:col-span-9 datum-line--white rounded-none">
              <h2 className="text-sqs-white mb-4">Disputes that escalate without independent analysis</h2>
              <p className="text-sqs-concrete/80 leading-relaxed max-w-[var(--measure)]">
                When contractual disagreements lack independent analysis, positions widen and resolution becomes protracted. The financial and relational costs compound.
              </p>
              {/* Progressive disclosure — expandable details */}
              <div className="mt-6 max-w-[var(--measure)] space-y-4">
                <button
                  onClick={() => {
                    const el = document.getElementById('conflict-detail');
                    if (el) el.classList.toggle('hidden');
                  }}
                  className="sqs-btn-press text-sqs-green text-sm font-medium min-h-[44px] inline-flex items-center gap-2 hover:text-sqs-green-dark transition-colors"
                  aria-expanded="false"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  Read full analysis
                </button>
                <div id="conflict-detail" className="hidden">
                  <p className="text-sqs-concrete/70 leading-relaxed text-sm">{detail.problem}</p>
                  <p className="text-sqs-concrete/70 leading-relaxed text-sm mt-4">
                    Construction disputes arise from specific causes: a payment claim one party considers overstated, a variation the other says was not instructed, a clause interpreted differently by each side. Without independent analysis, each party proceeds on its own interpretation, and the gap widens.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" style={{ background: 'linear-gradient(90deg, var(--sqs-white) 0%, transparent 100%)' }} />

      {/* ── § 02  Position — Role ─────────────────────────── */}
      <section id="position" className="section-space sqs-surface-ink-soft">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1 text-sqs-concrete">DR-02</p>
              <p className="sqs-label text-sqs-green">Our position</p>
            </div>
            <div className="col-span-4 lg:col-span-9 datum-line--white rounded-none">
              <h2 className="text-sqs-white mb-4">Independent, evidence-based analysis</h2>
              <p className="text-sqs-concrete/80 leading-relaxed max-w-[var(--measure)]">
                SQS assesses the factual position—what was measured, contracted, delivered and claimed—without advocating for either party.
              </p>
              <div className="mt-6 max-w-[var(--measure)] space-y-4">
                <button
                  onClick={() => {
                    const el = document.getElementById('position-detail');
                    if (el) el.classList.toggle('hidden');
                  }}
                  className="sqs-btn-press text-sqs-green text-sm font-medium min-h-[44px] inline-flex items-center gap-2 hover:text-sqs-green-dark transition-colors"
                  aria-expanded="false"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  Full scope of our role
                </button>
                <div id="position-detail" className="hidden">
                  <p className="text-sqs-concrete/70 leading-relaxed text-sm">{detail.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" style={{ background: 'linear-gradient(90deg, var(--sqs-white) 0%, transparent 100%)' }} />

      {/* ── § 03  Process — coordinate-based stage list ── */}
      <section id="process" className="section-space sqs-surface-ink-soft">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-1 text-sqs-concrete">DR-03</p>
          <p className="sqs-label text-sqs-green mb-3">Resolution process</p>
          <h2 className="text-sqs-white mb-10">From contract review to settlement</h2>

          {/* Lifecycle relevance — only construction and completion highlighted */}
          <div className="mb-12">
            <p className="sqs-label text-[10px] text-sqs-concrete mb-4">LIFECYCLE RELEVANCE</p>
            <div className="flex flex-wrap gap-3 lg:gap-6">
              {lifecycleStages.map((ls, i) => (
                <div
                  key={ls.label}
                  className={`flex-1 min-w-[100px] border-b border-sqs-green/40 rounded-none pb-3 mb-4 ${
                    ls.relevant
                      ? 'border-sqs-green'
                      : 'border-sqs-concrete/30 opacity-40'
                  }`}
                >
                  <span className="sqs-coordinate text-[10px] block mb-1 text-sqs-concrete/60">{String(i + 1).padStart(2, '0')}</span>
                  <p className={`text-xs font-semibold ${ls.relevant ? 'text-sqs-white' : 'text-sqs-concrete/50'}`}>
                    {ls.label}
                  </p>
                  {ls.relevant && (
                    <p className="text-[11px] text-sqs-green/80 mt-1 font-medium">{ls.role}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stages — coordinate-referenced list with click-to-expand */}
          <div className="max-w-[var(--measure)] space-y-0">
            {detail.stages.map((stage, i) => (
              <div key={stage} className="border-b border-sqs-white/8 last:border-b-0">
                <button
                  onClick={() => setExpandedStage(expandedStage === i ? null : i)}
                  className="w-full flex items-start gap-4 py-5 text-left min-h-[44px] group hover:bg-sqs-white/4 transition-colors rounded-sm"
                  aria-expanded={expandedStage === i}
                >
                  <span className="sqs-coordinate text-[10px] pt-1 shrink-0 text-sqs-green">{`DR-03.${String(i + 1).padStart(2, '0')}`}</span>
                  <div className="flex-1">
                    <h3 className="text-sqs-white font-medium text-sm group-hover:text-sqs-green transition-colors">{stage}</h3>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className={`shrink-0 text-sqs-concrete/50 transition-transform ${expandedStage === i ? 'rotate-180' : ''}`}
                  >
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {expandedStage === i && (
                  <div className="pl-8 pb-5 animate-masked-reveal-up">
                    <p className="text-sqs-concrete/70 leading-relaxed text-sm">{stageDetail[i]}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" style={{ background: 'linear-gradient(90deg, var(--sqs-white) 0%, transparent 100%)' }} />

      {/* ── § 04  Context — contract/document reference visual ── */}
      <section id="context" className="section-space sqs-surface-ink">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-1 text-sqs-concrete">DR-04</p>
          <p className="sqs-label text-sqs-green mb-3">Service scope</p>
          <h2 className="text-sqs-white mb-8">Dispute resolution capabilities</h2>

          {/* Document-reference style cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[60rem]">
            {service.capabilities.map((cap, i) => (
              <div
                key={cap}
                className={`border-b border-sqs-green rounded-none pb-3 mb-4 animate-masked-reveal-up stagger-${i + 1}`}
              >
                <span className="sqs-coordinate text-[10px] block mb-2 text-sqs-concrete/60">
                  {`DR-04.${String(i + 1).padStart(2, '0')}`}
                </span>
                <p className="text-sqs-white font-medium text-sm leading-snug">{cap}</p>
              </div>
            ))}
          </div>

          {/* Scale ticks */}
          <div className="scale-ticks mt-10">
            {[12,4,6,12,4,12,6,4,12,6,4,12,6,12,4,6,12,4,12].map((h, i) => (
              <span key={i} className={`tick tick-${h >= 12 ? 'major' : h >= 6 ? 'mid' : 'minor'}`} style={{ width: '6px', background: 'var(--sqs-white)', opacity: h >= 12 ? '0.5' : h >= 6 ? '0.3' : '0.15' }} />
            ))}
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" style={{ background: 'linear-gradient(90deg, var(--sqs-white) 0%, transparent 100%)' }} />

      {/* ── § 05  Outcomes — Numbered coordinate list ── */}
      <section id="outcomes" className="section-space sqs-surface-ink-soft">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1 text-sqs-concrete">DR-05</p>
              <p className="sqs-label text-sqs-green mb-3">What you gain</p>
              <h2 className="text-sqs-white">Measured outcomes</h2>
            </div>
            <div className="col-span-4 lg:col-span-9">
              {/* Numbered coordinate list — unique to DR */}
              <div className="space-y-0 max-w-[var(--measure)]">
                {detail.outcomes.map((outcome, i) => (
                  <div
                    key={outcome}
                    className={`border-b border-sqs-white/8 last:border-b-0 py-6 animate-masked-reveal-up stagger-${i + 1}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 flex flex-col items-center gap-1 pt-1">
                        <span className="sqs-coordinate text-[10px] text-sqs-green font-bold">
                          {`05.${String(i + 1).padStart(2, '0')}`}
                        </span>
                        {/* Mini datum tick */}
                        <div className="w-3 h-px bg-sqs-green/60" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sqs-white font-semibold text-sm mb-2">{outcome}</h3>
                        <p className="text-sqs-concrete/70 leading-relaxed text-sm">{outcomeDetail[outcome]}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── § 06  Enquire CTA ─────────────────────────── */}
      <section id="enquire" className="sqs-surface-ink section-space">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="max-w-[var(--measure)]">
            <span className="sqs-coordinate mb-2 block text-sqs-concrete">DR-06</span>
            <h2 className="text-sqs-white mb-4">Facing a construction dispute?</h2>
            <p className="text-sqs-concrete leading-relaxed mb-8">
              SQS provides independent, evidence-based analysis that clarifies positions and supports fair resolution. Contact the practice to discuss your dispute.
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
