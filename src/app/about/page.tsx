import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, IMAGES } from '@/lib/site-data';
import { ValuesIndex } from '@/components/about/values-index';
import { ProgressRail } from '@/components/about/progress-rail';

/* ── About Page — Steenkamp Quantity Surveyors ────────
   Portrait editorial composition. Principles as vertical
   index with image treatments that shift beside them.
   Slow vertical measurement marker (progress rail).
   Premium motion: masked reveals, datum-line animation,
   stagger delays. Measurement artifacts throughout.
   SQS green as environmental colour.
*/

export const metadata: Metadata = {
  title: 'About — Principled oversight. Clear decisions.',
  description:
    'Steenkamp Quantity Surveyors is a registered practice in Windhoek, Namibia, built on integrity, trust and stewardship. Independent quantity surveying and calm financial oversight for construction projects.',
  openGraph: {
    title: 'About — Steenkamp Quantity Surveyors',
    description:
      'Principled oversight. Clear decisions. A registered Windhoek practice built on integrity, trust and stewardship.',
    url: 'https://steenkampqs.com/about',
    type: 'website',
  },
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.legalName,
  alternateName: SITE.shortName,
  description: SITE.description,
  foundingDate: String(SITE.founded),
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.location.city,
    addressRegion: SITE.location.region,
    addressCountry: SITE.location.country,
  },
  telephone: SITE.contact.phone,
  email: SITE.contact.email,
  url: SITE.contact.website,
};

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
      <div className="tick tick-minor" />
      <div className="tick tick-minor" />
      <div className="tick tick-mid" />
      <div className="tick tick-minor" />
      <div className="tick tick-minor" />
      <div className="tick tick-major" />
    </div>
  );
}

export default function AboutPage() {
  return (
    <article className="min-h-[100dvh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      {/* ── Slow vertical measurement marker ── */}
      <ProgressRail />

      {/* ═══════════════════════════════════════════════════
          S-01 — About  ·  Hero / Editorial Portrait
          Portrait composition: text left, image right.
          Left-aligned headings. Concise visible copy.
      ═══════════════════════════════════════════════════ */}
      <section className="section-space" aria-labelledby="about-heading">
        <div
          className="mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          style={{ maxWidth: 'var(--content-max)' }}
        >
          {/* ── Section coordinate ── */}
          <div className="flex items-center gap-3 mb-8 motion-safe:animate-masked-reveal-up stagger-1">
            <span className="sqs-coordinate">S-01 — About</span>
            <ScaleTicks />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* ── Text column ── */}
            <div className="lg:col-span-5 motion-safe:animate-masked-reveal-up stagger-2">
              <p className="sqs-label text-sqs-green mb-4">
                {SITE.positioning.eyebrow}
              </p>
              <h1
                id="about-heading"
                className="text-sqs-ink mb-5"
              >
                {SITE.positioning.headline}
              </h1>
              <p className="text-sqs-ink-soft leading-snug mb-6" style={{ maxWidth: 'var(--measure)' }}>
                {SITE.legalName} is a registered quantity surveying
                practice located in {SITE.location.city}, {SITE.location.country}.
                Founded in {SITE.founded}, the practice exists to give
                building projects the financial clarity and contractual
                structure they need to succeed.
              </p>
              <Link
                href="/contact"
                className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-3 rounded-[var(--radius-sqs-pill)] hover:bg-sqs-green-dark sqs-btn-press sqs-green-glow whitespace-nowrap inline-flex items-center min-h-[44px]"
              >
                Book a consultation
              </Link>
            </div>

            {/* ── Portrait image column ── */}
            <div className="lg:col-span-7 lg:mt-8 motion-safe:animate-masked-reveal-down stagger-3">
              <div className="relative overflow-hidden rounded-[var(--radius-sqs-content)]">
                {/* Datum line on left edge */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-sqs-green/80 z-10 motion-safe:animate-datum-travel"
                  style={{ animationDuration: 'var(--dur-slow)' }}
                />

                <Image
                  src={IMAGES.about.src}
                  alt={IMAGES.about.alt}
                  width={IMAGES.about.width}
                  height={IMAGES.about.height}
                  priority
                  className="w-full h-auto object-cover rounded-[var(--radius-sqs-content)]"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />

                {/* Scale ticks overlay — bottom-left */}
                <div className="absolute bottom-3 left-6 z-10 opacity-60">
                  <ScaleTicks />
                </div>

                {/* Coordinate label overlay — bottom-right */}
                <div className="absolute bottom-3 right-3 z-10">
                  <span className="sqs-coordinate text-sqs-white/70 bg-sqs-ink/50 px-2 py-1 rounded-sm backdrop-blur-sm">
                    {SITE.shortName} — {SITE.location.city}
                  </span>
                </div>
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
          S-02 — Principles  ·  Vertical Index
          Integrity · Trust · Stewardship as interactive
          vertical index. Image treatment shifts beside
          active value. Accordions hide secondary detail.
      ═══════════════════════════════════════════════════ */}
      <section className="section-space" aria-labelledby="principles-heading">
        <div
          className="mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          style={{ maxWidth: 'var(--content-max)' }}
        >
          {/* ── Section coordinate ── */}
          <div className="flex items-center gap-3 mb-6 motion-safe:animate-masked-reveal-up stagger-1">
            <span className="sqs-coordinate">S-02 — Principles</span>
            <ScaleTicks />
          </div>

          <h2
            id="principles-heading"
            className="text-sqs-ink mb-10 motion-safe:animate-masked-reveal-up stagger-2"
          >
            What guides the practice
          </h2>

          <ValuesIndex />
        </div>
      </section>

      {/* ── Datum measurement line ── */}
      <div
        className="measurement-line mx-auto"
        style={{ maxWidth: 'var(--content-max)' }}
      />

      {/* ═══════════════════════════════════════════════════
          S-03 — Registration  ·  Full green surface
          Registration claim on SQS green environmental
          surface. Authentic logo mark. Datum accents.
      ═══════════════════════════════════════════════════ */}
      <section
        className="sqs-surface-green section-space"
        aria-labelledby="registration-heading"
      >
        <div
          className="mx-auto px-5 md:px-8 lg:px-12 xl:px-20"
          style={{ maxWidth: 'var(--content-max)' }}
        >
          {/* ── Section coordinate ── */}
          <div className="flex items-center gap-3 mb-8">
            <span className="sqs-coordinate !text-sqs-charcoal/60">S-03 — Registration</span>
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* ── Registration text ── */}
            <div className="lg:col-span-7">
              {/* Datum line — charcoal variant on green surface */}
              <div className="relative pl-6">
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-sqs-charcoal/40 z-10 motion-safe:animate-datum-travel"
                  style={{ animationDuration: 'var(--dur-slow)' }}
                />
                <p className="sqs-label !text-sqs-charcoal/70 mb-4">
                  Registration
                </p>
                <h2
                  id="registration-heading"
                  className="text-sqs-charcoal mb-4 motion-safe:animate-masked-reveal-up stagger-1"
                >
                  Registered and accountable
                </h2>
                <p className="text-sqs-charcoal/80 leading-snug" style={{ maxWidth: 'var(--measure)' }}>
                  {SITE.registrationClaim}
                </p>
              </div>
            </div>

            {/* ── Authentic SQS logo mark ── */}
            <div className="lg:col-span-5 flex justify-center motion-safe:animate-masked-reveal-up stagger-3">
              <div className="relative">
                {/* Datum accent */}
                <div className="absolute -left-4 top-0 bottom-0 w-[3px] bg-sqs-charcoal/20" />

                {/* Authentic SVG mark from /brand/ — dark variant for green surface */}
                <img
                  src="/brand/mark-dark.svg"
                  alt={`${SITE.shortName} mark`}
                  width={120}
                  height={120}
                  className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 opacity-80"
                  loading="lazy"
                />

                {/* Scale ticks beside mark */}
                <div className="absolute -right-6 top-0 bottom-0 flex flex-col justify-end">
                  <div className="scale-ticks flex-col !h-auto" aria-hidden="true">
                    <div className="tick tick-major !bg-sqs-charcoal/40 w-auto h-[1px] !w-[8px]" />
                    <div className="tick tick-minor !bg-sqs-charcoal/20 w-auto h-[1px] !w-[4px]" />
                    <div className="tick tick-major !bg-sqs-charcoal/40 w-auto h-[1px] !w-[8px]" />
                  </div>
                </div>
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
          S-04 — Contact  ·  Closing CTA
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
          {/* ── Section coordinate ── */}
          <div className="flex items-center gap-3 mb-8">
            <span className="sqs-coordinate !text-sqs-concrete/40">S-04 — Contact</span>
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

          {/* ── Green datum accent at top ── */}
          <div className="h-[3px] bg-sqs-green/60 mb-12 motion-safe:animate-datum-travel" style={{ animationDuration: 'var(--dur-slow)' }} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* ── CTA text ── */}
            <div className="lg:col-span-7 motion-safe:animate-masked-reveal-up stagger-1">
              <h2
                id="cta-heading"
                className="text-sqs-mineral mb-4"
              >
                Need principled cost oversight?
              </h2>
              <p className="text-sqs-concrete/80 leading-snug mb-8" style={{ maxWidth: 'var(--measure)' }}>
                Whether your project is at feasibility, mid-construction or facing
                a contractual dispute, SQS provides the independent analysis that
                protects your position and clarifies your next step.
              </p>
              <Link
                href="/contact"
                className="bg-sqs-green text-sqs-ink font-semibold text-sm px-6 py-3 rounded-[var(--radius-sqs-pill)] hover:bg-sqs-green-dark sqs-btn-press sqs-green-glow whitespace-nowrap inline-flex items-center min-h-[44px]"
              >
                Book a consultation
              </Link>
            </div>

            {/* ── Authentic logo lockup ── */}
            <div className="lg:col-span-5 flex justify-center items-center motion-safe:animate-masked-reveal-up stagger-3">
              <Link
                href="/"
                aria-label={`${SITE.legalName} — Home`}
                className="block opacity-40 hover:opacity-70 transition-opacity duration-420"
              >
                {/* Authentic full logo lockup — light variant for charcoal surface */}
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

          {/* ── Bottom datum line ── */}
          <div className="measurement-line mt-12" style={{ opacity: 0.3 }} />
        </div>
      </section>
    </article>
  );
}
