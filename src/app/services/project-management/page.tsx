'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/lib/site-data';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/components/ui/tabs';

const service = SERVICES[1];
const detail = service.detail;

/* ── Chapter sections ──────────────────────────────────── */
const chapters = [
  { id: 'overview', label: 'Overview', coord: '02:00' },
  { id: 'challenge', label: 'Challenge', coord: '02:01' },
  { id: 'method', label: 'Method', coord: '02:02' },
  { id: 'programme', label: 'Programme', coord: '02:03' },
  { id: 'scope', label: 'Scope', coord: '02:04' },
  { id: 'results', label: 'Results', coord: '02:05' },
  { id: 'enquire', label: 'Enquire', coord: '02:06' },
];

/* ── Stage descriptions ────────────────────────────────── */
const stageDetail: Record<number, string> = {
  0: 'Every project needs a clear definition of scope, objectives, budget parameters and timeline before work begins. SQS assists clients in establishing the project framework: what will be built, under what contractual conditions, with what financial constraints and to what completion criteria. This scoping phase creates the reference against which all subsequent progress is measured.',
  1: 'Selecting the right contractors and coordinating their work within the project programme requires both procurement expertise and contractual knowledge. SQS supports the tender process, evaluates contractor submissions against defined criteria and coordinates the contracting parties so that their work sequences align with the overall schedule.',
  2: 'Once construction is underway, SQS monitors progress against the agreed milestones and programme. Regular site assessments, progress meetings and documented reporting ensure that deviations are identified early and corrective actions are proposed before delays compound.',
  3: 'Contract administration is the ongoing discipline of ensuring that all parties comply with their contractual obligations. SQS manages contractual correspondence, tracks compliance with conditions, administers variation procedures and maintains the contractual record that supports both day-to-day decisions and any future dispute analysis.',
  4: 'Project completion requires a structured handover that confirms scope delivery, resolves outstanding contractual matters and transfers responsibility to the client. SQS manages the completion process to ensure that all contractual obligations have been met and outstanding items are documented.',
};

/* ── Outcome descriptions ──────────────────────────────── */
const outcomeDetail: Record<string, string> = {
  'Clear project milestones and timelines': 'A defined programme with agreed milestones gives every stakeholder a shared understanding of when work should be complete. Milestones are contractual commitments that form the basis for progress assessment, payment scheduling and accountability.',
  'Accountability across all parties': 'When contractual obligations are tracked and enforced through consistent administration, each party understands its responsibilities and the consequences of non-compliance. Accountability is the mechanism that ensures the project proceeds as agreed.',
  'Early identification of risks': 'Progress monitoring against a defined programme allows risks to be identified before they become problems. SQS provides regular reporting that highlights deviations from plan, enabling stakeholders to make informed decisions about corrective action.',
  'Coordinated stakeholder communication': 'Multiple parties working on a construction project need consistent, accurate information. SQS provides structured communication that keeps all stakeholders informed of progress, scope changes, cost trends and contractual matters.',
  'Structured project completion': 'A project that closes without a proper handover process leaves outstanding scope items, unresolved contractual matters and unclear financial positions. SQS manages the completion process to ensure all deliverables are confirmed and obligations settled.',
};

/* ── Project lifecycle relevance ──────────────────────── */
const lifecycleStages = [
  { label: 'Feasibility', relevant: true, role: 'Primary', note: 'Project scoping and initial schedule' },
  { label: 'Measurement', relevant: false, role: '', note: '' },
  { label: 'Tender', relevant: true, role: 'Primary', note: 'Contractor selection and coordination' },
  { label: 'Construction', relevant: true, role: 'Primary', note: 'Monitoring, administration and compliance' },
  { label: 'Completion', relevant: true, role: 'Primary', note: 'Structured handover and close-out' },
];

/* ── JSON-LD ──────────────────────────────────────────── */
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://steenkampqs.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://steenkampqs.com/services' },
    { '@type': 'ListItem', position: 3, name: 'Project Management', item: 'https://steenkampqs.com/services/project-management' },
  ],
};

export default function ProjectManagementPage() {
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
          <li><Link href="/" className="hover:text-sqs-mineral transition-colors">Home</Link></li>
          <li aria-hidden="true" className="text-sqs-concrete/50">/</li>
          <li><Link href="/services" className="hover:text-sqs-mineral transition-colors">Services</Link></li>
          <li aria-hidden="true" className="text-sqs-concrete/50">/</li>
          <li className="text-sqs-white font-semibold">{service.name}</li>
        </ol>
      </nav>

      {/* ── Sticky Chapter Navigation —
            Charcoal surface, tab-style horizontal strip */}
      <div className="sticky top-0 z-30 sqs-surface-charcoal border-b border-sqs-white/8 shadow-md">
        <nav aria-label="Chapter navigation" className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <ul className="flex items-center gap-1 overflow-x-auto py-3" role="tablist">
            {chapters.map((ch) => (
              <li key={ch.id} role="tab" aria-selected={activeChapter === ch.id}>
                <button
                  onClick={() => scrollTo(ch.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-all min-h-[44px] ${
                    activeChapter === ch.id
                      ? 'bg-sqs-green text-sqs-charcoal'
                      : 'text-sqs-mineral/60 hover:text-sqs-mineral hover:bg-sqs-white/8'
                  }`}
                  aria-current={activeChapter === ch.id ? 'true' : undefined}
                >
                  <span className="sqs-coordinate text-[10px] hidden sm:inline text-sqs-concrete/60">{ch.coord}</span>
                  {ch.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ── § 00  HERO — Charcoal surface, image-left / text-right (inverted) ── */}
      <section id="overview" className="sqs-surface-charcoal section-space">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Image — left 5 cols */}
            <div className="col-span-4 lg:col-span-5 order-2 lg:order-1 animate-slide-from-left">
              <div className="datum-line--white rounded-none">
                <Image
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  width={service.heroImageWidth}
                  height={service.heroImageHeight}
                  loading="lazy"
                  className="w-full h-auto rounded-[var(--radius-sqs-content)] object-cover shadow-lg"
                />
              </div>
              {/* Scale ticks */}
              <div className="scale-ticks mt-4 pl-5 lg:pl-6">
                {[12,6,4,12,6,12,4,6,12,4,6,12,6,4,12,6,12,4].map((h, i) => (
                  <span key={i} className={`tick tick-${h >= 12 ? 'major' : h >= 6 ? 'mid' : 'minor'}`} style={{ width: '8px', background: 'var(--sqs-white)', opacity: h >= 12 ? '0.5' : h >= 6 ? '0.3' : '0.15' }} />
                ))}
              </div>
            </div>
            {/* Text — right 6 cols */}
            <div className="col-span-4 lg:col-span-6 lg:col-start-7 order-1 lg:order-2 animate-masked-reveal-up">
              <span className="sqs-label text-sqs-green mb-3 block">Execution</span>
              <h1 className="text-sqs-white mb-4">{detail.h1}</h1>
              <p className="text-sqs-concrete leading-relaxed mb-6 max-w-[var(--measure)]">{detail.lead}</p>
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

      {/* ── § 01  Challenge ─────────────────────────────── */}
      <section id="challenge" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1">02:01</p>
              <p className="sqs-label text-sqs-green">The challenge</p>
            </div>
            <div className="col-span-4 lg:col-span-9 datum-line rounded-none">
              <h2 className="text-sqs-ink mb-4">Without coordination, delays compound</h2>
              <p className="text-sqs-ink-soft leading-relaxed max-w-[var(--measure)]">
                Complex projects involve multiple contractors, shifting scopes and time pressures. Without coordinated oversight, delays compound and costs escalate unpredictably.
              </p>
              {/* Tabs for progressive disclosure — unique to PM */}
              <Tabs defaultValue="impact" className="mt-6 max-w-[var(--measure)]">
                <TabsList className="bg-sqs-concrete/20 h-auto p-1">
                  <TabsTrigger value="impact" className="text-xs min-h-[44px]">Impact</TabsTrigger>
                  <TabsTrigger value="root-cause" className="text-xs min-h-[44px]">Root cause</TabsTrigger>
                </TabsList>
                <TabsContent value="impact" className="text-sqs-ink-soft/80 leading-relaxed text-sm pt-4">
                  {detail.problem}
                </TabsContent>
                <TabsContent value="root-cause" className="text-sqs-ink-soft/80 leading-relaxed text-sm pt-4">
                  Construction projects involve multiple parties working under contractual obligations. When coordination is absent, each party operates in isolation—a contractor delays without informing others, scope changes are approved without updating the schedule, regulatory submissions are missed. The result is a cascade of compounding delays that could have been addressed with coordinated oversight.
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── § 02  Method ─────────────────────────────────── */}
      <section id="method" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="grid grid-cols-4 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="col-span-4 lg:col-span-3">
              <p className="sqs-coordinate mb-1">02:02</p>
              <p className="sqs-label text-sqs-green">Our method</p>
            </div>
            <div className="col-span-4 lg:col-span-9 datum-line rounded-none">
              <h2 className="text-sqs-ink mb-4">Aligning scope, schedule, cost and accountability</h2>
              <p className="text-sqs-ink-soft leading-relaxed max-w-[var(--measure)]">
                SQS provides structured project management that aligns scope, schedule, cost and accountability through coordinated oversight.
              </p>
              <Tabs defaultValue="alignment" className="mt-6 max-w-[var(--measure)]">
                <TabsList className="bg-sqs-concrete/20 h-auto p-1">
                  <TabsTrigger value="alignment" className="text-xs min-h-[44px]">Alignment</TabsTrigger>
                  <TabsTrigger value="full-role" className="text-xs min-h-[44px]">Full scope</TabsTrigger>
                </TabsList>
                <TabsContent value="alignment" className="text-sqs-ink-soft/80 leading-relaxed text-sm pt-4">
                  {detail.role}
                </TabsContent>
                <TabsContent value="full-role" className="text-sqs-ink-soft/80 leading-relaxed text-sm pt-4">
                  SQS approaches project management as a discipline of alignment. Scope defines what the project will deliver. Schedule determines when each component must be complete. Cost tracks the financial commitment against progress. Accountability ensures that every party understands its obligations and is held to them through contractual administration.
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── § 03  Programme — Project-stage relevance ── */}
      <section id="programme" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-1">02:03</p>
          <p className="sqs-label text-sqs-green mb-3">Programme stages</p>
          <h2 className="text-sqs-ink mb-10">From scoping to handover</h2>

          {/* Milestone bar — horizontal milestone markers */}
          <div className="mb-12">
            <p className="sqs-label-ink text-xs mb-4">Project lifecycle relevance</p>
            <div className="relative flex items-end gap-0 h-16">
              {lifecycleStages.map((ls, i) => (
                <div
                  key={ls.label}
                  className={`flex-1 text-center ${ls.relevant ? '' : 'opacity-30'}`}
                >
                  {/* Milestone marker */}
                  <div className={`mx-auto w-3 h-3 rounded-full mb-2 ${ls.relevant ? 'bg-sqs-green' : 'bg-sqs-concrete'}`} />
                  <div className={`h-px w-full ${ls.relevant ? 'bg-sqs-green/60' : 'bg-sqs-concrete/30'}`} />
                  <p className={`text-xs font-semibold mt-3 ${ls.relevant ? 'text-sqs-ink' : 'text-sqs-ink/40'}`}>
                    {ls.label}
                  </p>
                  {ls.relevant && (
                    <span className="sqs-label text-[10px] mt-1 block">{ls.role}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Process stages — tabs instead of accordion (unique for PM) */}
          <Tabs defaultValue="stage-0" className="max-w-[var(--measure)]">
            <TabsList className="bg-sqs-concrete/20 h-auto p-1 flex-wrap gap-1">
              {detail.stages.map((stage, i) => (
                <TabsTrigger key={stage} value={`stage-${i}`} className="text-xs min-h-[44px]">
                  {String(i + 1).padStart(2, '0')}
                </TabsTrigger>
              ))}
            </TabsList>
            {detail.stages.map((stage, i) => (
              <TabsContent key={stage} value={`stage-${i}`} className="pt-4">
                <h3 className="text-sqs-ink font-semibold mb-2">{stage}</h3>
                <p className="text-sqs-ink-soft/80 leading-relaxed text-sm">{stageDetail[i]}</p>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" />

      {/* ── § 04  Scope — Visual context ── */}
      <section id="scope" className="section-space sqs-surface-charcoal">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-1 text-sqs-concrete">02:04</p>
          <p className="sqs-label text-sqs-green mb-3">Service scope</p>
          <h2 className="text-sqs-white mb-8">What project management covers</h2>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
            {service.capabilities.map((cap, i) => (
              <div
                key={cap}
                className={`datum-line--white rounded-none pb-3 mb-4 animate-masked-reveal-up stagger-${i + 1}`}
              >
                <span className="sqs-coordinate text-[10px] block mb-2 text-sqs-concrete">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-sqs-white font-medium text-sm leading-snug">{cap}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="measurement-line max-w-[90rem] mx-auto" style={{ background: 'linear-gradient(90deg, var(--sqs-white) 0%, transparent 100%)' }} />

      {/* ── § 05  Results — Horizontal tab strip ── */}
      <section id="results" className="section-space sqs-surface-mineral">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <p className="sqs-coordinate mb-1">02:05</p>
          <p className="sqs-label text-sqs-green mb-3">Results</p>
          <h2 className="text-sqs-ink mb-6">Outcomes</h2>

          {/* Horizontal tab strip — unique to PM */}
          <Tabs defaultValue={detail.outcomes[0]} className="max-w-full">
            <TabsList className="bg-sqs-green/10 h-auto p-1 flex-wrap gap-1 w-full">
              {detail.outcomes.map((outcome) => (
                <TabsTrigger
                  key={outcome}
                  value={outcome}
                  className="text-xs min-h-[44px] px-3 data-[state=active]:bg-sqs-green data-[state=active]:text-sqs-charcoal"
                >
                  {outcome}
                </TabsTrigger>
              ))}
            </TabsList>
            {detail.outcomes.map((outcome) => (
              <TabsContent key={outcome} value={outcome} className="pt-6">
                <div className="datum-line rounded-none max-w-[var(--measure)]">
                  <h3 className="text-sqs-ink font-semibold mb-2">{outcome}</h3>
                  <p className="text-sqs-ink-soft/80 leading-relaxed text-sm">{outcomeDetail[outcome]}</p>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* ── § 06  Enquire CTA ─────────────────────────── */}
      <section id="enquire" className="sqs-surface-charcoal section-space">
        <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20">
          <div className="max-w-[var(--measure)]">
            <h2 className="text-sqs-white mb-4">Need coordinated oversight for your project?</h2>
            <p className="text-sqs-concrete leading-relaxed mb-8">
              Whether full management from inception to completion or structured support during a specific phase, SQS keeps scope, schedule and cost aligned.
            </p>
            <Link
              href="/contact"
              className="sqs-btn-press sqs-green-glow inline-flex items-center bg-sqs-green text-sqs-charcoal font-semibold text-sm px-6 py-3 rounded-[var(--radius-sqs-pill)] hover:bg-sqs-green-dark transition-colors whitespace-nowrap min-h-[44px]"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
