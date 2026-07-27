import Link from 'next/link';
import { SITE, FOOTER_LINKS } from '@/lib/site-data';

export function Footer() {
  return (
    <footer className="bg-sqs-ink text-sqs-white" role="contentinfo">
      {/* Green accent strip at top */}
      <div className="h-1 bg-sqs-green" />

      <div className="max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20 section-space">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Two-line logo in footer */}
            <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="inline-flex flex-col items-start leading-none mb-6 group">
              <span className="text-sqs-white font-bold text-[1.1rem] tracking-[0.06em] uppercase group-hover:text-sqs-green transition-colors duration-200">
                STEENKAMP
              </span>
              <span className="text-sqs-green font-semibold text-[0.65rem] tracking-[0.14em] uppercase mt-1">
                Quantity Surveyors
              </span>
            </Link>
            <p className="text-sqs-concrete text-sm max-w-sm leading-relaxed">
              {SITE.positioning.lead}
            </p>
            {/* Green CTA strip */}
            <div className="mt-6">
              <Link
                href="/contact"
                className="bg-sqs-green text-sqs-ink font-bold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green-vivid transition-all duration-200 whitespace-nowrap inline-block sqs-green-glow"
              >
                Book a consultation
              </Link>
            </div>
          </div>

          {/* Explore links */}
          <div>
            <h3 className="sqs-label mb-4">Explore</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sqs-concrete text-sm hover:text-sqs-green transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div>
            <h3 className="sqs-label mb-4">Services</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sqs-concrete text-sm hover:text-sqs-green transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact row */}
        <div className="mt-12 pt-8 border-t border-sqs-green/20 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm">
            <span className="text-sqs-concrete">Windhoek, Namibia</span>
            <a href={`tel:${SITE.contact.phone}`} className="text-sqs-green font-semibold hover:text-sqs-green-vivid transition-colors duration-200">
              {SITE.contact.phone}
            </a>
            <a href={`mailto:${SITE.contact.email}`} className="text-sqs-white hover:text-sqs-green transition-colors duration-200">
              {SITE.contact.email}
            </a>
          </div>
        </div>

        {/* Baseline */}
        <div className="mt-8 pt-4 border-t border-white/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-sqs-concrete/60">
          <p>© {new Date().getFullYear()} {SITE.legalName}. Client demo — not for public distribution.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-sqs-green transition-colors">Privacy</Link>
            <Link href="/sitemap" className="hover:text-sqs-green transition-colors">Sitemap</Link>
            <a href="https://studio.tangison.com" className="hover:text-sqs-green transition-colors">Made by Tangison Studio</a>
          </div>
        </div>
      </div>

      {/* Green accent strip at bottom */}
      <div className="h-1 bg-sqs-green" />
    </footer>
  );
}
