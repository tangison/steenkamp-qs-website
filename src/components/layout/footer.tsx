import Link from 'next/link';
import { SITE, FOOTER_LINKS } from '@/lib/site-data';

/* ── Monumental Footer ─────────────────────────────────────
   Full SQS logo lockup at 86-92% viewport width.
   Charcoal surface for correct logo contrast.
   Minimalistic on mobile: compact, small menus, tight spacing.
   Desktop: monumental with generous spacing.
   Made by Tangison Studio credit.
*/

export function Footer() {
  return (
    <footer className="sqs-surface-charcoal" role="contentinfo">
      {/* ── 3px datum accent ── */}
      <div className="h-[3px] bg-sqs-green/80 motion-safe:animate-datum-travel" />

      {/* ── Links section ── */}
      {/* Mobile: ultra-compact single column with small menus */}
      <div className="max-w-[var(--content-max)] mx-auto px-[var(--gutter)] pt-8 pb-6 md:pt-12 md:pb-8">
        {/* Mobile: compact stacked layout */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {/* Explore — compact */}
          <div>
            <h3 className="sqs-label mb-2 text-[0.6rem]">Explore</h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sqs-concrete/70 text-[0.7rem] hover:text-sqs-green transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services — compact */}
          <div>
            <h3 className="sqs-label mb-2 text-[0.6rem]">Services</h3>
            <ul className="flex flex-wrap gap-x-3 gap-y-1">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sqs-concrete/70 text-[0.7rem] hover:text-sqs-green transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — compact */}
          <div>
            <h3 className="sqs-label mb-2 text-[0.6rem]">Contact</h3>
            <div className="space-y-1">
              <p className="text-sqs-concrete/70 text-[0.7rem]">Windhoek, Namibia</p>
              <a href={`tel:${SITE.contact.phone}`} className="text-sqs-mineral/70 text-[0.7rem] font-medium hover:text-sqs-green transition-colors duration-200 block">
                {SITE.contact.phone}
              </a>
              <a href={`mailto:${SITE.contact.email}`} className="text-sqs-mineral/70 text-[0.7rem] font-medium hover:text-sqs-green transition-colors duration-200 block">
                {SITE.contact.email}
              </a>
            </div>
          </div>
        </div>

        {/* Desktop: 3-column grid with generous spacing */}
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {/* Explore */}
          <div>
            <h3 className="sqs-label mb-4">Explore</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sqs-concrete text-sm hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="sqs-label mb-4">Services</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sqs-concrete text-sm hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="sqs-label mb-4">Contact</h3>
            <div className="space-y-2">
              <p className="text-sqs-concrete text-sm">Windhoek, Namibia</p>
              <a href={`tel:${SITE.contact.phone}`} className="text-sqs-mineral text-sm font-medium hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center">
                {SITE.contact.phone}
              </a>
              <a href={`mailto:${SITE.contact.email}`} className="text-sqs-mineral text-sm font-medium hover:text-sqs-green transition-colors duration-200 min-h-[44px] flex items-center">
                {SITE.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Monumental logo row ── */}
      <div className="py-12 md:py-24 motion-safe:animate-masked-reveal-up" style={{ animationDelay: '200ms' }}>
        <div className="flex justify-center items-center px-[var(--gutter)]">
          <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="block w-[86%] md:w-[90%] max-w-[var(--content-max)]">
            {/* Authentic full SQS logo lockup — light variant for charcoal surface */}
            <img
              src="/brand/logo-lockup-light.svg"
              alt="Steenkamp Quantity Surveyors"
              width={1536}
              height={441}
              className="w-full h-auto"
              style={{ maxWidth: '92%' }}
            />
          </Link>
        </div>
      </div>

      {/* ── Baseline ── */}
      {/* Mobile: tighter spacing, smaller text */}
      <div className="max-w-[var(--content-max)] mx-auto px-[var(--gutter)] pb-6 md:pb-8">
        <div className="measurement-line mb-3 md:mb-4" />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 md:gap-4 text-[0.55rem] md:text-[var(--step--2)] text-sqs-concrete/70">
          <p>&copy; {new Date().getFullYear()} {SITE.legalName}. Client demo.</p>
          <div className="flex items-center gap-3 md:gap-4">
            <Link href="/privacy" className="hover:text-sqs-concrete transition-colors">Privacy</Link>
            <Link href="/sitemap" className="hover:text-sqs-concrete transition-colors">Sitemap</Link>
            <a href="https://studio.tangison.com" className="hover:text-sqs-concrete transition-colors">Made by Tangison Studio</a>
          </div>
        </div>
      </div>

      {/* ── Bottom datum accent ── */}
      <div className="h-[3px] bg-sqs-green/60" />
    </footer>
  );
}
