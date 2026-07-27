import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, SERVICES } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'Human-readable sitemap for the Steenkamp Quantity Surveyors website.',
};

const SITE_PAGES = [
  { label: 'Home', href: '/', description: 'Overview of services, positioning and practice identity.' },
  { label: 'About', href: '/about', description: 'Practice background, values and professional registration.' },
  { label: 'Work', href: '/work', description: 'Selected project portfolio (pending client approval).' },
  { label: 'Contact', href: '/contact', description: 'Verified contact information and project enquiry form.' },
] as const;

const SERVICE_PAGES = SERVICES.map((s) => ({
  label: s.name,
  href: `/services/${s.slug}`,
  description: s.description,
}));

const BRAND_UTILITY_PAGES = [
  { label: 'Brand guidelines', href: '/brand', description: 'Visual identity system: logo, colour, typography and motion.' },
  { label: 'Privacy notice', href: '/privacy', description: 'Privacy and data handling for the client demo website.' },
  { label: 'Sitemap', href: '/sitemap', description: 'This page. All website routes organised by section.' },
] as const;

const STATUS_PAGES = [
  { label: 'Maintenance', href: '/maintenance', description: 'Displayed during scheduled site maintenance periods.' },
  { label: 'Offline', href: '/offline', description: 'Displayed when the visitor has no network connectivity.' },
] as const;

export default function SitemapPage() {
  return (
    <section className="min-h-[100dvh] flex flex-col">
      <div className="flex-1 px-5 md:px-8 lg:px-12 xl:px-20 py-18 md:py-24 lg:py-36">
        <div className="max-w-full max-w-[90rem] mx-auto">
          {/* Page header */}
          <div className="measurement-line mb-8" />
          <p className="sqs-label text-sqs-green mb-4">Sitemap</p>
          <h1 className="mb-4">All pages</h1>
          <p className="text-sqs-ink-soft max-max-w-[43rem] mb-12">
            Every route on the {SITE.shortName} website, organised by section.
            Click any link to navigate directly.
          </p>

          {/* Site pages */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">Core pages</p>
            <h2 className="mb-6">Explore</h2>

            <div className="space-y-4">
              {SITE_PAGES.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="group block datum-line rounded-none pb-3 mb-4 hover:bg-white transition-colors duration-200"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                    <h3 className="text-lg text-sqs-ink group-hover:text-sqs-green transition-colors duration-200">
                      {page.label}
                    </h3>
                    <span className="text-sqs-ink-soft/70 text-xs font-mono">{page.href}</span>
                  </div>
                  <p className="text-sqs-ink-soft text-xs mt-1">
                    {page.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Service pages */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">Service pages</p>
            <h2 className="mb-6">Services</h2>

            <div className="space-y-4">
              {SERVICE_PAGES.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="group block datum-line rounded-none pb-3 mb-4 hover:bg-white transition-colors duration-200"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                    <h3 className="text-lg text-sqs-ink group-hover:text-sqs-green transition-colors duration-200">
                      {page.label}
                    </h3>
                    <span className="text-sqs-ink-soft/70 text-xs font-mono">{page.href}</span>
                  </div>
                  <p className="text-sqs-ink-soft text-xs mt-1">
                    {page.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Brand & utility pages */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-green mb-2">Utility pages</p>
            <h2 className="mb-6">Brand and legal</h2>

            <div className="space-y-4">
              {BRAND_UTILITY_PAGES.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="group block datum-line rounded-none pb-3 mb-4 hover:bg-white transition-colors duration-200"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                    <h3 className="text-lg text-sqs-ink group-hover:text-sqs-green transition-colors duration-200">
                      {page.label}
                    </h3>
                    <span className="text-sqs-ink-soft/70 text-xs font-mono">{page.href}</span>
                  </div>
                  <p className="text-sqs-ink-soft text-xs mt-1">
                    {page.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Status pages */}
          <div className="section-space">
            <div className="measurement-line mb-6" />
            <p className="sqs-label text-sqs-ink-soft mb-2">Status pages</p>
            <h2 className="text-sqs-ink-soft mb-6">Intermittent</h2>
            <p className="text-sqs-ink-soft text-xs mb-4">
              These pages are displayed automatically during maintenance or connectivity interruptions. They are not part of the primary navigation.
            </p>

            <div className="space-y-4">
              {STATUS_PAGES.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="group block datum-line rounded-none pb-3 mb-4 hover:bg-white transition-colors duration-200"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                    <h3 className="text-lg text-sqs-ink-soft group-hover:text-sqs-ink transition-colors duration-200">
                      {page.label}
                    </h3>
                    <span className="text-sqs-ink-soft/50 text-xs font-mono">{page.href}</span>
                  </div>
                  <p className="text-sqs-ink-soft text-xs mt-1">
                    {page.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-sqs-ink-soft text-xs">
              This is a human-readable sitemap for the {SITE.shortName} client demo website.
              An XML sitemap for search engine crawlers will be generated before the production deployment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
