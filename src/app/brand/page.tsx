import type { Metadata } from 'next';
import { SITE } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Brand',
  description: `${SITE.shortName} brand guidelines: logo, colour system, typography, iconography, imagery and motion principles.`,
};

const BRAND_COLORS = [
  { name: 'SQS Green', value: '#86C832', role: 'CTA, active state, fine line, one focal detail', textOn: '#111310' },
  { name: 'Deep Charcoal', value: '#111310', role: 'Primary background and text', textOn: '#F2EFE7' },
  { name: 'Soft Black', value: '#1B1E1A', role: 'Panels and hover states', textOn: '#F2EFE7' },
  { name: 'Warm Paper', value: '#F2EFE7', role: 'Primary light surface', textOn: '#111310' },
  { name: 'Mineral Sand', value: '#C7B59A', role: 'Secondary surface and dividers', textOn: '#111310' },
  { name: 'Concrete', value: '#A7A49D', role: 'Supporting neutral', textOn: '#111310' },
  { name: 'White', value: '#FFFFFF', role: 'Text on dark surfaces', textOn: '#111310' },
] as const;

const SERVICE_ICONS = [
  { name: 'Quantity Surveying', path: '/icons/quantity-surveying.svg' },
  { name: 'Project Management', path: '/icons/project-management.svg' },
  { name: 'Contractor Assistance', path: '/icons/contractor-assistance.svg' },
  { name: 'Dispute Resolution', path: '/icons/dispute-resolution.svg' },
] as const;

export default function BrandPage() {
  return (
    <section className="min-h-[100dvh] flex flex-col">
      <div className="flex-1 px-5 md:px-8 lg:px-12 xl:px-20 py-18 md:py-24 lg:py-36">
        <div className="max-w-full max-w-[90rem] mx-auto">
          {/* Page header */}
          <div className="measurement-line mb-8" />
          <p className="sqs-label text-sqs-green mb-4">Brand Guidelines</p>
          <h1 className="mb-6">Visual identity</h1>
          <p className="text-sqs-ink-soft max-max-w-[43rem] mb-2">
            This page documents the visual identity system for
            {SITE.legalName}. Every element shown here is derived from
            the authentic SQS identity: the interlocking logo mark, the
            Namibian construction colour palette, and the measured geometry
            that reflects quantity surveying practice.
          </p>
          <p className="text-sqs-concrete text-xs mb-12">
            Client demo reference. Not for external distribution.
          </p>

          {/* ── LOGO ── */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">01</p>
            <h2 className="mb-4">Logo</h2>
            <p className="text-sqs-ink-soft max-max-w-[43rem] mb-8">
              The SQS mark is an interlocking geometric device derived from
              construction measurement. The full lockup pairs the mark with
              the practice name. Logo artwork is outlined in the SVG files
              and has no runtime font dependency.
            </p>

            {/* Logo variants */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Dark surface variant */}
              <div className="bg-sqs-ink rounded-lg p-6 md:p-8 flex flex-col items-center justify-center min-h-[200px]">
                <img
                  src="/brand/logo-lockup-light.svg"
                  alt="SQS logo lockup for dark surfaces"
                  width={180}
                  height={52}
                  className="h-14 w-auto mb-4"
                />
                <p className="text-sqs-concrete text-xs">
                  Dark surface: logo-lockup-light.svg
                </p>
              </div>

              {/* Light surface variant */}
              <div className="bg-white border border-border rounded-lg p-6 md:p-8 flex flex-col items-center justify-center min-h-[200px]">
                <img
                  src="/brand/logo-lockup-dark.svg"
                  alt="SQS logo lockup for light surfaces"
                  width={180}
                  height={52}
                  className="h-14 w-auto mb-4"
                />
                <p className="text-sqs-concrete text-xs">
                  Light surface: logo-lockup-dark.svg
                </p>
              </div>
            </div>

            {/* Mark variants */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-sqs-ink rounded-lg p-6 flex flex-col items-center justify-center min-h-[120px]">
                <img
                  src="/brand/mark-light.svg"
                  alt="SQS mark for dark surfaces"
                  width={32}
                  height={32}
                  className="h-8 w-8 mb-3"
                />
                <p className="text-sqs-concrete text-xs">mark-light.svg</p>
              </div>
              <div className="bg-white border border-border rounded-lg p-6 flex flex-col items-center justify-center min-h-[120px]">
                <img
                  src="/brand/mark-dark.svg"
                  alt="SQS mark for light surfaces"
                  width={32}
                  height={32}
                  className="h-8 w-8 mb-3"
                />
                <p className="text-sqs-concrete text-xs">mark-dark.svg</p>
              </div>
              <div className="bg-sqs-ink rounded-lg p-6 flex flex-col items-center justify-center min-h-[120px]">
                <img
                  src="/brand/mark-light.svg"
                  alt="SQS mark at minimum size on dark surface"
                  width={32}
                  height={32}
                  className="h-[32px] w-[32px] mb-3"
                />
                <p className="text-sqs-concrete text-xs">Min 32px (dark)</p>
              </div>
              <div className="bg-sqs-paper rounded-lg p-6 flex flex-col items-center justify-center min-h-[120px]">
                <img
                  src="/brand/mark-dark.svg"
                  alt="SQS mark at minimum size on light surface"
                  width={32}
                  height={32}
                  className="h-[32px] w-[32px] mb-3"
                />
                <p className="text-sqs-concrete text-xs">Min 32px (light)</p>
              </div>
            </div>

            {/* Logo rules */}
            <div className="datum-line pl-6 max-max-w-[43rem]">
              <h3 className="text-lg text-sqs-ink mb-3">Usage rules</h3>
              <ul className="space-y-2 text-sqs-ink-soft text-base">
                <li>Preserve the proportions and interlocking mark at all sizes.</li>
                <li>SVG artwork is path-based and requires no external font.</li>
                <li>Never recolour the green faces individually.</li>
                <li>Never add shadows, bevels or animation to the logo.</li>
                <li>Maintain clear space equal to the height of the Q in the descriptor.</li>
                <li>Minimum digital width: 180px for the full lockup; 32px for the mark.</li>
              </ul>
            </div>
          </div>

          {/* ── COLOUR SYSTEM ── */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">02</p>
            <h2 className="mb-4">Colour system</h2>
            <p className="text-sqs-ink-soft max-max-w-[43rem] mb-8">
              The SQS palette is drawn from construction materials and the
              Namibian landscape. SQS Green appears sparingly as a single
              focal accent, never as a dominant surface colour. Deep Charcoal
              on Warm Paper carries long-form text for maximum readability.
            </p>

            {/* Colour swatches */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
              {BRAND_COLORS.map((color) => (
                <div key={color.name} className="group">
                  <div
                    className="rounded-lg h-[80px] md:h-[100px] flex items-end p-3 mb-3 border border-border"
                    style={{ backgroundColor: color.value }}
                  >
                    <span
                      className="text-xs font-semibold tracking-[0.04em]"
                      style={{ color: color.textOn }}
                    >
                      {color.value}
                    </span>
                  </div>
                  <p className="text-sqs-ink font-semibold text-xs">{color.name}</p>
                  <p className="text-sqs-concrete text-xs">{color.role}</p>
                </div>
              ))}
            </div>

            {/* Accessibility note */}
            <div className="datum-line pl-6 max-max-w-[43rem]">
              <h3 className="text-lg text-sqs-ink mb-3">Accessibility constraints</h3>
              <ul className="space-y-2 text-sqs-ink-soft">
                <li>Never use SQS Green for body text on white or Warm Paper.</li>
                <li>Use Deep Charcoal on Warm Paper for long-form text.</li>
                <li>CTA text on SQS Green must be Deep Charcoal.</li>
                <li>Mineral Sand and Concrete are decorative only; do not rely on them for critical content.</li>
              </ul>
            </div>
          </div>

          {/* ── TYPOGRAPHY ── */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">03</p>
            <h2 className="mb-4">Typography</h2>
            <p className="text-sqs-ink-soft max-max-w-[43rem] mb-2">
              Montserrat is noted as a PROVISIONAL match for the SQS identity.
              The final typeface selection depends on an approved social-media
              reference and any supplied font files from the client. Until that
              reference is available, Montserrat serves as a reasonable geometric
              sans-serif for internal previews only.
            </p>
            <p className="text-sqs-concrete text-xs mb-8">
              Typography is marked pending final client confirmation. The logo
              itself is outlined in the supplied SVGs and has no runtime font
              dependency.
            </p>

            {/* Type specimen */}
            <div className="bg-white border border-border rounded-lg p-6 md:p-8 mb-8">
              <div className="measurement-line mb-6" />
              <p className="sqs-label text-sqs-concrete mb-4">Headlines</p>

              <div className="space-y-4 mb-8">
                <h1 className="font-[family-name:var(--font-montserrat)] text-sqs-ink">
                  Clarity in construction.
                </h1>
                <h2 className="font-[family-name:var(--font-montserrat)] text-sqs-ink">
                  Independent quantity surveying.
                </h2>
                <h3 className="font-[family-name:var(--font-montserrat)] text-sqs-ink">
                  Project management and cost control.
                </h3>
              </div>

              <div className="measurement-line mb-6" />
              <p className="sqs-label text-sqs-concrete mb-4">Labels</p>
              <p className="sqs-label text-sqs-green mb-2">INTEGRITY &middot; TRUST &middot; STEWARDSHIP</p>
              <p className="sqs-label text-sqs-concrete">Quantity Surveying</p>

              <div className="measurement-line mb-6 mt-8" />
              <p className="sqs-label text-sqs-concrete mb-4">Body copy</p>
              <p className="font-[family-name:var(--font-montserrat)] text-sqs-ink-soft max-max-w-[43rem]">
                End-to-end cost management that protects your investment from
                first estimate to final account. SQS provides independent,
                systematic cost control throughout the entire construction
                lifecycle. From initial feasibility estimates through tender
                evaluation, progress valuations to final account settlement,
                we bring the measurement discipline and financial clarity that
                complex projects demand.
              </p>
            </div>

            {/* Typography behaviour */}
            <div className="datum-line pl-6 max-max-w-[43rem]">
              <h3 className="text-lg text-sqs-ink mb-3">Typographic behaviour</h3>
              <ul className="space-y-2 text-sqs-ink-soft">
                <li>Headlines: tight tracking, short lines, sentence case.</li>
                <li>Labels: uppercase, 11 to 12px, generous tracking (0.08em).</li>
                <li>Body copy: 17 to 19px desktop, 16 to 18px mobile, maximum 68 characters per line.</li>
                <li>Avoid condensed construction typefaces.</li>
                <li>The fluid type scale uses CSS clamp() for smooth interpolation across breakpoints.</li>
              </ul>
            </div>

            {/* Fluid type scale reference */}
            <div className="mt-8 bg-sqs-paper border border-border rounded-lg p-6">
              <p className="sqs-label text-sqs-concrete mb-4">Fluid type scale</p>
              <div className="space-y-3">
                {[
                  { step: '--step--1', label: 'Labels / small', range: '0.75rem to 0.875rem' },
                  { step: '--step-0', label: 'Body', range: '1rem to 1.1875rem' },
                  { step: '--step-1', label: 'H3', range: '1.25rem to 1.75rem' },
                  { step: '--step-2', label: 'H2', range: '1.75rem to 2.75rem' },
                  { step: '--step-3', label: 'H1', range: '2.5rem to 5rem' },
                  { step: '--step-4', label: 'Display', range: '3.5rem to 8rem' },
                ].map((item) => (
                  <div key={item.step} className="flex items-baseline gap-4">
                    <span className="sqs-label text-sqs-concrete w-24 shrink-0">{item.step}</span>
                    <span className="text-sqs-ink-soft w-28 shrink-0">{item.label}</span>
                    <span className="text-sqs-concrete text-xs">{item.range}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── DATUM LINE ── */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">04</p>
            <h2 className="mb-4">Datum line</h2>
            <p className="text-sqs-ink-soft max-max-w-[43rem] mb-8">
              The green datum line is the primary identity device of the SQS
              visual system. In quantity surveying, a datum line is a fixed
              reference from which all measurements are taken. The SQS datum
              line applies this principle to layout: a vertical green rule
              that anchors content blocks and signals measurement precision.
            </p>

            <div className="bg-white border border-border rounded-lg p-6 md:p-8 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Vertical datum line demo */}
                <div>
                  <p className="sqs-label text-sqs-concrete mb-4">Vertical datum line</p>
                  <div className="datum-line pl-6 py-4 bg-sqs-paper rounded-md">
                    <h3 className="text-lg text-sqs-ink mb-2">Anchored content</h3>
                    <p className="text-sqs-ink-soft">
                      Content blocks flanked by a 2px vertical green rule at
                      60% opacity. The datum line indicates that this content
                      has been measured, verified and positioned with precision.
                    </p>
                  </div>
                </div>

                {/* Measurement line demo */}
                <div>
                  <p className="sqs-label text-sqs-concrete mb-4">Measurement line</p>
                  <div className="py-4 bg-sqs-paper rounded-md px-4">
                    <h3 className="text-lg text-sqs-ink mb-2">Section divider</h3>
                    <p className="text-sqs-ink-soft mb-4">
                      A horizontal 1px line that fades from SQS Green to
                      transparent, used between content sections.
                    </p>
                    <div className="measurement-line" />
                    <p className="text-sqs-ink-soft mt-4">
                      Draws the eye along the content flow and marks transitions
                      without heavy borders.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="datum-line pl-6 max-max-w-[43rem]">
              <h3 className="text-lg text-sqs-ink mb-3">Application rules</h3>
              <ul className="space-y-2 text-sqs-ink-soft">
                <li>Use one datum line per content block, positioned on the left edge.</li>
                <li>The vertical datum line is 2px wide at 60% opacity.</li>
                <li>The measurement line fades from green (0%) to transparent (100%) over the full width.</li>
                <li>Never use the datum line as a decorative border around entire sections.</li>
                <li>On dark surfaces, the datum line shifts to translucent white at 16% opacity.</li>
              </ul>
            </div>
          </div>

          {/* ── ICONOGRAPHY ── */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">05</p>
            <h2 className="mb-4">Iconography</h2>
            <p className="text-sqs-ink-soft max-max-w-[43rem] mb-8">
              Service icons use the Phosphor Regular weight family. Each icon
              is a single-colour SVG that maps to a specific SQS service area.
              Icons appear at 24 to 32px in service cards and navigation, always
              in SQS Green or Deep Charcoal depending on the surface colour.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {SERVICE_ICONS.map((icon) => (
                <div
                  key={icon.name}
                  className="bg-white border border-border rounded-lg p-6 flex flex-col items-center justify-center"
                >
                  <img
                    src={icon.path}
                    alt={`${icon.name} service icon`}
                    width={32}
                    height={32}
                    className="h-8 w-8 mb-3 text-sqs-green"
                  />
                  <p className="text-sqs-ink font-semibold text-xs">{icon.name}</p>
                </div>
              ))}
            </div>

            <div className="datum-line pl-6 max-max-w-[43rem]">
              <h3 className="text-lg text-sqs-ink mb-3">Icon rules</h3>
              <ul className="space-y-2 text-sqs-ink-soft">
                <li>Use Phosphor Regular weight exclusively for service icons.</li>
                <li>Icons are single-colour SVGs. Apply colour via CSS fill or text-sqs-green.</li>
                <li>Minimum size: 24px. Preferred size: 32px.</li>
                <li>Never apply shadows, gradients or rotation to service icons.</li>
                <li>Navigation and utility icons (search, menu, close) follow the same Phosphor Regular family.</li>
              </ul>
            </div>
          </div>

          {/* ── IMAGERY ── */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">06</p>
            <h2 className="mb-4">Imagery</h2>
            <p className="text-sqs-ink-soft max-max-w-[43rem] mb-8">
              SQS imagery follows documentary realism: honest construction
              materials, Namibian light, and restrained Khomas landscape
              references. The generated set establishes the approved style.
            </p>

            <div className="datum-line pl-6 max-max-w-[43rem] mb-8">
              <h3 className="text-lg text-sqs-ink mb-3">Approved approach</h3>
              <ul className="space-y-2 text-sqs-ink-soft">
                <li>Namibian light and terrain. Warm, arid tones with soft shadows.</li>
                <li>Faces absent or secondary. The work and the documents are the subject.</li>
                <li>Natural Black Namibian professionals shown with correct PPE where required.</li>
                <li>Real paper, concrete and steel textures. No abstract 3D renders.</li>
                <li>SQS Green appears once per composition, with restraint.</li>
                <li>Negative space is intentionally reserved for web copy overlay.</li>
              </ul>
            </div>

            <div className="datum-line pl-6 max-max-w-[43rem]">
              <h3 className="text-lg text-sqs-ink mb-3">Prohibited approach</h3>
              <ul className="space-y-2 text-sqs-ink-soft">
                <li>Generic corporate gradients or glassmorphism.</li>
                <li>AI architecture, impossible buildings or speculative renders.</li>
                <li>Decorative hard hats, cranes and calculators as iconographic props.</li>
                <li>Crowded card grids that compress multiple images into one section.</li>
                <li>Fake statistics, fabricated metrics or unverified performance data.</li>
                <li>Oversized lime-green sections that overwhelm the measured palette.</li>
              </ul>
            </div>
          </div>

          {/* ── MOTION ── */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">07</p>
            <h2 className="mb-4">Motion</h2>
            <p className="text-sqs-ink-soft max-max-w-[43rem] mb-8">
              Motion in the SQS visual system explains hierarchy, not decorates.
              Transitions are measured, purposeful and respect the same precision
              that defines the practice.
            </p>

            <div className="bg-white border border-border rounded-lg p-6 md:p-8 mb-8">
              <div className="space-y-4">
                {[
                  { token: '--duration-fast', value: '180ms', use: 'Micro-interactions: hover states, focus rings, icon toggles' },
                  { token: '--duration-base', value: '360ms', use: 'Standard transitions: section reveals, dropdown menus, form feedback' },
                  { token: '--duration-slow', value: '520ms', use: 'Emphasis transitions: hero image reveals, page-level composition shifts' },
                  { token: '--ease-measured', value: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'Primary easing. Decelerates naturally, like a measured stop.' },
                  { token: '--ease-out-expo', value: 'cubic-bezier(0.16, 1, 0.3, 1)', use: 'Secondary easing for elements that need a pronounced settle.' },
                ].map((item) => (
                  <div key={item.token} className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                    <span className="sqs-label text-sqs-green shrink-0">{item.token}</span>
                    <span className="text-sqs-ink font-mono text-xs shrink-0 min-w-[180px]">{item.value}</span>
                    <span className="text-sqs-ink-soft text-xs">{item.use}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="datum-line pl-6 max-max-w-[43rem]">
              <h3 className="text-lg text-sqs-ink mb-3">Motion principles</h3>
              <ul className="space-y-2 text-sqs-ink-soft">
                <li>Motion should explain hierarchy, not decorate.</li>
                <li>Images reveal with subtle mask or opacity/translate of no more than 16px.</li>
                <li>Respect prefers-reduced-motion: all durations set to 0ms when active.</li>
                <li>No parallax on essential content. No looping hero video.</li>
                <li>Hover effects on fine-pointer devices only (translateY of 2px max).</li>
              </ul>
            </div>
          </div>

          {/* ── LAYOUT ── */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">08</p>
            <h2 className="mb-4">Layout</h2>

            <div className="bg-white border border-border rounded-lg p-6 md:p-8 mb-8">
              <div className="space-y-4">
                {[
                  { token: '--content-max', value: '90rem (1440px)', use: 'Maximum content width' },
                  { token: '--measure', value: '43rem (~688px)', use: 'Main text measure (max 68 characters)' },
                  { token: '--gutter', value: 'clamp(1.25rem, 4vw, 5rem)', use: 'Horizontal page padding' },
                  { token: '--section-space', value: 'clamp(4.5rem, 10vw, 11rem)', use: 'Section block spacing' },
                  { token: '--rule-light', value: 'rgb(17 19 16 / 14%)', use: 'Border on light surfaces' },
                  { token: '--rule-dark', value: 'rgb(255 255 255 / 16%)', use: 'Border on dark surfaces' },
                ].map((item) => (
                  <div key={item.token} className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                    <span className="sqs-label text-sqs-green shrink-0">{item.token}</span>
                    <span className="text-sqs-ink font-mono text-xs shrink-0 min-w-[200px]">{item.value}</span>
                    <span className="text-sqs-ink-soft text-xs">{item.use}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="datum-line pl-6 max-max-w-[43rem]">
              <h3 className="text-lg text-sqs-ink mb-3">Layout principles</h3>
              <ul className="space-y-2 text-sqs-ink-soft">
                <li>12-column desktop grid; 4-column mobile grid.</li>
                <li>One dominant image or idea per section. Cards are secondary; editorial compositions are primary.</li>
                <li>Borders: 1px mineral or translucent white. Radius: 0 to 12px only where function requires it.</li>
                <li>Wide negative space. Content breathes between measured intervals.</li>
                <li>The SQS layout prioritises readability and documentary clarity over decorative density.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
