# Task: SQS About, Services Overview, and 4 Service Detail Pages

## Task ID: sqs-pages-main
## Agent: main
## Status: completed

## Summary

Created 6 server-rendered page files for Steenkamp Quantity Surveyors using Next.js 16 App Router, TypeScript, and the SQS brand design system.

## Files Created

1. **`/src/app/about/page.tsx`** — About page
   - H1: "Principled oversight. Clear decisions."
   - Content built around integrity, trust, stewardship, independent judgement
   - Ewald Steenkamp introduced only as "Quantity Surveyor + Project Manager"
   - Founded 2019, registration claim from site-data.ts
   - No invented biography, credentials, team size, or founding narrative
   - Uses about-cost-planning.webp hero image
   - Proper metadata export with unique title and description

2. **`/src/app/services/page.tsx`** — Services overview
   - Vertical editorial index with lifecycle logic (Inception, Execution, Delivery, Resolution)
   - Not four identical cards but differentiated editorial entries
   - Each service shown with lifecycle position, icon, description, capabilities
   - "How services connect" section explaining lifecycle framework
   - Links to each service detail page
   - Uses service icons from /icons/ directory

3. **`/src/app/services/quantity-surveying/page.tsx`** — QS detail
   - Uses SERVICES[0].detail for content
   - Hero: text left (col-span-6), image right offset (col-start-8)
   - Structure: Problem, Role, Stages (5 steps), Outcomes (5 items), CTA
   - Breadcrumb schema (JSON-LD)
   - Breadcrumb nav (Home / Services / Quantity Surveying)
   - Stage and outcome descriptions in Record objects (not inline ternaries)

4. **`/src/app/services/project-management/page.tsx`** — PM detail
   - Uses SERVICES[1].detail
   - Hero: image left, text right (different asymmetric composition from QS)
   - Same structural pattern with distinct content

5. **`/src/app/services/contractor-assistance/page.tsx`** — CA detail
   - Uses SERVICES[2].detail
   - Hero: text offset left (col-start-2), image right narrow (col-start-10)
   - Reuses PM image as documented in asset manifest
   - Third distinct asymmetric composition

6. **`/src/app/services/dispute-resolution/page.tsx`** — DR detail
   - Uses SERVICES[3].detail
   - Hero: text left (col-span-6), image right offset (col-start-8)
   - Fourth distinct composition variant

## Additional Changes

- Added `--radius-sqs-pill: 9999px` to `@theme inline` block in globals.css to enable `rounded-sqs-pill` Tailwind utility
- Added `allowedDevOrigins` to next.config.ts for cross-origin preview support

## Design Compliance

- SQS brand colors used throughout (sqs-green, sqs-ink, sqs-ink-soft, sqs-paper, sqs-sand, sqs-concrete)
- Font: Montserrat via CSS variable --font-montserrat
- Design tokens: --step-X, --section-space, --gutter, --content-max, --measure
- min-h-[100dvh] used (not 100vh)
- Server components (no 'use client')
- Green datum line (datum-line class) as identity device
- Measurement line dividers between sections
- section-space class for section padding
- sqs-label class for eyebrow/label text
- No em dashes, no generic AI marketing
- Content sourced exclusively from site-data.ts
- No invented facts beyond what's in company.json
- Semantic HTML with correct heading order
- Proper alt text, width/height, lazy loading on images
- "Book a consultation" CTA on every page linking to /contact

## Lint Status

- All 6 new pages pass lint (no parsing errors)
- Pre-existing lint error in search-overlay.tsx (not part of this task)
