# PRODUCT.md — Steenkamp Quantity Surveyors Website

## What was built

A complete multi-page server-rendered website for Steenkamp Quantity Surveyors (SQS), a registered quantity surveying practice in Windhoek, Namibia. The site presents four connected service areas, the practice identity, a demo contact form and a comprehensive brand guidelines page. All pages are statically generated via Next.js App Router server components, with client-side leaves limited to interactive elements (navigation, search, form).

The website operates in a **locked client-demo mode**: every page is marked `noindex, nofollow` via the root layout metadata, `robots.txt` disallows all crawling, and no production data is collected, transmitted or stored. The contact form simulates submission with a 1.2s delay and discards all data client-side after displaying a confirmation message.

---

## Routes

### Core pages

| Route | Type | Description |
|-------|------|-------------|
| `/` | Server component | Home page. Hero, service cards, positioning, editorial composition. |
| `/about` | Server component | Practice background, three values (Integrity, Trust, Stewardship), registration, people, closing CTA. |
| `/services` | Server component | Services index. Lifecycle editorial index mapping each service to a project stage. Connected practice narrative. |
| `/services/quantity-surveying` | Server component | Service detail. Problem, role, stages, outcomes. |
| `/services/project-management` | Server component | Service detail. Problem, role, stages, outcomes. |
| `/services/contractor-assistance` | Server component | Service detail. Problem, role, stages, outcomes. |
| `/services/dispute-resolution` | Server component | Service detail. Problem, role, stages, outcomes. |
| `/work` | Server component | Empty editorial state. No verified projects; awaiting client approval. |
| `/contact` | Client component | Demo enquiry form with Zod validation, honeypot, consent checkbox. No data transmission. |
| `/brand` | Server component | Brand guidelines page: logo, colour system, typography, datum line, iconography, imagery, motion, layout. |

### Utility pages

| Route | Type | Description |
|-------|------|-------------|
| `/privacy` | Server component | Privacy notice for the client demo. Documents no-data-collection policy. |
| `/sitemap` | Server component | Human-readable sitemap listing all routes by section. |
| `/maintenance` | Server component | Scheduled maintenance page with direct contact fallback. |
| `/offline` | Server component | Offline/connectivity-loss page with cached contact details. |

### Error pages

| Route | Type | Description |
|-------|------|-------------|
| Custom 404 (`not-found.tsx`) | Server component | Page not found with return-home and contact CTAs. |
| Custom 500 (`error.tsx`) | Client component | Something went wrong with return-home and contact CTAs. |

### Static and machine-readable files

| Path | Type | Description |
|------|------|-------------|
| `/sitemap.xml` | Route handler (GET) | XML sitemap for all core and service pages. Dynamically generated from `site-data.ts`. |
| `/robots.txt` | Static file | Disallows all crawling (`User-agent: * Disallow: /`). References sitemap URL. |
| `/manifest.webmanifest` | Static file | PWA manifest. Name, short_name, theme_color `#86C832`, background_color `#111310`. |

### Total routes in production build: 17

---

## Locked client-demo mode

The entire site is locked to client-demo status. This is enforced at multiple levels:

1. **Root layout metadata** (`src/app/layout.tsx`): `robots: { index: false, follow: false }` — every page inherits `noindex, nofollow`.
2. **robots.txt** (`public/robots.txt`): `User-agent: * Disallow: /` — all crawlers are blocked.
3. **Contact form**: The `onSubmit` handler simulates a network delay (1.2s), sets a client-side `submitted` state and discards all data. No API route receives form data. The consent checkbox text explicitly states "This is a client demo website. No personal data will be transmitted, stored or processed."
4. **Privacy page**: Documents the demo status and no-data-collection policy in detail.
5. **Footer baseline**: Displays "Client demo — not for public distribution."
6. **No analytics**: No Google Analytics, Meta Pixel, tracking cookies or third-party scripts are loaded on any page.
7. **No production data**: The enquiry form honeypot field, Zod schema and client-only processing ensure no data leaves the browser.

---

## Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 16 (App Router) | Server-rendered pages, route handlers, static generation |
| Language | TypeScript 5 | Type safety across all components and data |
| Styling | Tailwind CSS v4 | Utility-first CSS with custom `@theme` tokens |
| Font | Montserrat (provisional) via `next/font/google` | Self-hosted geometric sans-serif. Loaded as variable font with weights 400-800. See BRAND.md for provisional status. |
| UI primitives | shadcn/ui (Radix-based) | Form, Select, Checkbox, Input, Textarea, Label components for the contact form |
| Validation | Zod + react-hook-form + @hookform/resolvers | Enquiry form schema validation and client-side form management |
| Icons | Phosphor Regular (inline SVGs) | Four service icons + navigation/utility icons |
| Images | Next.js `<Image>` with sharp | Optimised WebP delivery, responsive sizing, lazy loading |
| Animation | CSS transitions + tw-animate-css | Micro-interactions and section reveals. No Framer Motion in production pages. |
| Build output | Next.js standalone | Self-contained server bundle for container deployment |

---

## Key features

### Navigation

- **Two-row desktop navigation**: Row 1 is a utility line showing the positioning eyebrow (`INTEGRITY · TRUST · STEWARDSHIP`) and location (`Windhoek, Namibia`). Row 2 is a floating translucent capsule that becomes sticky with backdrop blur on scroll. Logo is geometrically centred in a 3-column grid.
- **Services mega dropdown**: Opens on click from the Services nav item. Displays a positioning statement, overview link and four service cards with icons, names and descriptions. Width 480px, anchored to the Services trigger.
- **Search overlay**: Full-screen modal with backdrop blur. Client-side filtering of a static `SEARCH_PAGES` array. Focus management, keyboard dismiss (Escape), minimum 44px touch targets.
- **Accessible mobile off-canvas menu**: Right-aligned panel (85vw max 320px) with backdrop, focus trap, scroll lock, accordion-style Services expansion and direct contact details. Min 44px touch targets throughout.

### Contact form

- Zod schema validates name (min 2 chars), email, project type, project stage, message (min 10 chars), consent (literal `true`) and honeypot (max 0 chars).
- Hidden honeypot field for anti-spam.
- Explicit consent checkbox stating demo status.
- Simulated submission with 1.2s delay, success state and "Submit another enquiry" reset.
- Form components from shadcn/ui: Form, FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription, Input, Textarea, Checkbox, Select, SelectTrigger, SelectValue, SelectContent, SelectItem.

### Editorial page compositions

Pages use editorial compositions rather than card grids. Key patterns:
- **Datum line**: Vertical 2px green rule at 60% opacity on the left edge of content blocks, implemented via `.datum-line::before` pseudo-element.
- **Measurement line**: Horizontal 1px gradient line fading from SQS Green to transparent, used as section dividers.
- **12-column desktop / 4-column mobile grid**: Asymmetric splits (7/5, 2/1/7/2) for text/image and text/data compositions.
- **Fluid type scale**: Six steps from `--step--1` (labels) to `--step-4` (display) using CSS `clamp()`.
- **Section spacing**: `--section-space: clamp(4.5rem, 10vw, 11rem)`.

### Green datum line identity device

The datum line is the primary visual identity device. In quantity surveying, a datum line is a fixed reference from which all measurements are taken. The SQS datum line applies this principle to layout:
- Vertical: 2px `var(--sqs-green)` at 60% opacity, positioned on the left edge of content blocks via `.datum-line::before`.
- Horizontal (measurement line): 1px gradient from `var(--sqs-green)` 0% to transparent 100%, used as section dividers via `.measurement-line`.
- On dark surfaces, the datum line shifts to translucent white at 16% opacity.

### Accessibility

- SkipNav link ("Skip to main content") with `sr-only` / `focus:not-sr-only` pattern.
- All interactive elements meet minimum 44px touch target size.
- Focus rings use `var(--sqs-green)` with 2px offset.
- Focus trap in mobile menu and search overlay.
- Escape key closes dropdown, search overlay and mobile menu.
- `prefers-reduced-motion: reduce` collapses `.motion-safe` elements and hides decorative motion.

### Data source

All content is derived from `src/lib/site-data.ts` — the single source of truth. The file exports:
- `SITE`: Legal name, short name, description, founded year, location, contact details, positioning (eyebrow, headline, lead), values, registration claim.
- `SERVICES`: Four service objects with slug, name, description, icon, hero image, capabilities and detail (h1, lead, problem, role, stages, outcomes).
- `NAV_LINKS`: Navigation structure.
- `FOOTER_LINKS`: Footer explore and services links derived from `SERVICES`.
- `IMAGES`: Hero, about and contact CTA image references.

The content guardrails in `site-data.ts` enforce: "Never invent facts not present here."
