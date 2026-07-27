import Link from 'next/link';
import { SITE, FOOTER_LINKS } from '@/lib/site-data';

export function Footer() {
  return (
    <footer className="bg-sqs-ink text-sqs-white border-t border-white/16" role="contentinfo">
      {/* Datum line */}
      <div className="measurement-line max-w-full max-w-[90rem] mx-auto" />

      <div className="max-w-full max-w-[90rem] mx-auto px-5 md:px-8 lg:px-12 xl:px-20 section-space">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" aria-label="Steenkamp Quantity Surveyors — Home" className="inline-block mb-4">
              <img
                src="/brand/mark-light.svg"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10"
                aria-hidden="true"
              />
            </Link>
            <p className="text-sqs-concrete text-sm max-w-sm leading-relaxed">
              {SITE.positioning.lead}
            </p>
          </div>

          {/* Explore links */}
          <div>
            <h3 className="sqs-label text-sqs-green mb-4">Explore</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sqs-concrete text-sm hover:text-sqs-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div>
            <h3 className="sqs-label text-sqs-green mb-4">Services</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sqs-concrete text-sm hover:text-sqs-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact row */}
        <div className="mt-12 pt-8 border-t border-white/16 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm">
            <span className="text-sqs-concrete">Windhoek, Namibia</span>
            <a href={`tel:${SITE.contact.phone}`} className="text-sqs-white hover:text-sqs-green transition-colors duration-200">
              {SITE.contact.phone}
            </a>
            <a href={`mailto:${SITE.contact.email}`} className="text-sqs-white hover:text-sqs-green transition-colors duration-200">
              {SITE.contact.email}
            </a>
          </div>

          <Link
            href="/contact"
            className="bg-sqs-green text-sqs-ink font-semibold text-sm px-5 py-2.5 rounded-sqs-pill hover:bg-sqs-green/90 transition-all duration-200 whitespace-nowrap inline-block"
          >
            Book a consultation
          </Link>
        </div>

        {/* Baseline */}
        <div className="mt-8 pt-4 border-t border-white/8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-sqs-concrete/60">
          <p>© {new Date().getFullYear()} {SITE.legalName}. Client demo — not for public distribution.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-sqs-concrete transition-colors">Privacy</Link>
            <Link href="/sitemap" className="hover:text-sqs-concrete transition-colors">Sitemap</Link>
            <a href="https://studio.tangison.com" className="hover:text-sqs-concrete transition-colors">Made by Tangison Studio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
