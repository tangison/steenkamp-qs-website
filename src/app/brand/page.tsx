import type { Metadata } from 'next';
import { SITE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Brand',
  description: `${SITE.shortName} brand identity exhibition: logo, colour system, typography, iconography, imagery and motion principles.`,
};

/* ───────────────────────────────────────────────────────────────
   Brand data — sourced from BRAND.md and globals.css tokens
   ─────────────────────────────────────────────────────────────── */

const PALETTE = [
  { name: 'SQS Green',    hex: '#86C832', css: '--sqs-green',    role: 'Environmental colour. Single-precision accent — CTA, active state, fine line annotation, one focal detail per composition.', textOn: '#10130F', surface: 'sqs-surface-green' },
  { name: 'SQS Charcoal',  hex: '#10130F', css: '--sqs-charcoal',  role: 'Primary dark surface and text. Hero overlays, dark panels, headers.', textOn: '#F5F7F2', surface: 'sqs-surface-charcoal' },
  { name: 'SQS Ink',       hex: '#171A17', css: '--sqs-ink',       role: 'Deep text on light surfaces. Long-form body copy, headline text.', textOn: '#F5F7F2', surface: 'sqs-surface-ink' },
  { name: 'SQS Ink Soft',  hex: '#1B1E1A', css: '--sqs-ink-soft',  role: 'Layered dark surfaces. Hover states, card backgrounds, secondary panels.', textOn: '#F5F7F2', surface: '' },
  { name: 'SQS Mineral',   hex: '#F5F7F2', css: '--sqs-mineral',   role: 'Primary light surface. Page background, form fields, resting canvas.', textOn: '#10130F', surface: 'sqs-surface-mineral' },
  { name: 'SQS Concrete',  hex: '#D8DDD3', css: '--sqs-concrete',  role: 'Supporting neutral. Borders, inactive states, muted secondary text.', textOn: '#10130F', surface: '' },
  { name: 'SQS Sand',      hex: '#C7B59A', css: '--sqs-sand',      role: 'Warm accent. Dividers on light sections, secondary surface borders.', textOn: '#10130F', surface: '' },
  { name: 'White',         hex: '#FFFFFF', css: '--sqs-white',     role: 'High-contrast text on dark surfaces. Maximum clarity pairing.', textOn: '#10130F', surface: '' },
];

const TYPE_SCALE = [
  { step: '--step-5', label: 'Display XL',   range: '4.5 → 10rem',   weight: 700, tracking: '-0.02em', case: 'Sentence' },
  { step: '--step-4', label: 'Display',      range: '3.5 → 8rem',    weight: 700, tracking: '-0.02em', case: 'Sentence' },
  { step: '--step-3', label: 'H1',           range: '2.5 → 5rem',    weight: 700, tracking: '-0.02em', case: 'Sentence' },
  { step: '--step-2', label: 'H2',           range: '1.75 → 2.75rem', weight: 700, tracking: '-0.02em', case: 'Sentence' },
  { step: '--step-1', label: 'H3',           range: '1.25 → 1.75rem', weight: 700, tracking: '-0.02em', case: 'Sentence' },
  { step: '--step-0', label: 'Body',         range: '0.94 → 1.13rem', weight: 400, tracking: 'Normal',  case: 'Sentence' },
  { step: '--step--1', label: 'Label',        range: '0.75 → 0.88rem', weight: 600, tracking: '0.08em',  case: 'UPPERCASE' },
  { step: '--step--2', label: 'Coordinate',   range: '0.63 → 0.75rem', weight: 500, tracking: '0.12em',  case: 'UPPERCASE' },
] as const;

const SERVICE_ICONS = [
  { name: 'Quantity Surveying',   path: '/icons/quantity-surveying.svg',   service: 'Quantity Surveying' },
  { name: 'Project Management',   path: '/icons/project-management.svg',   service: 'Project Management' },
  { name: 'Contractor Assistance', path: '/icons/contractor-assistance.svg', service: 'Contractor Assistance' },
  { name: 'Dispute Resolution',   path: '/icons/dispute-resolution.svg',   service: 'Dispute Resolution' },
] as const;

const MOTION_TOKENS = [
  { token: '--dur-quick',     value: '140ms',  use: 'Micro-interactions: focus rings, link colour, icon toggles' },
  { token: '--dur-standard',  value: '420ms',  use: 'Standard reveals: section entry, dropdown, form feedback' },
  { token: '--dur-slow',      value: '700ms',  use: 'Emphasis transitions: hero reveals, page-level composition shifts' },
  { token: '--dur-cinematic', value: '900ms',  use: 'Major narrative moments: full-mask reveals, overlay entrances' },
  { token: '--ease-premium',  value: 'cubic-bezier(0.4, 0, 0.2, 1)',  use: 'Primary easing. Premium personality — measured, never abrupt.' },
  { token: '--ease-measured', value: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'Secondary enter easing. Natural deceleration, like a measured stop.' },
  { token: '--ease-out-expo', value: 'cubic-bezier(0.16, 1, 0.3, 1)',  use: 'Pronounced settle. Elements that need a visible arrival moment.' },
] as const;

const LAYOUT_TOKENS = [
  { token: '--content-max',    value: '90rem (1440px)',              use: 'Maximum content width' },
  { token: '--measure',        value: '43rem (~688px)',              use: 'Main text measure (max 68 characters)' },
  { token: '--gutter',         value: 'clamp(1.25rem, 4vw, 5rem)',  use: 'Horizontal page padding' },
  { token: '--section-space',  value: 'clamp(5rem, 12vw, 14rem)',   use: 'Vertical spacing between major sections' },
  { token: '--rule-light',     value: 'rgb(17 19 16 / 14%)',        use: '1px border on light surfaces' },
  { token: '--rule-dark',      value: 'rgb(255 255 255 / 16%)',     use: '1px border on dark surfaces' },
  { token: '--rule-green',     value: 'rgb(134 200 50 / 60%)',      use: 'Datum line on light surfaces' },
] as const;

/* ───────────────────────────────────────────────────────────────
   Section coordinate helper
   ─────────────────────────────────────────────────────────────── */

function SectionCoordinate({ id }: { id: string }) {
  return (
    <span className="sqs-coordinate" aria-hidden="true">
      §{id}
    </span>
  );
}

function SectionDivider() {
  return <div className="measurement-line" aria-hidden="true" />;
}

/* ───────────────────────────────────────────────────────────────
   Page component
   ─────────────────────────────────────────────────────────────── */

export default function BrandPage() {
  return (
    <article className="min-h-[100dvh] flex flex-col">
      <div className="flex-1 w-full max-w-[var(--content-max)] mx-auto px-[var(--gutter)]">

        {/* ── OPENING SEQUENCE ────────────────────────────────── */}
        <div className="section-space animate-masked-reveal-up">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-12 mt-2">
            <SectionCoordinate id="00" />
            <p className="sqs-label">Brand identity exhibition</p>
          </div>

          <h1 className="text-left mb-6">
            Visual identity
          </h1>

          <p className="text-sqs-ink-soft max-w-[var(--measure)] mb-4 text-[var(--step-0)] leading-relaxed">
            The visual identity system for {SITE.legalName}. Every element
            shown here is derived from the authentic SQS identity: the
            interlocking geometric mark, the Namibian construction colour
            palette, and the measured geometry that reflects quantity
            surveying practice.
          </p>

          <p className="sqs-coordinate max-w-[var(--measure)]">
            Internal reference &middot; Not for external distribution
          </p>
        </div>

        {/* ── §01  LOGO ───────────────────────────────────────── */}
        <div className="section-space animate-masked-reveal-up stagger-1">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-8">
            <SectionCoordinate id="01" />
            <p className="sqs-label">Logo</p>
          </div>

          <h2 className="text-left mb-4">Logo system</h2>
          <p className="text-sqs-ink-soft max-w-[var(--measure)] mb-12 text-[var(--step-0)] leading-relaxed">
            The SQS mark is an interlocking geometric device derived from
            construction measurement. The two overlapping planes represent
            the surveyor&apos;s dual role: measuring the quantifiable and
            interpreting the contractual. The green faces are the accent —
            the annotation that makes the measurement legible.
          </p>

          {/* Lockup at generous scale */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Dark surface — light lockup */}
            <div className="sqs-surface-charcoal rounded-[var(--radius-sqs-content)] p-10 md:p-14 flex flex-col items-center justify-center min-h-[280px] relative overflow-hidden">
              {/* Datum line accent on dark */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-white/16" aria-hidden="true" />
              <img
                src="/brand/logo-lockup-light.svg"
                alt="SQS logo lockup for dark surfaces"
                width={380}
                height={110}
                className="w-[280px] md:w-[380px] h-auto mb-6"
                style={{ minWidth: '180px' }}
              />
              <p className="sqs-coordinate text-white/40">
                logo-lockup-light.svg &middot; Dark surface variant
              </p>
            </div>

            {/* Light surface — dark lockup */}
            <div className="sqs-surface-mineral rounded-[var(--radius-sqs-content)] p-10 md:p-14 flex flex-col items-center justify-center min-h-[280px] relative overflow-hidden border border-border">
              {/* Datum line accent on light */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-60" aria-hidden="true" />
              <img
                src="/brand/logo-lockup-dark.svg"
                alt="SQS logo lockup for light surfaces"
                width={380}
                height={110}
                className="w-[280px] md:w-[380px] h-auto mb-6"
                style={{ minWidth: '180px' }}
              />
              <p className="sqs-coordinate">
                logo-lockup-dark.svg &middot; Light surface variant
              </p>
            </div>
          </div>

          {/* Mark at generous + minimum scale */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {/* Mark light on dark — generous */}
            <div className="sqs-surface-charcoal rounded-[var(--radius-sqs-content)] p-8 flex flex-col items-center justify-center min-h-[160px]">
              <img
                src="/brand/mark-light.svg"
                alt="SQS mark for dark surfaces at generous scale"
                width={64}
                height={64}
                className="w-16 h-16 mb-4"
              />
              <p className="sqs-coordinate text-white/40">64px</p>
              <p className="sqs-coordinate text-white/30">mark-light.svg</p>
            </div>

            {/* Mark dark on light — generous */}
            <div className="sqs-surface-mineral rounded-[var(--radius-sqs-content)] p-8 flex flex-col items-center justify-center min-h-[160px] border border-border">
              <img
                src="/brand/mark-dark.svg"
                alt="SQS mark for light surfaces at generous scale"
                width={64}
                height={64}
                className="w-16 h-16 mb-4"
              />
              <p className="sqs-coordinate">64px</p>
              <p className="sqs-coordinate">mark-dark.svg</p>
            </div>

            {/* Mark light on dark — minimum */}
            <div className="sqs-surface-charcoal rounded-[var(--radius-sqs-content)] p-8 flex flex-col items-center justify-center min-h-[160px]">
              <img
                src="/brand/mark-light.svg"
                alt="SQS mark at minimum 32px on dark surface"
                width={32}
                height={32}
                className="w-8 h-8 mb-4"
                style={{ minWidth: '32px' }}
              />
              <p className="sqs-coordinate text-white/40">Min 32px (dark)</p>
            </div>

            {/* Mark dark on light — minimum */}
            <div className="sqs-surface-mineral rounded-[var(--radius-sqs-content)] p-8 flex flex-col items-center justify-center min-h-[160px] border border-border">
              <img
                src="/brand/mark-dark.svg"
                alt="SQS mark at minimum 32px on light surface"
                width={32}
                height={32}
                className="w-8 h-8 mb-4"
                style={{ minWidth: '32px' }}
              />
              <p className="sqs-coordinate">Min 32px (light)</p>
            </div>
          </div>

          {/* Original reference */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="sqs-surface-mineral rounded-[var(--radius-sqs-content)] p-10 md:p-14 flex flex-col items-center justify-center min-h-[240px] border border-border relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-60" aria-hidden="true" />
              <img
                src="/brand/logo-original-dark.webp"
                alt="Original SQS logo reference image"
                className="max-w-[320px] h-auto mb-6"
              />
              <p className="sqs-coordinate">logo-original-dark.webp &middot; Original reference</p>
            </div>

            {/* Usage rules */}
            <div className="datum-line rounded-none py-4">
              <h3 className="text-left mb-6">Usage rules</h3>
              <ul className="space-y-3 text-sqs-ink-soft text-[var(--step-0)] max-w-[var(--measure)]">
                <li>Static, never animated. The logo renders as a static <code className="text-sqs-ink font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded">&lt;img&gt;</code> element.</li>
                <li>Preserve proportions at all sizes. Never stretch, compress or crop.</li>
                <li>SVG artwork is path-based — no runtime font dependency.</li>
                <li>Never recolour the green faces individually.</li>
                <li>Never add shadows, bevels or animation.</li>
                <li>Clear space equals the height of the Q in the descriptor.</li>
                <li>Minimum digital width: <span className="sqs-label text-sqs-green inline">180px</span> lockup &middot; <span className="sqs-label text-sqs-green inline">32px</span> mark.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ── §02  COLOUR SYSTEM ──────────────────────────────── */}
        <div className="section-space animate-masked-reveal-up stagger-2">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-8">
            <SectionCoordinate id="02" />
            <p className="sqs-label">Colour system</p>
          </div>

          <h2 className="text-left mb-4">Colour palette</h2>
          <p className="text-sqs-ink-soft max-w-[var(--measure)] mb-12 text-[var(--step-0)] leading-relaxed">
            The SQS palette is drawn from construction materials and the
            Namibian landscape. SQS Green appears sparingly as a single
            focal accent — like a surveyor&apos;s annotation mark — never
            as a dominant surface colour. Deep Charcoal on Mineral carries
            long-form text for maximum readability.
          </p>

          {/* Colour swatches — exhibition panels */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
            {PALETTE.map((colour) => (
              <div key={colour.name} className="group">
                {/* Swatch surface */}
                <div
                  className={[
                    'rounded-[var(--radius-sqs-content)] h-[120px] md:h-[140px] flex flex-col justify-end p-5 relative overflow-hidden',
                    colour.surface || '',
                  ].filter(Boolean).join(' ')}
                  style={!colour.surface ? { backgroundColor: colour.hex } : undefined}
                >
                  {/* Datum line inside swatch */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px]"
                    style={{ backgroundColor: colour.hex === '#FFFFFF' ? '#10130F' : colour.textOn, opacity: 0.2 }}
                    aria-hidden="true"
                  />
                  {/* Hex value on surface */}
                  <span
                    className="font-mono text-xs tracking-[0.04em] font-semibold"
                    style={{ color: colour.textOn }}
                  >
                    {colour.hex}
                  </span>
                </div>
                {/* Label below */}
                <div className="mt-3 px-1">
                  <p className="text-sqs-ink font-semibold text-[var(--step--1)]">{colour.name}</p>
                  <p className="text-sqs-concrete text-[var(--step--2)] mt-1">{colour.role.split('.')[0]}.</p>
                </div>
              </div>
            ))}
          </div>

          {/* SQS Green as environmental colour — demonstration */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="sqs-surface-green rounded-[var(--radius-sqs-content)] p-6 relative overflow-hidden min-h-[120px] flex items-center">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-sqs-charcoal/20" aria-hidden="true" />
              <p className="text-sqs-charcoal font-semibold text-[var(--step-0)]">
                SQS Green as environmental colour — never dominant surface
              </p>
            </div>
            <div className="sqs-surface-mineral rounded-[var(--radius-sqs-content)] p-6 border border-border min-h-[120px] flex items-center relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-60" aria-hidden="true" />
              <p className="text-sqs-ink text-[var(--step-0)]">
                Green as datum line — annotation mark on measured content
              </p>
            </div>
            <div className="sqs-surface-charcoal rounded-[var(--radius-sqs-content)] p-6 min-h-[120px] flex items-center relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-white/16" aria-hidden="true" />
              <p className="text-sqs-mineral text-[var(--step-0)]">
                Charcoal as primary surface — mineral text for clarity
              </p>
            </div>
          </div>

          {/* Accessibility constraints */}
          <div className="datum-line rounded-none py-4 max-w-[var(--measure)]">
            <h3 className="text-left mb-6">Accessibility constraints</h3>
            <ul className="space-y-3 text-sqs-ink-soft text-[var(--step-0)]">
              <li>Never use SQS Green for body text on Mineral or White. Insufficient contrast.</li>
              <li>Charcoal on Mineral is the approved long-form text pairing.</li>
              <li>CTA text on SQS Green must be Charcoal.</li>
              <li>Concrete and Sand are decorative only — do not rely on them for critical content.</li>
              <li>Light-surface borders: <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">rgb(17 19 16 / 14%)</code></li>
              <li>Dark-surface borders: <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">rgb(255 255 255 / 16%)</code></li>
            </ul>
          </div>
        </div>

        {/* ── §03  TYPOGRAPHY ─────────────────────────────────── */}
        <div className="section-space animate-masked-reveal-up stagger-3">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-8">
            <SectionCoordinate id="03" />
            <p className="sqs-label">Typography</p>
          </div>

          <h2 className="text-left mb-4">Type specimen</h2>

          {/* PROVISIONAL badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-[var(--radius-sqs-pill)] bg-sqs-sand/15 border border-sqs-sand/30">
            <span className="sqs-label text-sqs-sand">PROVISIONAL</span>
            <span className="text-sqs-ink-soft text-[var(--step--2)]">
              Montserrat is NOT a verified SQS brand font. Final selection pending client confirmation.
            </span>
          </div>

          <p className="text-sqs-ink-soft max-w-[var(--measure)] mb-12 text-[var(--step-0)] leading-relaxed">
            The logo SVG outlines appear Montserrat-like in their geometric
            proportions and letterform construction. However, outlined
            letterforms are not proof of the underlying typeface. The logo
            renders correctly without any webfont loaded. Until an approved
            social-media reference and supplied font files are available,
            Montserrat serves as a provisional geometric sans-serif for
            internal previews only.
          </p>

          {/* Type specimen — live scale demonstration */}
          <div className="sqs-surface-mineral rounded-[var(--radius-sqs-content)] p-8 md:p-12 border border-border mb-12 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-60" aria-hidden="true" />

            <SectionDivider />

            {/* Display scale */}
            <div className="space-y-8 mb-12">
              {TYPE_SCALE.filter(s => ['--step-4', '--step-3', '--step-2', '--step-1'].includes(s.step)).map((item) => (
                <div key={item.step} className="flex flex-col gap-1">
                  <div className="flex items-baseline gap-4 mb-1">
                    <span className="sqs-coordinate shrink-0">{item.step}</span>
                    <span className="sqs-coordinate">{item.label}</span>
                    <span className="sqs-coordinate">{item.range}</span>
                  </div>
                  <p
                    className="text-sqs-ink text-left leading-[1.05]"
                    style={{
                      fontSize: `var(${item.step})`,
                      fontWeight: item.weight,
                      letterSpacing: item.tracking,
                    }}
                  >
                    {item.step === '--step-4' ? 'Clarity' : item.step === '--step-3' ? 'Clarity in construction.' : item.step === '--step-2' ? 'Independent quantity surveying.' : 'Project management and cost control.'}
                  </p>
                </div>
              ))}
            </div>

            <SectionDivider />

            {/* Labels and coordinates */}
            <div className="space-y-3 mb-12">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="sqs-coordinate">--step--1</span>
                <span className="sqs-coordinate">Label</span>
              </div>
              <p className="sqs-label text-sqs-green">
                INTEGRITY &middot; TRUST &middot; STEWARDSHIP
              </p>
              <p className="sqs-label text-sqs-ink">
                Quantity Surveying
              </p>

              <div className="flex items-baseline gap-4 mb-2 mt-8">
                <span className="sqs-coordinate">--step--2</span>
                <span className="sqs-coordinate">Coordinate</span>
              </div>
              <p className="sqs-coordinate text-sqs-concrete">
                §03/typography &middot; SECTION REFERENCE A3
              </p>
            </div>

            <SectionDivider />

            {/* Body copy */}
            <div className="flex items-baseline gap-4 mb-4">
              <span className="sqs-coordinate">--step-0</span>
              <span className="sqs-coordinate">Body</span>
              <span className="sqs-coordinate">{TYPE_SCALE.find(s => s.step === '--step-0')?.range}</span>
            </div>
            <p className="text-sqs-ink-soft max-w-[var(--measure)] text-[var(--step-0)] leading-relaxed">
              End-to-end cost management that protects your investment from
              first estimate to final account. SQS provides independent,
              systematic cost control throughout the entire construction
              lifecycle. From initial feasibility estimates through tender
              evaluation, progress valuations to final account settlement,
              we bring the measurement discipline and financial clarity that
              complex projects demand.
            </p>
          </div>

          {/* Fluid type scale reference table */}
          <div className="rounded-[var(--radius-sqs-content)] p-8 border border-border mb-12 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-60" aria-hidden="true" />
            <p className="sqs-label text-sqs-concrete mb-6">Fluid type scale reference</p>
            <div className="space-y-2">
              {TYPE_SCALE.map((item) => (
                <div key={item.step} className="grid grid-cols-[5rem_6rem_8rem_1fr] gap-2 items-baseline">
                  <span className="sqs-coordinate font-mono">{item.step}</span>
                  <span className="text-sqs-ink font-semibold text-[var(--step--1)]">{item.label}</span>
                  <span className="text-sqs-ink-soft text-[var(--step--2)] font-mono">{item.range}</span>
                  <span className="text-sqs-concrete text-[var(--step--2)]">
                    {item.weight} &middot; {item.tracking} &middot; {item.case}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Typography rules */}
          <div className="datum-line rounded-none py-4 max-w-[var(--measure)]">
            <h3 className="text-left mb-6">Typographic behaviour</h3>
            <ul className="space-y-3 text-sqs-ink-soft text-[var(--step-0)]">
              <li>Headlines: tight tracking (-0.02em), short lines, sentence case.</li>
              <li>Labels: uppercase, generous tracking (0.08em), 0.75–0.88rem.</li>
              <li>Coordinates: uppercase, widest tracking (0.12em), 0.63–0.75rem.</li>
              <li>Body copy: 0.94–1.13rem, maximum 68 characters per line.</li>
              <li>All sizes use CSS <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">clamp()</code> for fluid interpolation.</li>
              <li>Prohibited: condensed construction typefaces, faux bold/italic, rendering logo text with the webfont.</li>
            </ul>
          </div>
        </div>

        {/* ── §04  MEASUREMENT ARTIFACTS ──────────────────────── */}
        <div className="section-space animate-masked-reveal-up stagger-4">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-8">
            <SectionCoordinate id="04" />
            <p className="sqs-label">Measurement artifacts</p>
          </div>

          <h2 className="text-left mb-4">Datum line &amp; measurement line</h2>
          <p className="text-sqs-ink-soft max-w-[var(--measure)] mb-12 text-[var(--step-0)] leading-relaxed">
            In quantity surveying, a datum line is a fixed reference from
            which all measurements are taken. The SQS datum line applies
            this principle to layout: a vertical green rule that anchors
            content blocks and signals measurement precision. The
            measurement line marks horizontal transitions — a gradient
            from green to transparent that guides the eye along the
            content flow.
          </p>

          {/* Live demonstrations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Datum line on light */}
            <div className="rounded-[var(--radius-sqs-content)] p-8 border border-border relative overflow-hidden">
              <p className="sqs-label text-sqs-concrete mb-4">Datum line &middot; Light surface</p>
              <div className="datum-line rounded-none py-4">
                <h3 className="text-left text-[var(--step-1)] text-sqs-ink mb-2">Anchored content</h3>
                <p className="text-sqs-ink-soft text-[var(--step-0)]">
                  Content flanked by a 3px vertical green rule at 60%
                  opacity. The datum line indicates that this content has
                  been measured, verified and positioned with precision.
                </p>
              </div>
              <p className="sqs-coordinate mt-4">
                3px &middot; --sqs-green &middot; opacity 0.6
              </p>
            </div>

            {/* Datum line on dark */}
            <div className="sqs-surface-charcoal rounded-[var(--radius-sqs-content)] p-8 relative overflow-hidden">
              <p className="sqs-label text-white/40 mb-4">Datum line &middot; Dark surface</p>
              <div className="datum-line datum-line--white rounded-none py-4">
                <h3 className="text-left text-[var(--step-1)] text-sqs-mineral mb-2">Anchored content</h3>
                <p className="text-sqs-mineral/70 text-[var(--step-0)]">
                  On dark surfaces, the datum line shifts to translucent
                  white at 50% opacity. The measurement principle remains
                  the same — a fixed reference point for positioned content.
                </p>
              </div>
              <p className="sqs-coordinate text-white/30 mt-4">
                3px &middot; --sqs-white &middot; opacity 0.5
              </p>
            </div>
          </div>

          {/* Measurement line */}
          <div className="rounded-[var(--radius-sqs-content)] p-8 border border-border mb-12 relative overflow-hidden">
            <p className="sqs-label text-sqs-concrete mb-4">Measurement line</p>
            <p className="text-sqs-ink-soft text-[var(--step-0)] mb-6">
              A horizontal 1px line fading from SQS Green to transparent.
              Used between content sections to mark transitions without
              heavy borders.
            </p>
            <SectionDivider />
            <p className="text-sqs-ink-soft text-[var(--step-0)] mt-6">
              Draws the eye along the content flow and marks measured
              transitions.
            </p>
            <p className="sqs-coordinate mt-4">
              1px &middot; linear-gradient(--sqs-green → transparent)
            </p>
          </div>

          {/* Section coordinates */}
          <div className="rounded-[var(--radius-sqs-content)] p-8 border border-border mb-12 relative overflow-hidden">
            <p className="sqs-label text-sqs-concrete mb-4">Section coordinates</p>
            <p className="text-sqs-ink-soft text-[var(--step-0)] mb-6">
              Drawing reference numbering derived from architectural
              section markers. Each section carries a coordinate that
              identifies its position in the identity system.
            </p>
            <div className="flex flex-wrap gap-6">
              {['§00', '§01', '§02', '§03', '§04', '§05', '§06', '§07', '§08'].map((coord) => (
                <span key={coord} className="sqs-coordinate text-[var(--step-0)]">{coord}</span>
              ))}
            </div>
          </div>

          {/* Rules */}
          <div className="datum-line rounded-none py-4 max-w-[var(--measure)]">
            <h3 className="text-left mb-6">Application rules</h3>
            <ul className="space-y-3 text-sqs-ink-soft text-[var(--step-0)]">
              <li>One datum line per content block, positioned on the left edge.</li>
              <li>Vertical datum line: 3px wide, 60% opacity on light, 50% white on dark.</li>
              <li>Measurement line: 1px, green-to-transparent gradient, full width.</li>
              <li>Never use datum line as a decorative border around entire sections.</li>
              <li>Section coordinates use <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">--step--2</code> at 0.12em tracking.</li>
            </ul>
          </div>
        </div>

        {/* ── §05  ICONOGRAPHY ────────────────────────────────── */}
        <div className="section-space animate-masked-reveal-up stagger-5">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-8">
            <SectionCoordinate id="05" />
            <p className="sqs-label">Iconography</p>
          </div>

          <h2 className="text-left mb-4">Service icons</h2>
          <p className="text-sqs-ink-soft max-w-[var(--measure)] mb-12 text-[var(--step-0)] leading-relaxed">
            Service icons use the Phosphor Regular weight family. Each icon
            is a single-colour SVG that maps to a specific SQS service area.
            Icons appear at 24–32px in service cards and navigation, always
            in SQS Green or Charcoal depending on the surface colour.
          </p>

          {/* Icon exhibition */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {SERVICE_ICONS.map((icon) => (
              <div
                key={icon.name}
                className="rounded-[var(--radius-sqs-content)] p-8 border border-border flex flex-col items-center justify-center min-h-[160px] relative overflow-hidden group"
              >
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-40" aria-hidden="true" />
                <img
                  src={icon.path}
                  alt={`${icon.name} service icon`}
                  width={40}
                  height={40}
                  className="w-10 h-10 mb-4 text-sqs-green"
                />
                <p className="text-sqs-ink font-semibold text-[var(--step--1)]">{icon.name}</p>
                <p className="sqs-coordinate mt-1">{icon.path}</p>
              </div>
            ))}
          </div>

          {/* Icon on dark surface */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {SERVICE_ICONS.map((icon) => (
              <div
                key={`${icon.name}-dark`}
                className="sqs-surface-charcoal rounded-[var(--radius-sqs-content)] p-8 flex flex-col items-center justify-center min-h-[160px] relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-white/16" aria-hidden="true" />
                <img
                  src={icon.path}
                  alt={`${icon.name} service icon on dark surface`}
                  width={40}
                  height={40}
                  className="w-10 h-10 mb-4"
                  style={{ filter: 'invert(1) brightness(0.9)' }}
                />
                <p className="text-sqs-mineral font-semibold text-[var(--step--1)]">{icon.name}</p>
                <p className="sqs-coordinate text-white/30 mt-1">Dark variant</p>
              </div>
            ))}
          </div>

          {/* Icon rules */}
          <div className="datum-line rounded-none py-4 max-w-[var(--measure)]">
            <h3 className="text-left mb-6">Icon rules</h3>
            <ul className="space-y-3 text-sqs-ink-soft text-[var(--step-0)]">
              <li>Phosphor Regular weight exclusively for service icons.</li>
              <li>Single-colour SVGs. Apply colour via CSS <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">fill</code> or <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">currentColor</code>.</li>
              <li>Minimum size: 24px. Preferred size: 32px. Service hero: 40px.</li>
              <li>Never apply shadows, gradients or rotation.</li>
              <li>Navigation and utility icons follow the same Phosphor Regular family.</li>
              <li>Mega dropdown icons at 24px, <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">opacity: 0.8</code>.</li>
            </ul>
          </div>
        </div>

        {/* ── §06  PHOTOGRAPHY ─────────────────────────────────── */}
        <div className="section-space animate-masked-reveal-up stagger-6">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-8">
            <SectionCoordinate id="06" />
            <p className="sqs-label">Photography</p>
          </div>

          <h2 className="text-left mb-4">Imagery direction</h2>
          <p className="text-sqs-ink-soft max-w-[var(--measure)] mb-12 text-[var(--step-0)] leading-relaxed">
            SQS imagery follows documentary realism: honest construction
            materials, Namibian light, and restrained Khomas landscape
            references. The work and the documents are the subject, not
            heroic portraits or decorative props.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Approved */}
            <div className="datum-line rounded-none py-4">
              <h3 className="text-left mb-6">Approved approach</h3>
              <ul className="space-y-3 text-sqs-ink-soft text-[var(--step-0)]">
                <li>Namibian light: warm, arid tones with soft shadows. The Khomas landscape is a subtle reference, never the subject.</li>
                <li>Faces absent or secondary. The work and the documents are the subject.</li>
                <li>Documentary realism: real paper, concrete, steel textures. No abstract 3D renders.</li>
                <li>SQS Green appears once per composition, with restraint — as an annotation line, a PPE detail, a single accent.</li>
                <li>Negative space intentionally reserved for web copy overlay.</li>
                <li>Natural Black Namibian professionals shown with correct PPE where required.</li>
              </ul>
            </div>

            {/* Prohibited */}
            <div className="datum-line datum-line--ink rounded-none py-4">
              <h3 className="text-left mb-6">Prohibited approach</h3>
              <ul className="space-y-3 text-sqs-ink-soft text-[var(--step-0)]">
                <li>Generic corporate gradients or glassmorphism.</li>
                <li>AI architecture, impossible buildings or speculative renders.</li>
                <li>Decorative hard hats, cranes and calculators as iconographic props.</li>
                <li>Crowded card grids compressing multiple images into one section.</li>
                <li>Fake statistics, fabricated metrics or unverified performance data.</li>
                <li>Oversized lime-green sections overwhelming the measured palette.</li>
              </ul>
            </div>
          </div>

          {/* Photography reference */}
          <div className="sqs-surface-mineral rounded-[var(--radius-sqs-content)] p-8 border border-border mb-12 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-60" aria-hidden="true" />
            <p className="sqs-label text-sqs-concrete mb-4">Available image assets</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sqs-ink font-semibold text-[var(--step--1)] mb-2">Hero</p>
                <p className="sqs-coordinate">hero-construction-clarity.webp</p>
                <p className="text-sqs-ink-soft text-[var(--step--2)]">1672 × 941 &middot; Quantity surveyor reviewing drawings</p>
              </div>
              <div>
                <p className="text-sqs-ink font-semibold text-[var(--step--1)] mb-2">About</p>
                <p className="sqs-coordinate">about-cost-planning.webp</p>
                <p className="text-sqs-ink-soft text-[var(--step--2)]">1536 × 1024 &middot; Hands measuring an architectural plan</p>
              </div>
              <div>
                <p className="text-sqs-ink font-semibold text-[var(--step--1)] mb-2">Contact CTA</p>
                <p className="sqs-coordinate">contact-cta-dusk.webp</p>
                <p className="text-sqs-ink-soft text-[var(--step--2)]">1672 × 941 &middot; Contemporary Windhoek building at dusk</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── §07  MOTION ─────────────────────────────────────── */}
        <div className="section-space animate-masked-reveal-up stagger-7">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-8">
            <SectionCoordinate id="07" />
            <p className="sqs-label">Motion</p>
          </div>

          <h2 className="text-left mb-4">Motion principles</h2>
          <p className="text-sqs-ink-soft max-w-[var(--measure)] mb-12 text-[var(--step-0)] leading-relaxed">
            Motion in the SQS visual system explains hierarchy, not decorates.
            Transitions are measured, purposeful and respect the same precision
            that defines the practice. Every animation must answer: &ldquo;What
            does this motion explain?&rdquo;
          </p>

          {/* Masked reveal demonstration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="rounded-[var(--radius-sqs-content)] p-8 border border-border relative overflow-hidden">
              <p className="sqs-label text-sqs-concrete mb-4">Masked reveal up</p>
              <p className="text-sqs-ink-soft text-[var(--step-0)] mb-6">
                Content enters from below via <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">clip-path: inset()</code> reveal.
                The primary entrance pattern for section content.
              </p>
              <div className="animate-masked-reveal-up bg-sqs-concrete/20 rounded-md p-4">
                <p className="text-sqs-ink font-semibold text-[var(--step-0)]">Animated content block</p>
                <p className="sqs-coordinate mt-2">--dur-standard: 420ms &middot; --ease-decelerate</p>
              </div>
              <p className="sqs-coordinate mt-4">
                <code className="font-mono">.animate-masked-reveal-up</code>
              </p>
            </div>

            <div className="rounded-[var(--radius-sqs-content)] p-8 border border-border relative overflow-hidden">
              <p className="sqs-label text-sqs-concrete mb-4">Masked reveal down</p>
              <p className="text-sqs-ink-soft text-[var(--step-0)] mb-6">
                Content enters from above — used for header and navigation
                elements that descend into view.
              </p>
              <div className="animate-masked-reveal-down bg-sqs-concrete/20 rounded-md p-4">
                <p className="text-sqs-ink font-semibold text-[var(--step-0)]">Animated navigation element</p>
                <p className="sqs-coordinate mt-2">--dur-standard: 420ms &middot; --ease-decelerate</p>
              </div>
              <p className="sqs-coordinate mt-4">
                <code className="font-mono">.animate-masked-reveal-down</code>
              </p>
            </div>
          </div>

          {/* Timing and easing tokens */}
          <div className="rounded-[var(--radius-sqs-content)] p-8 md:p-10 border border-border mb-12 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-60" aria-hidden="true" />
            <p className="sqs-label text-sqs-concrete mb-6">Timing and easing tokens</p>
            <div className="space-y-4">
              {MOTION_TOKENS.map((item) => (
                <div key={item.token} className="grid grid-cols-[8rem_12rem_1fr] gap-2 items-baseline">
                  <span className="sqs-label text-sqs-green">{item.token}</span>
                  <span className="text-sqs-ink font-mono text-[var(--step--1)]">{item.value}</span>
                  <span className="text-sqs-ink-soft text-[var(--step--1)]">{item.use}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Motion rules */}
          <div className="datum-line rounded-none py-4 max-w-[var(--measure)]">
            <h3 className="text-left mb-6">Motion rules</h3>
            <ul className="space-y-3 text-sqs-ink-soft text-[var(--step-0)]">
              <li>Motion explains hierarchy, never decorates.</li>
              <li>Animate only <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">transform</code> and <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">opacity</code>. Never animate layout properties.</li>
              <li>Image reveals: maximum <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">translateY 16px</code> and opacity 0→1. No scale animations on content images.</li>
              <li>The logo is static. Never animate, rotate, pulse or transition the logo.</li>
              <li>Hover effects: <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">translateY 2px</code> max, fine-pointer devices only.</li>
              <li>Respect <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">prefers-reduced-motion</code>: all durations collapse to 0ms.</li>
              <li>No parallax on essential content. No looping hero video. No scroll-hijack.</li>
              <li>Exits faster than enters: a 420ms enter may exit in 280–300ms.</li>
            </ul>
          </div>
        </div>

        {/* ── §08  LAYOUT ─────────────────────────────────────── */}
        <div className="section-space animate-masked-reveal-up stagger-8">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-8">
            <SectionCoordinate id="08" />
            <p className="sqs-label">Layout</p>
          </div>

          <h2 className="text-left mb-4">Grid and spacing</h2>
          <p className="text-sqs-ink-soft max-w-[var(--measure)] mb-12 text-[var(--step-0)] leading-relaxed">
            The SQS layout prioritises readability and documentary clarity
            over decorative density. One dominant image or idea per section.
            Wide negative space. Content breathes between measured intervals.
          </p>

          {/* Layout tokens */}
          <div className="rounded-[var(--radius-sqs-content)] p-8 md:p-10 border border-border mb-12 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-60" aria-hidden="true" />
            <p className="sqs-label text-sqs-concrete mb-6">Layout tokens</p>
            <div className="space-y-4">
              {LAYOUT_TOKENS.map((item) => (
                <div key={item.token} className="grid grid-cols-[8rem_14rem_1fr] gap-2 items-baseline">
                  <span className="sqs-label text-sqs-green">{item.token}</span>
                  <span className="text-sqs-ink font-mono text-[var(--step--1)]">{item.value}</span>
                  <span className="text-sqs-ink-soft text-[var(--step--1)]">{item.use}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Grid system */}
          <div className="rounded-[var(--radius-sqs-content)] p-8 border border-border mb-12 relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--sqs-green)] opacity-60" aria-hidden="true" />
            <p className="sqs-label text-sqs-concrete mb-6">Grid system</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="datum-line rounded-none py-3">
                <p className="text-sqs-ink font-semibold text-[var(--step--1)] mb-2">Desktop</p>
                <p className="text-sqs-ink-soft text-[var(--step-0)]">
                  12-column grid. Asymmetric splits preferred (7/5, 2/1/7/2) for editorial compositions.
                </p>
              </div>
              <div className="datum-line rounded-none py-3">
                <p className="text-sqs-ink font-semibold text-[var(--step--1)] mb-2">Mobile</p>
                <p className="text-sqs-ink-soft text-[var(--step-0)]">
                  4-column grid with implicit single-column stacking on small screens.
                </p>
              </div>
            </div>
            <p className="sqs-coordinate mt-4">
              Content width: max-w-[var(--content-max)] &middot; Radius: 0–14px functional only
            </p>
          </div>

          {/* Layout principles */}
          <div className="datum-line rounded-none py-4 max-w-[var(--measure)]">
            <h3 className="text-left mb-6">Layout principles</h3>
            <ul className="space-y-3 text-sqs-ink-soft text-[var(--step-0)]">
              <li>One dominant image or idea per section. Cards secondary; editorial compositions primary.</li>
              <li>Wide negative space. Content breathes between measured intervals.</li>
              <li>Borders: 1px mineral or translucent white. Radius: 0–14px only where function requires.</li>
              <li>Readability and documentary clarity over decorative density.</li>
              <li>Content width contained within <code className="font-mono text-xs bg-sqs-concrete/40 px-1.5 py-0.5 rounded text-sqs-ink">--content-max: 90rem</code>.</li>
            </ul>
          </div>
        </div>

        {/* ── CLOSING ──────────────────────────────────────────── */}
        <div className="section-space">
          <SectionDivider />
          <div className="flex items-baseline gap-6 mb-6">
            <SectionCoordinate id="END" />
            <p className="sqs-coordinate">End of identity exhibition</p>
          </div>
          <p className="text-sqs-concrete text-[var(--step--1)] max-w-[var(--measure)]">
            {SITE.legalName} &middot; {SITE.positioning.headline} &middot; {SITE.location.city}, {SITE.location.country}
          </p>
        </div>

      </div>
    </article>
  );
}
