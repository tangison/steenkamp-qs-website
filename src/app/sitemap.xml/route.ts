import { SERVICES } from '@/lib/site-data';

const BASE_URL = 'https://steenkampqs.com';

export async function GET() {
  const pages = [
    { url: `${BASE_URL}/`, priority: '1.0', changefreq: 'monthly' },
    { url: `${BASE_URL}/about`, priority: '0.8', changefreq: 'monthly' },
    { url: `${BASE_URL}/services`, priority: '0.9', changefreq: 'monthly' },
    ...SERVICES.map(s => ({ url: `${BASE_URL}/services/${s.slug}`, priority: '0.7', changefreq: 'monthly' })),
    { url: `${BASE_URL}/work`, priority: '0.6', changefreq: 'monthly' },
    { url: `${BASE_URL}/contact`, priority: '0.9', changefreq: 'monthly' },
    { url: `${BASE_URL}/brand`, priority: '0.3', changefreq: 'yearly' },
    { url: `${BASE_URL}/privacy`, priority: '0.2', changefreq: 'yearly' },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
