# BUILD_PLAN.md — Steenkamp Quantity Surveyors Website Build Plan

---

## Architecture decisions

### Next.js App Router with server components as default

The SQS website uses Next.js 16 App Router with **server components as the default rendering strategy**. Every page that does not require client-side interactivity is a server component, rendered at build time and delivered as static HTML. This architecture decision was made for three reasons:

1. **Performance**: Server components produce zero client-side JavaScript for static content pages (About, Services index, Service details, Work, Brand, Privacy, Sitemap, Maintenance, Offline, 404). The HTML is pre-rendered and served from the standalone build output with no hydration overhead.

2. **Content integrity**: Server components cannot access browser APIs, preventing accidental client-side data leakage or dynamic content injection that could violate the demo lock policy.

3. **SEO readiness**: While the current demo mode blocks all crawling (`noindex, nofollow`, `Disallow: /`), the architecture is ready for production indexing. Each page exports a `Metadata` object with title, description and OpenGraph tags. The XML sitemap route handler is already implemented.

### Client leaves for interactions only

Client components (`'use client'`) are used only where browser APIs or React state are required:

| Client component | Reason for client rendering |
|-----------------|---------------------------|
| `src/app/contact/page.tsx` | Form state management, react-hook-form integration, submission simulation, honeypot field |
| `src/app/error.tsx` | Error boundary requires client-side reset capability |
| `src/components/layout/header.tsx` | Scroll detection, dropdown state, mobile menu state, search overlay state, Escape key handler, outside-click handler |
| `src/components/layout/mobile-menu.tsx` | Panel visibility, focus trap, scroll lock, accordion expansion |
| `src/components/layout/search-overlay.tsx` | Input state, result filtering, focus management, keyboard dismiss |
| `src/components/layout/services-dropdown.tsx` | Conditional rendering based on parent state (props-driven, minimal client logic) |

All other components are server components with zero client-side JavaScript.

### Standalone output mode

`next.config.ts` sets `output: "standalone"`, producing a self-contained server bundle at `.next/standalone/` that includes all dependencies, the static output and the server entry point. The build script copies `.next/static` and `public` into the standalone directory for a complete deployable artifact.

---

## Key dependencies and their purpose

### Production dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | ^16.1.1 | Framework: App Router, server components, route handlers, `<Image>` optimisation, `next/font/google` |
| `react` | ^19.0.0 | UI runtime with server component support |
| `react-dom` | ^19.0.0 | DOM rendering |
| `typescript` | ^5 | Type checking (also in devDependencies) |
| `tailwindcss` | ^4 | Utility-first CSS with v4 `@theme` custom property system |
| `@tailwindcss/postcss` | ^4 | PostCSS integration for Tailwind v4 |
| `tw-animate-css` | ^1.3.5 | CSS animation utilities compatible with Tailwind v4 |
| `sharp` | ^0.34.3 | Server-side image optimisation for Next.js `<Image>` |
| `react-hook-form` | ^7.60.0 | Form state management for the contact enquiry form |
| `@hookform/resolvers` | ^5.1.1 | Zod resolver integration for react-hook-form |
| `zod` | ^4.0.2 | Schema validation for the enquiry form |
| `class-variance-authority` | ^0.7.1 | Variant-based component styling (shadcn/ui) |
| `clsx` | ^2.1.1 | Conditional class name concatenation |
| `tailwind-merge` | ^3.3.1 | Intelligent Tailwind class merging (conflict resolution) |
| `montserrat` | ^1.0.1 | Open-source Google Fonts mirror for Montserrat (provisional typeface) |

### shadcn/ui Radix dependencies (contact form)

| Package | Purpose |
|---------|---------|
| `@radix-ui/react-label` | Accessible form labels |
| `@radix-ui/react-checkbox` | Accessible consent checkbox |
| `@radix-ui/react-select` | Accessible project type / project stage dropdowns |
| `@radix-ui/react-slot` | Polymorphic component rendering (shadcn/ui Button) |

### Unused but present dependencies

Several packages in `package.json` are framework-provided defaults not used by the SQS website build. These include Prisma, next-auth, next-intl, next-themes, framer-motion, lucide-react, tanstack/react-query, recharts, zustand, and numerous Radix primitives. They do not affect the build output size because the standalone bundle only includes what is actually imported.

---

## File structure

```
src/
  app/
    layout.tsx                    # Root layout: Montserrat font, metadata, Header, Footer, SkipNav
    page.tsx                      # Home page (server component)
    globals.css                   # Tailwind v4 theme tokens, SQS color system, datum line, measurement line, typography
    not-found.tsx                 # Custom 404 page
    error.tsx                     # Custom 500 error boundary (client component)
    about/
      page.tsx                    # About page (server component)
    services/
      page.tsx                    # Services index (server component)
      quantity-surveying/
        page.tsx                  # Quantity Surveying detail (server component)
      project-management/
        page.tsx                  # Project Management detail (server component)
      contractor-assistance/
        page.tsx                  # Contractor Assistance detail (server component)
      dispute-resolution/
        page.tsx                  # Dispute Resolution detail (server component)
    work/
      page.tsx                    # Work page — empty editorial state (server component)
    contact/
      page.tsx                    # Contact page with demo form (client component)
    brand/
      page.tsx                    # Brand guidelines (server component)
    privacy/
      page.tsx                    # Privacy notice (server component)
    sitemap/
      page.tsx                    # Human-readable sitemap (server component)
    sitemap.xml/
      route.ts                    # XML sitemap route handler (GET)
    maintenance/
      page.tsx                    # Maintenance page (server component)
    offline/
      page.tsx                    # Offline page (server component)
    api/
      route.ts                    # Default API route (placeholder)
  lib/
    site-data.ts                  # Single source of truth: SITE, SERVICES, NAV_LINKS, FOOTER_LINKS, IMAGES
    utils.ts                      # cn() utility (clsx + tailwind-merge)
    db.ts                         # Prisma client (unused in SQS pages)
  components/
    layout/
      header.tsx                  # Two-row desktop nav, mobile nav (client component)
      footer.tsx                  # Footer with links and contact (server component)
      skip-nav.tsx                # Skip to main content link (server component)
      mobile-menu.tsx             # Off-canvas mobile menu (client component)
      search-overlay.tsx          # Full-screen search overlay (client component)
      services-dropdown.tsx       # Mega dropdown for Services (client component)
    ui/
      form.tsx                    # shadcn/ui Form
      input.tsx                   # shadcn/ui Input
      textarea.tsx                # shadcn/ui Textarea
      checkbox.tsx                # shadcn/ui Checkbox
      select.tsx                  # shadcn/ui Select + SelectTrigger + SelectValue + SelectContent + SelectItem
      label.tsx                   # shadcn/ui Label
      button.tsx                  # shadcn/ui Button
      ... (30+ other shadcn/ui primitives — installed but not used in SQS pages)
  hooks/
    use-mobile.ts                 # Mobile breakpoint detection
    use-toast.ts                  # Toast notifications (unused in SQS pages)

public/
  brand/
    favicon.ico                   # Site favicon
    favicon-192.png               # Apple touch icon / PWA icon
    favicon-512.png               # PWA large icon
    mark-light.svg                # SQS mark for dark surfaces
    mark-dark.svg                 # SQS mark for light surfaces
    logo-lockup-light.svg         # Full logo lockup for dark surfaces
    logo-lockup-dark.svg          # Full logo lockup for light surfaces
    logo-original-dark.webp       # Original logo asset (dark variant)
  icons/
    quantity-surveying.svg        # Phosphor Regular service icon
    project-management.svg        # Phosphor Regular service icon
    contractor-assistance.svg     # Phosphor Regular service icon
    dispute-resolution.svg        # Phosphor Regular service icon
    LICENSE-PHOSPHOR              # Phosphor icon license
  images/
    generated/
      hero-construction-clarity.webp    # Home hero image
      service-quantity-surveying.webp   # QS service hero
      service-project-management.webp   # PM service hero
      service-dispute-resolution.webp   # DR service hero
      about-cost-planning.webp          # About page image
      contact-cta-dusk.webp             # Contact hero image
    scraped/
      texture-charcoal-original.webp    # Charcoal texture reference
      texture-green-original.webp       # Green texture reference
      house-tjirongo-source.webp        # Namibian house reference
    social/
      facebook-inqs-aaqs-conference-badge.webp  # Conference badge
      facebook-inqs-aaqs-conference-venue.webp   # Conference venue
      facebook-inqs-aaqs-conference-session.webp # Conference session
      linkedin-cover-source.webp                  # LinkedIn cover reference
    regulatory/
      inqs-source.webp              # INQS logo reference
      ncaqs-source.webp             # NCAQS logo reference
  manifest.webmanifest             # PWA manifest
  robots.txt                       # Disallow all (demo lock)
  logo.svg                         # Generic logo (unused; lockup SVGs preferred)

next.config.ts                     # Standalone output, TypeScript error bypass
tailwind.config.ts                 # Tailwind v4 configuration (supplementary)
postcss.config.mjs                 # PostCSS with @tailwindcss/postcss
tsconfig.json                      # TypeScript config with path aliases (@/ → src/)
eslint.config.mjs                  # ESLint flat config with next config
components.json                    # shadcn/ui CLI configuration
package.json                       # Dependencies and scripts
```

---

## Demo lock implementation

The client-demo lock is enforced at five independent layers. Removing any single layer does not compromise the others.

### Layer 1: Metadata robots directive

```typescript
// src/app/layout.tsx
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
```

Every page inherits this via the root layout. Individual page metadata does not override it.

### Layer 2: Physical robots.txt

```
# public/robots.txt
User-agent: *
Disallow: /

Sitemap: https://steenkampqs.com/sitemap.xml
```

The sitemap URL is included for future production use but is moot while `Disallow: /` is active.

### Layer 3: Contact form data isolation

```typescript
// src/app/contact/page.tsx
const onSubmit = async (_data: EnquiryFormValues) => {
  setIsSubmitting(true);
  // DEMO MODE: no data is transmitted or stored
  await new Promise((resolve) => setTimeout(resolve, 1200));
  setIsSubmitting(false);
  setSubmitted(true);
};
```

- The `_data` parameter prefix signals unused data.
- No `fetch()`, no `localStorage`, no `sessionStorage`, no API route call.
- The honeypot field (`z.string().max(0)`) ensures bot submissions fail validation.
- The consent checkbox text states: "This is a client demo website. No personal data will be transmitted, stored or processed."

### Layer 4: Privacy notice

The `/privacy` page documents the demo status, no-data-collection policy, no-analytics policy and no-cookie policy in detail. It serves as both a legal transparency measure and a reference for anyone reviewing the site.

### Layer 5: Visual/UX indicators

- Footer baseline: "Client demo — not for public distribution."
- Contact success state: "This is a client demo. No data has been transmitted, stored or forwarded to Steenkamp Quantity Surveyors."
- Contact form label: "This is a demo form. No data will be transmitted or stored."
- Work page: "Selected work will be published after client approval."

---

## Known Turbopack dev server bug

### Issue

The Turbopack dev server (used by `next dev`) fails to parse CSS utility classes that reference CSS custom properties via arbitrary value syntax in a React Server Component streaming context. Specifically:

**Pattern that fails:**
```html
<div className="duration-[var(--duration-fast)]">
```

When this pattern appears in an RSC that is streamed to the client, Turbopack's CSS parser encounters the `var(--duration-fast)` inside the arbitrary value brackets and produces a parsing error. The error corrupts the RSC streaming payload, causing the page to fail to render in the dev server.

### Impact

- **Dev server (Turbopack)**: Pages containing `duration-[var(--duration-fast)]`, `ease-[var(--ease-measured)]` or similar patterns fail to render. The CSS is not parsed correctly and the RSC stream is corrupted.
- **Production build**: The same pages compile and render perfectly. Next.js's production CSS extraction handles custom property references correctly.

### Workaround

All animation durations and easings in the SQS website use **hardcoded Tailwind utility values** instead of arbitrary value references:

| Intended token | Hardcoded replacement | Equivalent value |
|---------------|----------------------|-----------------|
| `duration-[var(--duration-fast)]` | `duration-200` | 200ms (close to 180ms) |
| `duration-[var(--duration-base)]` | `duration-300` | 300ms (close to 360ms) |
| `duration-[var(--duration-slow)]` | `duration-500` | 500ms (close to 520ms) |

The CSS custom properties (`--duration-fast`, `--duration-base`, `--duration-slow`, `--ease-measured`, `--ease-out-expo`) are still defined in `globals.css` and used by the brand guidelines page for documentation display. They are also available for `style={{ transitionDuration: 'var(--duration-fast)' }}` inline style usage, which Turbopack handles correctly.

### Resolution status

This is a known Turbopack CSS parsing limitation. It is not an SQS-specific bug. The production build is unaffected. No fix is required for production deployment.

### Global.css note

The `globals.css` file includes a comment on the motion tokens:
```css
/* Motion - NOTE: Do NOT reference these in Tailwind utility classes */
--duration-fast: ...;
--ease-measured: ...;
```
This comment was added to prevent future developers from reintroducing the failing pattern.
