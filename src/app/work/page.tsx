import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, IMAGES, SERVICES } from '@/lib/site-data';

/* ── Work Page — Steenkamp Quantity Surveyors ──────────
   Editorial image archive. Not a portfolio grid.
   Mixed-size gallery. Contextual captions.
   Categories: Project context, Materials, Process, Field notes.
   Unverified work is clearly labelled.
   House Tjirongo: "Project details awaiting client approval"
   No invented metrics, testimonials, or project values.
   SQS green as environmental colour — full-bleed sections.
   Measurement artifacts: section coordinates, datum lines.
   Premium motion: masked reveals, datum-line animation.
   Left-aligned headings. Concise visible copy.
*/

export const metadata: Metadata = {
  title: 'Work — Image archive',
  description:
    'Editorial image archive from Steenkamp Quantity Surveyors. Project context, materials, process and field notes. Published after client approval.',
  openGraph: {
    title: 'Work — Steenkamp Quantity Surveyors',
    description:
      'Editorial image archive. Project context, materials, process and field notes.',
    url: 'https://steenkampqs.com/work',
    type: 'website',
  },
};

/* ── Archive image data ────────────────────────────────
   Each entry uses a real site image with an honest caption.
   No fabricated project records. No invented metrics.
   "unverified" flag marks items not yet approved by client.
*/
type Category = 'Project context' | 'Materials' | 'Process' | 'Field notes';

interface ArchiveImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: Category;
  caption: string;
  unverified: boolean;
  /** Grid span hints — colSpan on desktop */
  colSpan: 1 | 2;
  /** Row span on desktop */
  rowSpan: 1 | 2;
  /** Priority load */
  priority?: boolean;
}

const ARCHIVE_IMAGES: ArchiveImage[] = [
  {
    id: 'W-01',
    src: IMAGES.hero.src,
    alt: 'Quantity surveyor reviewing construction drawings at a Windhoek building site',
    width: IMAGES.hero.width,
    height: IMAGES.hero.height,
    category: 'Project context',
    caption: 'Construction site, Windhoek region',
    unverified: true,
    colSpan: 2,
    rowSpan: 1,
    priority: true,
  },
  {
    id: 'W-02',
    src: IMAGES.about.src,
    alt: 'Hands measuring an architectural plan in a Windhoek studio',
    width: IMAGES.about.width,
    height: IMAGES.about.height,
    category: 'Process',
    caption: 'Cost planning workspace',
    unverified: true,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'W-03',
    src: SERVICES[0].heroImage,
    alt: 'Architectural plans, scale ruler and material samples arranged for cost planning',
    width: SERVICES[0].heroImageWidth,
    height: SERVICES[0].heroImageHeight,
    category: 'Materials',
    caption: 'Measurement instruments and plans',
    unverified: true,
    colSpan: 1,
    rowSpan: 2,
  },
  {
    id: 'W-04',
    src: SERVICES[1].heroImage,
    alt: 'Two construction professionals reviewing drawings on a Windhoek site',
    width: SERVICES[1].heroImageWidth,
    height: SERVICES[1].heroImageHeight,
    category: 'Project context',
    caption: 'Site review and coordination',
    unverified: true,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'W-05',
    src: SERVICES[3].heroImage,
    alt: 'Construction documents arranged for an independent dispute review',
    width: SERVICES[3].heroImageWidth,
    height: SERVICES[3].heroImageHeight,
    category: 'Field notes',
    caption: 'Contract documentation review',
    unverified: true,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'W-06',
    src: '/images/scraped/house-tjirongo-source.webp',
    alt: 'House Tjirongo — residential project reference',
    width: 1672,
    height: 941,
    category: 'Project context',
    caption: 'Project details awaiting client approval',
    unverified: true,
    colSpan: 2,
    rowSpan: 1,
  },
  {
    id: 'W-07',
    src: '/images/scraped/texture-charcoal-original.webp',
    alt: 'Charcoal material texture reference',
    width: 800,
    height: 800,
    category: 'Materials',
    caption: 'Material reference — charcoal',
    unverified: true,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'W-08',
    src: '/images/scraped/texture-green-original.webp',
    alt: 'Green material texture reference',
    width: 800,
    height: 800,
    category: 'Field notes',
    caption: 'Site reference — material sample',
    unverified: true,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: 'W-09',
    src: IMAGES.contactCta.src,
    alt: 'Contemporary Windhoek building entrance at dusk',
    width: IMAGES.contactCta.width,
    height: IMAGES.contactCta.height,
    category: 'Process',
    caption: 'Contemporary Windhoek building',
    unverified: true,
    colSpan: 2,
    rowSpan: 1,
  },
];

/* ── Categories for decorative-disabled filters ── */
const CATEGORIES: Category[] = [
  'Project context',
  'Materials',
  'Process',
  'Field notes',
];

/* ── Scale ticks helper ── */
function ScaleTicks() {
  return (
    <div className="scale-ticks" aria-hidden="true">
      <div className="tick tick-major" />
      <div className="tick tick-minor" />
      <div className="tick tick-minor" />
      <div className="tick tick-mid" />
      <div className="tick tick-minor" />
      <div className="tick tick-minor" />
      <div className="tick tick-major" />
    </div>
  );
}

/* ── Unverified badge ── */
function UnverifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 bg-sqs-concrete/40 text-sqs-ink-soft text-[10px] font-semibold tracking-[0.08em] uppercase px-2 py-0.5 rounded-sm">
      <span className="w-1.5 h-1.5 rounded-full bg-sqs-concrete" aria-hidden="true" />
      Unverified
    </span>
  );
}

/* ── House Tjirongo badge ── */
function AwaitingApprovalBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 bg-sqs-green/20 text-sqs-green-dark text-[10px] font-semibold tracking-[0.08em] uppercase px-2 py-0.5 rounded-sm">
      <span className="w-1.5 h-1.5 rounded-full bg-sqs-green" aria-hidden="true" />
      Awaiting client approval
    </span>
  );
}

/* ── Gallery item ── */
function GalleryItem({ item, index }: { item: ArchiveImage; index: number }) {
  const isTjirongo = item.id === 'W-06';
  const staggerClass = `stagger-${Math.min(index + 1, 5)}` as const;

  return (
    <div
      className={`
        group relative overflow-hidden rounded-[var(--radius-sqs-content)]
        bg-sqs-white
        ${item.colSpan === 2 ? 'md:col-span-2' : 'md:col-span-1'}
        ${item.rowSpan === 2 ? 'md:row-span-2' : 'md:row-span-1'}
        motion-safe:animate-masked-reveal-up motion-safe:${staggerClass}
      `}
    >
      {/* Datum line on left edge */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] bg-sqs-green/70 z-10 motion-safe:animate-datum-travel"
        style={{ animationDuration: 'var(--dur-slow)' }}
        aria-hidden="true"
      />

      {/* Image */}
      <div className="relative overflow-hidden">
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          priority={item.priority}
          className={`
            w-full h-full object-cover
            ${item.rowSpan === 2 ? 'min-h-[320px] md:min-h-[560px]' : 'min-h-[220px] md:min-h-[280px]'}
            transition-transform duration-500 ease-out
            group-hover:scale-[1.03]
          `}
          sizes={item.colSpan === 2
            ? '(max-width: 768px) 100vw, 66vw'
            : '(max-width: 768px) 100vw, 33vw'
          }
        />

        {/* Coordinate overlay — bottom-right */}
        <div className="absolute bottom-2 right-2 z-10">
          <span className="sqs-coordinate text-sqs-white/70 bg-sqs-ink/50 px-2 py-1 rounded-sm backdrop-blur-sm text-[10px]">
            {item.id}
          </span>
        </div>

        {/* Category overlay — top-left */}
        <div className="absolute top-2 left-5 z-10">
          <span className="sqs-label text-sqs-white/80 bg-sqs-ink/50 px-2 py-0.5 rounded-sm backdrop-blur-sm text-[9px]">
            {item.category}
          </span>
        </div>
      </div>

      {/* Caption area */}
      <div className="px-4 py-3 border-t border-border/50">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sqs-ink-soft text-xs leading-snug truncate">
            {item.caption}
          </p>
          {isTjirongo ? <AwaitingApprovalBadge /> : item.unverified ? <UnverifiedBadge /> : null}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════ */
export default function WorkPage() {
  return (
    <article className="min-h-[100dvh]">
      {/* ═══════════════════════════════════════════════════
          S-01 — Hero  ·  Editorial Archive Title
          Left-aligned heading. Measurement line. Concise.
      ═══════════════════════════════════════════════════ */}
      <section className="section-space" aria-labelledby="work-heading">
        <div
          className="mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          style={{ maxWidth: 'var(--content-max)' }}
        >
          {/* Section coordinate */}
          <div className="flex items-center gap-3 mb-8 motion-safe:animate-masked-reveal-up stagger-1">
            <span className="sqs-coordinate">S-01 — Archive</span>
            <ScaleTicks />
          </div>

          {/* Measurement line */}
          <div className="measurement-line mb-8" />

          {/* Eyebrow */}
          <p className="sqs-label text-sqs-green mb-4 motion-safe:animate-masked-reveal-up stagger-1">
            Image archive
          </p>

          {/* Main headline */}
          <h1
            id="work-heading"
            className="text-sqs-ink mb-5 motion-safe:animate-masked-reveal-up stagger-2"
          >
            Work
          </h1>

          {/* Lead paragraph */}
          <p
            className="text-sqs-ink-soft leading-snug mb-6 motion-safe:animate-masked-reveal-up stagger-3"
            style={{ maxWidth: 'var(--measure)' }}
          >
            An editorial archive of project context, materials, process
            and field notes. No verified case studies are published yet —
            each image is labelled with its source and verification status.
          </p>

          {/* Honest note */}
          <div className="datum-line pl-6 motion-safe:animate-masked-reveal-up stagger-4">
            <p className="text-sqs-concrete text-xs leading-relaxed" style={{ maxWidth: 'var(--measure)' }}>
              Project details will only appear here after explicit client
              approval. This practice protects confidentiality and ensures
              every published reference is accurate, authorised and current.
            </p>
          </div>
        </div>
      </section>

      {/* ── Datum measurement line ── */}
      <div
        className="measurement-line mx-auto"
        style={{ maxWidth: 'var(--content-max)' }}
      />

      {/* ═══════════════════════════════════════════════════
          S-02 — Filters  ·  Decorative-disabled
          Category filters present but visually disabled.
          No real items to filter — honest UI.
      ═══════════════════════════════════════════════════ */}
      <section className="py-10 md:py-14" aria-labelledby="filter-heading">
        <div
          className="mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          style={{ maxWidth: 'var(--content-max)' }}
        >
          {/* Section coordinate */}
          <div className="flex items-center gap-3 mb-6">
            <span className="sqs-coordinate">S-02 — Filter</span>
            <ScaleTicks />
          </div>

          <h2 id="filter-heading" className="sr-only">Filter archive</h2>

          <div className="flex items-center gap-3 flex-wrap">
            {/* "All" filter — active state shown but disabled */}
            <span
              className="bg-sqs-green text-sqs-ink font-semibold text-xs px-4 py-2 rounded-[var(--radius-sqs-pill)] cursor-not-allowed opacity-60 select-none"
              aria-disabled="true"
              title="Filters will activate when verified projects are published"
            >
              All
            </span>

            {/* Category filters — decorative-disabled */}
            {CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="bg-sqs-concrete/30 text-sqs-ink-soft/50 font-semibold text-xs px-4 py-2 rounded-[var(--radius-sqs-pill)] cursor-not-allowed opacity-50 select-none border border-border/30"
                aria-disabled="true"
                title="Filters will activate when verified projects are published"
              >
                {cat}
              </span>
            ))}

            {/* Note */}
            <span className="sqs-coordinate text-sqs-concrete ml-2 hidden sm:inline">
              Filters active upon publication
            </span>
          </div>
        </div>
      </section>

      {/* ── Datum measurement line ── */}
      <div
        className="measurement-line mx-auto"
        style={{ maxWidth: 'var(--content-max)' }}
      />

      {/* ═══════════════════════════════════════════════════
          S-03 — Gallery  ·  Mixed-size Editorial Grid
          Asymmetric grid. Varied spans. Contextual captions.
          Every image honestly labelled. No equal cards.
      ═══════════════════════════════════════════════════ */}
      <section className="section-space" aria-labelledby="gallery-heading">
        <div
          className="mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          style={{ maxWidth: 'var(--content-max)' }}
        >
          {/* Section coordinate */}
          <div className="flex items-center gap-3 mb-6 motion-safe:animate-masked-reveal-up stagger-1">
            <span className="sqs-coordinate">S-03 — Gallery</span>
            <ScaleTicks />
          </div>

          <h2
            id="gallery-heading"
            className="text-sqs-ink mb-8 motion-safe:animate-masked-reveal-up stagger-2"
          >
            Archive entries
          </h2>

          {/* Mixed-size gallery grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 auto-rows-auto">
            {ARCHIVE_IMAGES.map((item, i) => (
              <GalleryItem key={item.id} item={item} index={i} />
            ))}
          </div>

          {/* Gallery count note */}
          <div className="mt-8 flex items-center gap-3">
            <div className="measurement-line flex-1" />
            <span className="sqs-coordinate whitespace-nowrap">
              {ARCHIVE_IMAGES.length} entries — all unverified
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          S-04 — Archive Statement  ·  Full-bleed green surface
          SQS green as environmental colour. Measurement artifacts.
          Honest statement about the archive's nature.
      ═══════════════════════════════════════════════════ */}
      <section
        className="sqs-surface-green section-space"
        aria-labelledby="archive-statement-heading"
      >
        <div
          className="mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          style={{ maxWidth: 'var(--content-max)' }}
        >
          {/* Section coordinate */}
          <div className="flex items-center gap-3 mb-8">
            <span className="sqs-coordinate !text-sqs-charcoal/60">S-04 — Statement</span>
            <div className="scale-ticks" aria-hidden="true">
              <div className="tick tick-major !bg-sqs-charcoal/40" />
              <div className="tick tick-minor !bg-sqs-charcoal/20" />
              <div className="tick tick-minor !bg-sqs-charcoal/20" />
              <div className="tick tick-mid !bg-sqs-charcoal/30" />
              <div className="tick tick-minor !bg-sqs-charcoal/20" />
              <div className="tick tick-minor !bg-sqs-charcoal/20" />
              <div className="tick tick-major !bg-sqs-charcoal/40" />
            </div>
          </div>

          {/* Green datum line at top */}
          <div
            className="h-[3px] bg-sqs-charcoal/30 mb-12 motion-safe:animate-datum-travel"
            style={{ animationDuration: 'var(--dur-slow)' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* ── Statement text ── */}
            <div className="lg:col-span-7">
              <div className="relative pl-6">
                {/* Datum line — charcoal variant on green surface */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-sqs-charcoal/40 z-10 motion-safe:animate-datum-travel"
                  style={{ animationDuration: 'var(--dur-slow)' }}
                />

                <p className="sqs-label !text-sqs-charcoal/70 mb-4">
                  Verification
                </p>
                <h2
                  id="archive-statement-heading"
                  className="text-sqs-charcoal mb-4 motion-safe:animate-masked-reveal-up stagger-1"
                >
                  Honest by design
                </h2>
                <p className="text-sqs-charcoal/80 leading-snug mb-6" style={{ maxWidth: 'var(--measure)' }}>
                  Every image in this archive is labelled with its
                  verification status. No stock photograph is presented
                  as a completed project. No metrics, values or outcomes
                  are published without client consent.
                </p>
                <p className="text-sqs-charcoal/60 text-sm leading-snug" style={{ maxWidth: 'var(--measure)' }}>
                  {SITE.legalName} has delivered work across quantity
                  surveying, project management, contractor assistance
                  and dispute resolution. Those project records will
                  appear here once each client has confirmed their
                  written approval.
                </p>
              </div>
            </div>

            {/* ── Category legend ── */}
            <div className="lg:col-span-5 motion-safe:animate-masked-reveal-up stagger-3">
              <div className="bg-sqs-charcoal/10 rounded-[var(--radius-sqs-content)] p-6">
                <p className="sqs-label !text-sqs-charcoal/70 mb-4">
                  Archive categories
                </p>
                <ul className="space-y-3">
                  {CATEGORIES.map((cat) => (
                    <li key={cat} className="flex items-center gap-3">
                      <div className="w-[3px] h-4 bg-sqs-charcoal/40 rounded-full" aria-hidden="true" />
                      <span className="text-sqs-charcoal/80 text-sm font-medium">
                        {cat}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="measurement-line mt-4 mb-4 !bg-sqs-charcoal/20" />
                <p className="text-sqs-charcoal/50 text-xs leading-snug">
                  Categories describe the editorial context of each image,
                  not project records. Verified project entries will
                  include scope, sector and outcome data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Datum measurement line ── */}
      <div
        className="measurement-line mx-auto"
        style={{ maxWidth: 'var(--content-max)' }}
      />

      {/* ═══════════════════════════════════════════════════
          S-05 — House Tjirongo  ·  Feature Panel
          The only named project reference. Clearly labelled
          "Project details awaiting client approval".
          No invented metrics or project values.
      ═══════════════════════════════════════════════════ */}
      <section className="section-space" aria-labelledby="tjirongo-heading">
        <div
          className="mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          style={{ maxWidth: 'var(--content-max)' }}
        >
          {/* Section coordinate */}
          <div className="flex items-center gap-3 mb-6 motion-safe:animate-masked-reveal-up stagger-1">
            <span className="sqs-coordinate">S-05 — Project</span>
            <ScaleTicks />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* ── Image ── */}
            <div className="lg:col-span-7 motion-safe:animate-masked-reveal-up stagger-2">
              <div className="relative overflow-hidden rounded-[var(--radius-sqs-content)]">
                {/* Datum line on left edge */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-sqs-green/80 z-10 motion-safe:animate-datum-travel"
                  style={{ animationDuration: 'var(--dur-slow)' }}
                />

                <Image
                  src="/images/scraped/house-tjirongo-source.webp"
                  alt="House Tjirongo — residential project reference"
                  width={1672}
                  height={941}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />

                {/* Coordinate overlay — bottom-right */}
                <div className="absolute bottom-3 right-3 z-10">
                  <span className="sqs-coordinate text-sqs-white/70 bg-sqs-ink/50 px-2 py-1 rounded-sm backdrop-blur-sm">
                    W-06 — House Tjirongo
                  </span>
                </div>

                {/* Scale ticks overlay — bottom-left */}
                <div className="absolute bottom-3 left-6 z-10 opacity-60">
                  <ScaleTicks />
                </div>

                {/* Awaiting approval overlay — top-right */}
                <div className="absolute top-3 right-3 z-10">
                  <AwaitingApprovalBadge />
                </div>
              </div>
            </div>

            {/* ── Project text ── */}
            <div className="lg:col-span-5 motion-safe:animate-masked-reveal-up stagger-3">
              <div className="relative pl-6">
                {/* Datum line */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-sqs-green/80 z-10" />

                <p className="sqs-label text-sqs-green mb-3">
                  Project reference
                </p>
                <h2
                  id="tjirongo-heading"
                  className="text-sqs-ink mb-4"
                >
                  House Tjirongo
                </h2>

                <AwaitingApprovalBadge />

                <p className="text-sqs-ink-soft leading-snug mt-4 mb-6" style={{ maxWidth: 'var(--measure)' }}>
                  House Tjirongo is the only named project reference
                  currently in the archive. No project scope, sector,
                  value or outcome data is published here — those details
                  require explicit client approval before they can be
                  shared publicly.
                </p>

                <div className="measurement-line mb-4" />

                <p className="text-sqs-concrete text-xs leading-relaxed">
                  When project details are approved, this section will
                  include verified scope, service type, project stage
                  and outcome information. No data will be fabricated.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Datum measurement line ── */}
      <div
        className="measurement-line mx-auto"
        style={{ maxWidth: 'var(--content-max)' }}
      />

      {/* ═══════════════════════════════════════════════════
          S-06 — Contact  ·  Closing CTA
          Charcoal surface. Left-aligned heading.
          Concise copy. Green accent CTA.
      ═══════════════════════════════════════════════════ */}
      <section
        className="sqs-surface-charcoal section-space"
        aria-labelledby="cta-heading"
      >
        <div
          className="mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          style={{ maxWidth: 'var(--content-max)' }}
        >
          {/* Section coordinate */}
          <div className="flex items-center gap-3 mb-8">
            <span className="sqs-coordinate !text-sqs-concrete/40">S-06 — Contact</span>
            <div className="scale-ticks" aria-hidden="true">
              <div className="tick tick-major !bg-sqs-concrete/30" />
              <div className="tick tick-minor !bg-sqs-concrete/15" />
              <div className="tick tick-minor !bg-sqs-concrete/15" />
              <div className="tick tick-mid !bg-sqs-concrete/20" />
              <div className="tick tick-minor !bg-sqs-concrete/15" />
              <div className="tick tick-minor !bg-sqs-concrete/15" />
              <div className="tick tick-major !bg-sqs-concrete/30" />
            </div>
          </div>

          {/* Green datum accent at top */}
          <div
            className="h-[3px] bg-sqs-green/60 mb-12 motion-safe:animate-datum-travel"
            style={{ animationDuration: 'var(--dur-slow)' }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* ── CTA text ── */}
            <div className="lg:col-span-7 motion-safe:animate-masked-reveal-up stagger-1">
              <h2
                id="cta-heading"
                className="text-sqs-mineral mb-4"
              >
                Discuss your project
              </h2>
              <p className="text-sqs-concrete/80 leading-snug mb-8" style={{ maxWidth: 'var(--measure)' }}>
                Whether your project is at feasibility, mid-construction
                or facing a contractual dispute, SQS provides the
                independent analysis that protects your position and
                clarifies your next step.
              </p>
              <Link
                href="/contact"
                className="bg-sqs-green text-sqs-ink font-semibold text-sm px-6 py-3 rounded-[var(--radius-sqs-pill)] hover:bg-sqs-green-dark sqs-btn-press sqs-green-glow whitespace-nowrap inline-flex items-center min-h-[44px]"
              >
                Book a consultation
              </Link>
            </div>

            {/* ── Logo lockup ── */}
            <div className="lg:col-span-5 flex justify-center items-center motion-safe:animate-masked-reveal-up stagger-3">
              <Link
                href="/"
                aria-label={`${SITE.legalName} — Home`}
                className="block opacity-40 hover:opacity-70 transition-opacity"
                style={{ transitionDuration: 'var(--dur-standard)' }}
              >
                <img
                  src="/brand/logo-lockup-light.svg"
                  alt={SITE.legalName}
                  width={200}
                  height={58}
                  className="w-[160px] md:w-[180px] lg:w-[200px] h-auto"
                  loading="lazy"
                />
              </Link>
            </div>
          </div>

          {/* Bottom datum line */}
          <div className="measurement-line mt-12" style={{ opacity: 0.3 }} />
        </div>
      </section>
    </article>
  );
}
